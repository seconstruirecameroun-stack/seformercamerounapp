/**
 * write-questions — les explications et les questions d'une leçon lue.
 *
 * analyze-document s'arrête aux notions. Sans cette fonction, le parent
 * publiait une leçon que l'enfant pouvait lire mais pas jouer : « Jouer » le
 * déposait directement sur l'écran de fin, sans une seule question.
 *
 * Une notion, un appel, plusieurs notions à la fois, et chacune est enregistrée
 * dès qu'elle est prête. La première version demandait tout d'un coup : trente
 * questions pour une leçon de six notions. Le serveur coupait avant la fin, et
 * comme rien ne s'enregistrait avant la fin, le parent n'avait rien.
 *
 * Avec « fond », elle répond tout de suite et travaille ensuite : le parent
 * peut fermer la page. Avec « item_id », elle propose une autre question à la
 * place d'une seule, sans rien enregistrer.
 *
 * Elle garantit une chose, et c'est sa raison d'être : une notion enregistrée a
 * de quoi franchir les QUATRE étapes. Une notion sans question à un niveau
 * bloque la leçon pour toujours — elle reste comptée dans le total, n'est
 * jamais posée, et rien à l'écran ne dit pourquoi l'étape ne se termine pas.
 * Une notion qui n'y arrive pas reste sans questions : le parent la voit, et
 * peut relancer.
 */

import Anthropic from 'npm:@anthropic-ai/sdk@0.74.0';
import { createClient } from 'npm:@supabase/supabase-js@2.49.4';
import {
  CORS,
  courber,
  enFond,
  etapesManquantes,
  fauteDeQuestion,
  HONNETETE,
  lireJson,
  TON,
} from './maison.ts';
import type { Item } from './maison.ts';

/** Combien de notions s'écrivent en même temps. */
const DE_FRONT = 6;
/** Passé ce délai, on ne commence plus de notion : le serveur couperait au milieu. */
const DERNIER_DEPART = 75_000;

const REGISTRES = ['simple', 'analogie', 'histoire', 'visuel', 'pas_a_pas'];

/**
 * Les quatre étapes, et ce que chacune demande vraiment.
 *
 * Ce ne sont pas quatre niveaux de difficulté : ce sont quatre façons de
 * savoir la même chose. Un enfant peut reconnaître sans savoir restituer, et
 * restituer lentement sans savoir répondre vite.
 */
const ETAPES = `ÉTAPE 1 — Découverte. Reconnaître. La bonne réponse est dans ce qu-on lui
montre : il la choisit. Type : qcm ou vrai_faux.

ÉTAPE 2 — Entraînement. Comprendre. Il doit relier, ranger, ou choisir entre
des réponses qui se ressemblent. Type : qcm, association ou chronologie.

ÉTAPE 3 — Maîtrise. Restituer. Rien ne lui est proposé : il écrit le mot.
Type : texte_a_trous.

ÉTAPE 4 — Défi. Répondre vite et sans aide. Le temps est compté, donc
seulement qcm ou vrai_faux — relier ou ranger des étiquettes y ferait perdre
sur la montre et non sur le savoir. C-est aussi l-étape où l-on pose la
question qui sépare deux choses qu-on confond.`;

const TYPES = `qcm           { "question": "…", "options": ["…", "…", "…"] } + { "index": 0 }
              Trois réponses. La question fait 90 caractères au plus, chaque
              réponse 70 au plus. Les mauvaises réponses doivent être
              plausibles : une réponse absurde ne fait pas réfléchir.
              Elles doivent aussi avoir À PEU PRÈS LA MÊME LONGUEUR que la
              bonne. Une bonne réponse deux fois plus longue se repère sans
              lire la question.

vrai_faux     { "statement": "…" } + { "value": true }
              110 caractères au plus. Vise moitié de vrai, moitié de faux sur
              l-ensemble : toujours vrai se devine sans savoir.

texte_a_trous { "text": "… {{1}} …", "blanks": 1 } + { "values": ["mot"] }
              Un ou deux trous. LA RÉPONSE EST UN SEUL MOT, sans espace : le
              clavier de cet exercice n-a pas de touche espace, et « 3 000 »
              ou « eau de javel » seraient impossibles à taper. Seize lettres
              au plus. Lettres, accents français, chiffres, trait d-union,
              virgule et point uniquement.

association   { "question": "…", "gauche": [...], "droite": [...] } + { "order": [0,1,2] }
              2 à 4 paires. order[i] est l-indice dans "droite" de ce qui va
              avec gauche[i]. Écris les paires en face l-une de l-autre
              (order [0,1,2]) : l-application mélange l-affichage elle-même.

chronologie   { "question": "…", "tokens": [...] } + { "order": [0,1,2] }
              3 à 5 étiquettes, données DANS LE BON ORDRE, order [0,1,2,…].
              Pour un ordre réel : des étapes, des dates, une suite de mots
              d-une phrase. Jamais pour une liste sans ordre.`;

const PIEGES = `CE QUI A DÉJÀ RATÉ, ET QU-ON NE REFAIT PAS.

La réponse toujours à la même place. Sur 277 questions à choix, la bonne
réponse était la première. Les 277. L-application mélange désormais
l-affichage, donc range la bonne réponse où tu veux — mais ne compense pas
en la cachant toujours en dernier.

La réponse reconnaissable à sa forme. La plus longue, la plus précise, la
seule bien rédigée : l-enfant la trouve sans rien savoir.

Les notions qui se confondent, non séparées. Quand deux ou trois notions de
la leçon se ressemblent par les mots — le nom, la nationalité, l-identité —
l-enfant les récite dans l-ordre sans savoir laquelle fait quoi. Chaque fois
que tu interroges l-une, mets les autres dans les mauvaises réponses. C-est
la seule façon de réviser la différence plutôt que la liste.

La question qui porte sur un point douteux. Si le cahier se trompe ou se
contredit, on enseigne ce qu-il dit mais on n-interroge pas dessus.

La réponse impossible à taper. Deux mots, un nombre avec une espace, un
symbole absent du clavier : l-enfant ne peut pas la réussir, quoi qu-il
écrive, et la faute est comptée contre lui.`;

const FORMAT = `Tu réponds par un unique objet JSON, sans texte autour :

{
  "notions": [
    {
      "id": "l-identifiant exact de la notion",
      "explications": [
        { "registre": "simple | analogie | histoire | visuel | pas_a_pas",
          "corps": "une ou deux phrases, 190 caractères au plus" }
      ],
      "questions": [
        { "kind": "qcm | vrai_faux | texte_a_trous | association | chronologie",
          "level": 1,
          "payload": { },
          "answer": { },
          "explain": "pourquoi c-est cette réponse, une phrase courte" }
      ]
    }
  ],
  "avertissements": ["ce qui t-a gêné"]
}

Pour CHAQUE notion : deux ou trois explications de registres différents, et
EXACTEMENT CINQ questions dont au moins une à chacune des étapes 1, 2, 3 et
4. La cinquième est une seconde question d-étape 1 ou 2.`;

function consigne(contexte: string): string {
  return `Tu écris les explications et les questions de révision d-une leçon déjà
transcrite d-un cahier du primaire camerounais.

${contexte}

${HONNETETE}

${TON}

${ETAPES}

LES TYPES DE QUESTION

${TYPES}

LES EXPLICATIONS. Deux ou trois par notion, de registres différents :
- simple    : redire la notion autrement, avec des mots plus courts
- analogie  : la rapprocher de ce que l-enfant connaît déjà chez lui
- visuel    : décrire ce qu-on voit, ce qui se compte, ce qui se montre
- pas_a_pas : la décomposer en gestes ou en moments successifs
- histoire  : une phrase de récit, pour une notion de date
Aucune n-ajoute de savoir : elles redisent la notion, elles ne l-étendent pas.

${PIEGES}

${FORMAT}`;
}

type Sortie = {
  notions: Array<{
    id: string;
    explications: Array<{ registre: string; corps: string }>;
    questions: Item[];
  }>;
  avertissements?: string[];
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });

  const repondre = (corps: unknown, status = 200) =>
    new Response(JSON.stringify(corps), {
      status,
      headers: { ...CORS, 'Content-Type': 'application/json' },
    });

  const autorisation = req.headers.get('Authorization');
  if (!autorisation) return repondre({ erreur: 'authentification requise' }, 401);

  const cle = Deno.env.get('ANTHROPIC_API_KEY');
  if (!cle) return repondre({ erreur: 'ANTHROPIC_API_KEY absente des secrets' }, 500);

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_ANON_KEY')!,
    { global: { headers: { Authorization: autorisation } } },
  );

  const { data: utilisateur } = await supabase.auth.getUser();
  const parentId = utilisateur?.user?.id;
  if (!parentId) return repondre({ erreur: 'session invalide' }, 401);

  let lessonId: string | undefined;
  let itemId: string | undefined;
  let fond = false;
  let tour = 1;
  try {
    const corps = await req.json();
    lessonId = corps.lesson_id;
    itemId = corps.item_id;
    fond = corps.fond === true;
    tour = Number(corps.tour) || 1;
  } catch (_) {
    return repondre({ erreur: 'corps illisible' }, 400);
  }

  type Ancien = Item & { id: string; notion_id: string };
  let ancien: Ancien | null = null;
  if (itemId) {
    const { data } = await supabase
      .from('items')
      .select('id, notion_id, kind, level, payload, answer, explain, notions(lesson_id)')
      .eq('id', itemId)
      .maybeSingle();
    if (!data) return repondre({ erreur: 'question introuvable' }, 404);
    ancien = data as unknown as Ancien;
    lessonId = (data as unknown as { notions: { lesson_id: string } }).notions.lesson_id;
  }
  if (!lessonId) return repondre({ erreur: 'lesson_id manquant' }, 400);

  const { data: lecon, error: errLecon } = await supabase
    .from('lessons')
    .select('id, title, summary, lang, chapter, classes(code), subjects(label)')
    .eq('id', lessonId)
    .maybeSingle();
  if (errLecon) return repondre({ erreur: errLecon.message }, 400);
  if (!lecon) return repondre({ erreur: 'leçon introuvable' }, 404);

  type Notion = { id: string; kind: string; statement: string };
  const { data: lues } = await supabase
    .from('notions')
    .select('id, kind, statement, sort_order')
    .eq('lesson_id', lessonId)
    // Ce que le parent a retiré ne mérite pas de questions.
    .neq('status', 'rejected')
    .order('sort_order');
  const notions = (lues ?? []) as Notion[];
  if (notions.length === 0) return repondre({ erreur: 'leçon sans notion' }, 400);

  const classe = (lecon as { classes?: { code?: string } }).classes?.code ?? '';
  const matiere = (lecon as { subjects?: { label?: string } }).subjects?.label ?? '';

  const contexte =
    `Leçon : « ${lecon.title} »` +
    (lecon.chapter ? `, chapitre « ${lecon.chapter} »` : '') +
    (matiere ? `, matière ${matiere}` : '') +
    (classe ? `, classe ${classe}` : '') +
    `.\nLangue de la leçon : ${lecon.lang === 'en' ? 'anglais' : 'français'}. ` +
    `Tu écris TOUT dans cette langue — questions, explications et justifications.` +
    (lecon.summary ? `\nÀ retenir : ${lecon.summary}` : '');

  const anthropic = new Anthropic({ apiKey: cle });

  async function demander<T>(demande: string): Promise<T> {
    const params: Record<string, unknown> = {
      model: 'claude-opus-5-5',
      max_tokens: 16000,
      output_config: { effort: 'high' },
      system: consigne(contexte),
      messages: [{ role: 'user', content: demande }],
    };
    // L-objet est typé largement : « effort » est récent, et un désaccord de
    // types avec la version du SDK installée ferait échouer la construction de
    // la fonction, pas son exécution.
    const reponse = await anthropic.messages.stream(params as Anthropic.MessageStreamParams).finalMessage();
    const texte = reponse.content
      .filter((b): b is Anthropic.TextBlock => b.type === 'text')
      .map((b) => b.text)
      .join('');
    return courber(lireJson<T>(texte));
  }

  const voisines = (n: Notion) =>
    notions
      .filter((x) => x.id !== n.id)
      .map((x) => '- ' + x.statement)
      .join('\n');
  const presenter = (n: Notion) =>
    `La notion à travailler :\nid: ${n.id}\ntype: ${n.kind}\nénoncé: ${n.statement}\n\n` +
    (notions.length > 1
      ? `Les autres notions de la leçon, pour les mauvaises réponses et pour ne pas tout confondre. ` +
        `N-écris rien pour elles :\n${voisines(n)}\n\n`
      : '');

  // ── une seule question, à la place d-une autre
  if (ancien) {
    const n = notions.find((x) => x.id === ancien!.notion_id);
    if (!n) return repondre({ erreur: 'notion retirée' }, 400);
    const { data: soeurs } = await supabase.from('items').select('payload').eq('notion_id', n.id);
    try {
      for (let essai = 0; essai < 2; essai++) {
        const sortie = await demander<Sortie>(
          presenter(n) +
            `Écris UNE SEULE question d-étape ${ancien.level}, et aucune explication. ` +
            `Elle remplace une question que le parent n-a pas aimée. Elle doit être différente de celles-ci :\n` +
            (soeurs ?? []).map((s) => '- ' + JSON.stringify((s as { payload: unknown }).payload)).join('\n'),
        );
        const q = (sortie.notions?.[0]?.questions ?? []).find(
          (x) => x.level === ancien!.level && fauteDeQuestion(x) === null,
        );
        if (q) return repondre({ question: q });
      }
      return repondre({ erreur: 'aucune question valable' }, 502);
    } catch (e) {
      return repondre({ erreur: e instanceof Error ? e.message : String(e) }, 500);
    }
  }

  // ── toutes les notions qui n-ont pas encore leurs questions
  const aDesQuestions = async (ids: string[]) => {
    const { data } = await supabase.from('items').select('notion_id').in('notion_id', ids);
    return new Set((data ?? []).map((i) => (i as { notion_id: string }).notion_id));
  };
  const avec = await aDesQuestions(notions.map((n) => n.id));
  const aFaire = notions.filter((n) => !avec.has(n.id));
  if (aFaire.length === 0) return repondre({ notions: 0, questions: 0, avertissements: [] });

  const depart = Date.now();
  const avertissements: string[] = [];
  let faites = 0;
  let questions = 0;
  /** Les notions que le temps n-a pas laissé finir. */
  const reste: Notion[] = [];
  const tempsEcoule = () => Date.now() - depart > DERNIER_DEPART;

  async function ecrire(n: Notion) {
    let bonnes: Item[] = [];
    let explications: Sortie['notions'][0]['explications'] = [];
    let fautes: string[] = [];
    // Deux passages. Le second ne redemande que les étapes qui manquent : une
    // question déjà bonne ne se rejette pas parce que sa voisine est ratée.
    for (let passage = 0; passage < 2; passage++) {
      const manque = etapesManquantes(bonnes);
      if (manque.length === 0) break;
      if (passage > 0 && tempsEcoule()) {
        reste.push(n);
        return;
      }
      const sortie = await demander<Sortie>(
        presenter(n) +
          (passage === 0
            ? 'Écris ses explications et ses cinq questions.'
            : `Il manque seulement ceci : une question pour chacune des étapes ${manque.join(', ')}. ` +
              `N-écris rien d-autre.` +
              (fautes.length ? ` Au premier essai, ces fautes ont été relevées : ${fautes.join(' ; ')}.` : '')),
      );
      const s = sortie.notions?.[0];
      fautes = [];
      for (const q of s?.questions ?? []) {
        const faute = fauteDeQuestion(q);
        if (faute) fautes.push(faute);
        else if (passage === 0 || manque.includes(q.level)) bonnes.push(q);
      }
      if (passage === 0) {
        explications = (s?.explications ?? [])
          .filter((e) => REGISTRES.includes(e.registre) && e.corps?.trim())
          .slice(0, 3);
      }
    }
    bonnes = bonnes.slice(0, 6);
    if (etapesManquantes(bonnes).length > 0) {
      avertissements.push(`Questions à réécrire pour « ${n.statement.slice(0, 60)} »`);
      console.error('notion sans questions', n.id, fautes.join(' ; '));
      return;
    }
    // Deux lancements se croisent parfois : le premier arrivé garde la place.
    if ((await aDesQuestions([n.id])).size > 0) return;
    const { error } = await supabase.from('items').insert(
      bonnes.map((q) => ({
        parent_id: parentId,
        notion_id: n.id,
        kind: q.kind,
        level: q.level,
        payload: q.payload,
        answer: q.answer,
        explain: q.explain ?? null,
        status: 'pending',
      })),
    );
    if (error) throw error;
    faites++;
    questions += bonnes.length;
    if (explications.length > 0) {
      const { error: errExpl } = await supabase.from('explanations').insert(
        explications.map((e) => ({
          parent_id: parentId,
          notion_id: n.id,
          register: e.registre,
          body: e.corps.slice(0, 200),
          status: 'pending',
        })),
      );
      // Les questions sont là : une explication perdue ne les annule pas.
      if (errExpl) console.error('explications', n.id, errExpl.message);
    }
  }

  async function toutEcrire() {
    const file = [...aFaire];
    let derniereErreur: unknown = null;
    await Promise.all(
      Array.from({ length: DE_FRONT }, async () => {
        while (file.length > 0 && !tempsEcoule()) {
          const n = file.shift()!;
          try {
            await ecrire(n);
          } catch (e) {
            derniereErreur = e;
            console.error('notion', n.id, e);
            avertissements.push(`Questions à réécrire pour « ${n.statement.slice(0, 60)} »`);
          }
        }
      }),
    );
    // Le temps a manqué : un nouvel appel, avec un temps neuf, prend la suite.
    if (fond && file.length + reste.length > 0 && tour < 4) {
      await fetch(`${Deno.env.get('SUPABASE_URL')}/functions/v1/write-questions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: autorisation!,
          apikey: Deno.env.get('SUPABASE_ANON_KEY')!,
        },
        body: JSON.stringify({ lesson_id: lessonId, fond: true, tour: tour + 1 }),
      });
    }
    if (faites === 0 && derniereErreur) throw derniereErreur;
  }

  if (fond) {
    const travail = toutEcrire();
    if (enFond(travail)) return repondre({ en_cours: true, notions: aFaire.length }, 202);
    await travail.catch(() => {});
    return repondre({ notions: faites, questions, avertissements });
  }

  try {
    await toutEcrire();
    return repondre({ notions: faites, ecartees: aFaire.length - faites, questions, avertissements });
  } catch (e) {
    return repondre({ erreur: e instanceof Error ? e.message : String(e) }, 500);
  }
});
