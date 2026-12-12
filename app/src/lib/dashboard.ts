import { toutLire } from './toutLire';
import { supabase } from './supabase';
import { etapeCourante, etapeImage, imageGagnee, reussitesParNiveau } from './paliers';
import {
  decouperEnSeries,
  lireValidation,
  tempsEcoule,
  type Naissances,
  serieParfaite,
  type MancheRow,
} from './manche';
import {
  calculerSerie,
  construireContexte,
  etatRang,
  objectifDuJour,
  quetesDuJour,
  trophees,
} from './jeu';
import type { EtatRang, Objectif, Quete, RepereItem, Serie, Trophee } from './jeu';

/**
 * Ce que l'enfant voit en arrivant.
 *
 * Tout est déduit du journal des tentatives et de la maîtrise : rien n'est
 * stocké en double. Si la formule de progression change un jour, ce tableau
 * change avec elle sans migration.
 */

export type Autocollant = {
  notionId: string;
  matiereId: string | null;
  statement: string;
  illustration: string | null;
  acquis: boolean;
};

export type LeconResume = {
  id: string;
  title: string;
  illustration: string | null;
  matiere: string | null;
  matiereId: string | null;
  /** L'intitulé du cahier : « Éducation à la paix », « Droits et devoirs ». */
  chapitre: string | null;
  /** Le jour écrit en haut de la page, quand le cahier le porte. */
  date: string | null;
  couleur: string | null;
  notions: number;
  acquises: number;
  dues: number;
  /**
   * Notions déjà travaillées dont la date de révision est arrivée.
   *
   * Différent de `dues`, qui compte aussi tout ce qui n'a jamais été vu :
   * c'est ce qu'il faut pour bâtir une mission, mais pas pour une pastille.
   * Annoncer « 3 à revoir » à un enfant qui n'a jamais ouvert la leçon est
   * faux, et ça met du rouge partout dès le premier écran.
   */
  aRevoir: number;
  /** L'étape en cours dans cette leçon, 1 à 3. */
  etape: number;
  /** Les trois étapes sont franchies. */
  etapeTerminee: boolean;
  /** Notions validées à l'étape en cours, et nombre total à y valider. */
  etapeFaites: number;
  etapeTotal: number;
  /**
   * La leçon est validée : une manche sans faute, et rien de raté depuis.
   *
   * Franchir les quatre étapes ne suffit pas. `etapeTerminee` dit que
   * l'escalier est gravi ; `validee` dit que la leçon est sue.
   */
  validee: boolean;
  /** Elle l'a été, puis une notion a été ratée : la manche est à refaire. */
  validationPerdue: boolean;
  /**
   * Où en est la manche, série par série.
   *
   * La manche se joue en séries d'une douzaine de questions, chacune sans
   * faute. La carte de la leçon le montre, sinon l'enfant ne saurait pas
   * qu'il lui reste une série et non la leçon entière.
   */
  seriesTenues: number;
  seriesTotal: number;
};

/**
 * Une matière, vue comme un dossier.
 *
 * Six leçons tiennent dans une liste ; vingt n'y tiennent pas. L'enfant
 * choisit d'abord la matière, puis la leçon — deux écrans courts valent
 * mieux qu'un écran interminable.
 */
export type MatiereResume = {
  id: string;
  label: string;
  couleur: string | null;
  /** La couverture du dossier : l'image de sa première leçon. */
  illustration: string | null;
  lecons: number;
  /** Leçons dont une étape reste à franchir. */
  enCours: number;
  aRevoir: number;
};

export type TableauDeBord = {
  lecons: LeconResume[];
  matieres: MatiereResume[];
  duesTotal: number;
  points: number;
  serie: Serie;
  rang: EtatRang;
  objectif: Objectif;
  quetes: Quete[];
  trophees: Trophee[];
  /** Jours où l'enfant a répondu, du plus récent au plus ancien. */
  jours: string[];
  /**
   * Manches parfaites d'affilée, toutes leçons confondues.
   *
   * Elle est calculée ici plutôt que par une requête à part : les manches
   * de l'enfant sont déjà lues à cet endroit, de la plus récente à la plus
   * ancienne, qui est exactement l'ordre que serieParfaite attend.
   */
  serieManches: number;
  autocollants: Autocollant[];
  prochaineLecon: string | null;
};

/**
 * La plus longue série de jours jamais tenue, avec la règle de la série en
 * cours : un seul trou pardonné, et seulement au-delà de trois jours tenus.
 * Les trophées de série se lisent sur elle. Lus sur la série en cours, ils
 * disparaissaient le jour où elle se cassait.
 */
function meilleureSerieDeJours(jours: string[]): number {
  const vus = new Set(jours);
  const avant = (jour: string, n: number) => {
    const d = new Date(`${jour}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() - n);
    return d.toISOString().slice(0, 10);
  };
  let meilleure = 0;
  for (const fin of vus) {
    // On ne compte qu'à partir des fins de série : le lendemain n'a pas été joué.
    if (vus.has(avant(fin, -1))) continue;
    let compte = 0;
    let pardon = false;
    for (let i = 0; ; ) {
      if (vus.has(avant(fin, i))) {
        compte += 1;
        i += 1;
      } else if (!pardon && compte >= 3 && vus.has(avant(fin, i + 1))) {
        pardon = true;
        i += 1;
      } else break;
    }
    meilleure = Math.max(meilleure, compte);
  }
  return meilleure;
}

export async function chargerTableauDeBord(childId: string): Promise<TableauDeBord> {
  // La classe de l'enfant commande ce qu'il voit. Sans ce filtre, un CM1
  // trouvait les leçons de CE1 de son frère dans sa propre liste — et les
  // comptait dans sa progression.
  // Seules les leçons attendent la classe : le reste part en même temps.
  const lireLecons = async () => {
    const { data: enfant, error: erreurEnfant } = await supabase
      .from('children')
      .select('class_id')
      .eq('id', childId)
      .single();
    if (erreurEnfant) throw erreurEnfant;

    // Une leçon sans classe reste visible par tous : c'est le cas d'un document
    // importé avant que le parent ait choisi la classe.
    const classe = (enfant as { class_id: string | null }).class_id;
    return supabase
      .from('lessons')
      .select(
        'id, title, illustration, subject_id, chapter, taught_on, subjects(label, color), ' +
          'notions(id, statement, illustration, status, sort_order, created_at, ' +
          'items(id, level, status))',
      )
      .eq('status', 'approved')
      .or(classe ? `class_id.eq.${classe},class_id.is.null` : 'class_id.is.null')
      .order('sort_order');
  };

  const [lecons, maitrise, recompenses, tentatives, justes, fausses, manches] = await Promise.all([
    lireLecons(),
    // Ces trois lectures-là grandissent avec chaque réponse : elles se lisent
    // en entier, page après page (voir toutLire).
    toutLire<{ notion_id: string; level: number; next_review: string | null }>((de, a) =>
      supabase.from('mastery').select('notion_id, level, next_review').eq('child_id', childId)
        .order('notion_id').range(de, a),
    ).then((data) => ({ data, error: null })),
    toutLire<{ value: number | null; created_at: string }>((de, a) =>
      supabase.from('rewards').select('value, created_at').eq('child_id', childId)
        .order('created_at').order('id').range(de, a),
    ).then((data) => ({ data, error: null })),
    supabase
      .from('attempts')
      .select('item_id, correct, created_at')
      .eq('child_id', childId)
      .order('created_at', { ascending: false })
      .limit(400),
    // Seules les bonnes réponses situent l'étape. Elles sont lues en ENTIER :
    // tronquée à mille lignes, la liste faisait reculer des étapes franchies.
    toutLire<{ item_id: string; created_at: string }>((de, a) =>
      supabase
        .from('attempts')
        .select('item_id, created_at')
        .eq('child_id', childId)
        .eq('correct', true)
        .order('created_at')
        .order('id')
        .range(de, a),
    ).then((data) => ({ data, error: null })),
    // Les fautes datées, sans limite elles non plus : ce sont elles qui font
    // perdre une validation, et en manquer une la laisserait affichée à tort.
    toutLire<{ item_id: string; created_at: string; answer: unknown }>((de, a) =>
      supabase
        .from('attempts')
        .select('item_id, created_at, answer')
        .eq('child_id', childId)
        .eq('correct', false)
        .order('created_at')
        .order('id')
        .range(de, a),
    ).then((data) => ({ data, error: null })),
    // Lues en entier, par pages : au-delà de mille manches, Supabase coupait les
    // plus anciennes sans le dire, et les premières leçons validées perdaient
    // leur validation (pouvoirs de l'île, lanternes, niveau du personnage).
    toutLire<MancheRow>((de, a) =>
      supabase
        .from('manches')
        .select('lesson_id, questions, justes, reussie, notions_ratees, notions, created_at')
        .eq('child_id', childId)
        .order('created_at', { ascending: false })
        .order('id', { ascending: false })
        .range(de, a),
    ).then((data) => ({ data, error: null })),
  ]);

  if (lecons.error) throw lecons.error;
  if (manches.error) throw manches.error;

  // Toutes les manches de l'enfant, déjà triées de la plus récente à la
  // plus ancienne par la requête : c'est l'ordre que serieParfaite attend.
  const toutesLesManches = (manches.data ?? []) as MancheRow[];

  // Les manches de chaque leçon, de la plus récente à la plus ancienne.
  const manchesParLecon = new Map<string, MancheRow[]>();
  for (const m of (manches.data ?? []) as MancheRow[]) {
    const liste = manchesParLecon.get(m.lesson_id) ?? [];
    liste.push(m);
    manchesParLecon.set(m.lesson_id, liste);
  }

  const suivi = new Map<string, { level: number; next_review: string | null }>();
  for (const m of maitrise.data ?? []) {
    suivi.set(m.notion_id, { level: m.level, next_review: m.next_review });
  }

  const aujourdhui = new Date().toISOString().slice(0, 10);
  const brutes = (lecons.data ?? []) as unknown as Array<{
    id: string;
    title: string;
    illustration: string | null;
    subject_id: string | null;
    chapter: string | null;
    taught_on: string | null;
    subjects: { label: string; color: string | null } | null;
    notions: Array<{
      id: string;
      statement: string;
      illustration: string | null;
      status: string;
      sort_order: number | null;
      created_at: string;
      items: Array<{ id: string; level: number; status: string }>;
    }>;
  }>;

  const resumes: LeconResume[] = [];
  const autocollants: Autocollant[] = [];
  const repere = new Map<string, RepereItem>();
  /** Pour chaque notion gagnée, le jour où son image est tombée. */
  const jourDesImages = new Map<string, string>();

  // Le premier « juste » de chaque question, pour dater les événements du jour.
  const premierJuste = new Map<string, string>();
  for (const j of justes.data ?? []) {
    const jour = String(j.created_at).slice(0, 10);
    const connu = premierJuste.get(j.item_id);
    if (!connu || jour < connu) premierJuste.set(j.item_id, jour);
  }

  // Les notions sont remises dans l'ordre de la leçon. PostgREST ne promet
  // aucun ordre sur une table imbriquée, et la salle de jeu, elle, trie par
  // sort_order : sans ce tri les séries de la manche n'auraient pas été
  // découpées au même endroit ici et là-bas, et la carte aurait annoncé une
  // série que l'enfant n'allait pas jouer. L'ordre de la collection, qui suit
  // celui-ci, devient par la même occasion celui du cahier.
  for (const lecon of brutes) {
    const notions = lecon.notions
      .filter((n) => n.status === 'approved')
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
    let acquises = 0;
    let dues = 0;
    let aRevoir = 0;

    // L'étape se lit avec la règle de la salle de jeu, importée telle quelle.
    const avecItems = notions.map((n) => ({
      id: n.id,
      items: (n.items ?? []).filter((i) => i.status === 'approved'),
    }));
    const reussies = reussitesParNiveau(avecItems, justes.data ?? []);
    const { niveau, termine } = etapeCourante(avecItems, reussies);

    // La validation suit la même règle que la salle de jeu, importée telle
    // quelle : une manche réussie, et aucune faute depuis.
    const notionDeItem = new Map<string, string>();
    for (const n of avecItems) for (const i of n.items) notionDeItem.set(i.id, n.id);
    const reponsesDeLaLecon = [
      ...(justes.data ?? []).map((r) => ({ ...r, correct: true })),
      // Un chrono expiré ne casse pas la validation (voir tempsEcoule).
      ...(fausses.data ?? [])
        .filter((r) => !tempsEcoule(r.answer))
        .map((r) => ({ item_id: r.item_id, created_at: r.created_at, correct: false })),
    ]
      .map((r) => ({
        notion_id: notionDeItem.get(r.item_id) ?? '',
        correct: r.correct,
        created_at: r.created_at,
      }))
      .filter((r) => r.notion_id !== '');
    const series = decouperEnSeries(avecItems).map((s) => s.map((n) => n.id));
    // La date d-entrée de chaque notion : une manche d-avant le découpage ne
    // couvre pas une notion ajoutée depuis.
    const naissances: Naissances = {};
    for (const n of notions) naissances[n.id] = n.created_at;
    const validation = lireValidation(
      series,
      manchesParLecon.get(lecon.id) ?? [],
      reponsesDeLaLecon,
      naissances,
    );

    for (const n of avecItems) {
      for (const i of n.items) {
        repere.set(i.id, {
          niveau: i.level,
          notionId: n.id,
          matiereId: lecon.subject_id,
          leconId: lecon.id,
        });
      }
    }

    for (const [rang, notion] of notions.entries()) {
      const m = suivi.get(notion.id);
      // L'image se gagne sur l'escalier, et la maîtrise ne sert plus qu'à
      // espacer les révisions : deux comptes différents, deux rôles.
      const acquis = imageGagnee(avecItems[rang], reussies);
      if (acquis) {
        acquises += 1;
        const niveauImage = etapeImage(avecItems[rang]);
        const jours = avecItems[rang].items
          .filter((i) => i.level === niveauImage)
          .map((i) => premierJuste.get(i.id))
          .filter((j): j is string => Boolean(j))
          .sort();
        if (jours[0]) jourDesImages.set(notion.id, jours[0]);
      }
      if (!m?.next_review || m.next_review <= aujourdhui) dues += 1;
      if (m?.next_review && m.next_review <= aujourdhui) aRevoir += 1;
      autocollants.push({
        notionId: notion.id,
        matiereId: lecon.subject_id,
        statement: notion.statement,
        illustration: notion.illustration,
        acquis,
      });
    }
    const aValider = avecItems.filter((n) => n.items.some((i) => i.level === niveau));

    resumes.push({
      id: lecon.id,
      title: lecon.title,
      illustration: lecon.illustration,
      matiere: lecon.subjects?.label ?? null,
      matiereId: lecon.subject_id,
      chapitre: lecon.chapter,
      date: lecon.taught_on,
      couleur: lecon.subjects?.color ?? null,
      notions: notions.length,
      acquises,
      dues,
      aRevoir,
      etape: niveau,
      etapeTerminee: termine,
      validee: validation.validee,
      validationPerdue: validation.perdueLe !== null && !validation.validee,
      seriesTenues: validation.seriesTenues,
      seriesTotal: validation.seriesTotal,
      etapeFaites: termine ? aValider.length : (reussies.get(niveau)?.size ?? 0),
      etapeTotal: aValider.length,
    });
  }

  // La leçon mise en avant est celle dont une étape reste à franchir : c'est
  // l'escalier qui tire l'enfant, pas le calendrier. Quand tout est gravi, on
  // repasse la main à la révision espacée, et la leçon la plus due remonte.
  const enCours = resumes.filter((l) => !l.etapeTerminee && l.etapeTotal > 0);
  const prochaine =
    enCours.sort((a, b) => a.etape - b.etape || b.etapeTotal - b.etapeFaites - (a.etapeTotal - a.etapeFaites))[0] ??
    [...resumes].sort((a, b) => b.dues - a.dues)[0];

  // Les jours joués se lisent sur TOUT le journal (bonnes et mauvaises
  // réponses, lues en entier), et non sur les 400 dernières réponses : un
  // enfant qui en donne six cents dans la semaine voyait ses premiers jours
  // disparaître de « Ta semaine », et sa série de jours se casser à tort.
  const jours = [
    ...new Set(
      [...(justes.data ?? []), ...(fausses.data ?? [])].map((t) => String(t.created_at).slice(0, 10)),
    ),
  ];

  // Les dossiers, dans l'ordre d'apparition des leçons : l'enfant retrouve
  // ses matières à la même place d'une fois sur l'autre.
  const parMatiere = new Map<string, MatiereResume>();
  for (const l of resumes) {
    if (!l.matiereId) continue;
    const dossier = parMatiere.get(l.matiereId) ?? {
      id: l.matiereId,
      label: l.matiere ?? 'Leçons',
      couleur: l.couleur,
      illustration: l.illustration,
      lecons: 0,
      enCours: 0,
      aRevoir: 0,
    };
    dossier.lecons += 1;
    if (!l.etapeTerminee && l.etapeTotal > 0) dossier.enCours += 1;
    dossier.aRevoir += l.aRevoir;
    if (!dossier.illustration) dossier.illustration = l.illustration;
    parMatiere.set(l.matiereId, dossier);
  }

  const etoiles = (recompenses.data ?? []).reduce((somme, r) => somme + (r.value ?? 0), 0);
  const serie = calculerSerie(jours);

  const gains = (recompenses.data ?? []).map((r) => ({
    value: r.value ?? 0,
    jour: String(r.created_at).slice(0, 10),
  }));

  const brutesTentatives = (tentatives.data ?? []) as unknown as Array<{
    item_id: string;
    correct: boolean;
    created_at: string;
  }>;
  const journal = brutesTentatives.map((t) => ({
    itemId: t.item_id,
    correct: t.correct,
    jour: String(t.created_at).slice(0, 10),
    a: String(t.created_at),
  }));

  const imagesDuJour = [...jourDesImages.values()].filter((j) => j === aujourdhui).length;

  // Un album est complet quand toutes les images d'une matière sont gagnées.
  const albums = new Map<string, { total: number; gagnes: number }>();
  for (const a of autocollants) {
    if (!a.illustration || !a.matiereId) continue;
    const album = albums.get(a.matiereId) ?? { total: 0, gagnes: 0 };
    album.total += 1;
    if (a.acquis) album.gagnes += 1;
    albums.set(a.matiereId, album);
  }

  // La plus longue suite de bonnes réponses au chrono, sur tout le journal, lu
  // en entier plus haut. Sur les 400 dernières réponses seulement, « Défi
  // parfait » disparaissait quatre cents réponses après avoir été gagné.
  const auChrono = [
    ...(justes.data ?? []).map((t) => ({ itemId: t.item_id, correct: true, a: String(t.created_at) })),
    ...(fausses.data ?? []).map((t) => ({ itemId: t.item_id, correct: false, a: String(t.created_at) })),
  ]
    .filter((t) => repere.get(t.itemId)?.niveau === 4)
    .sort((x, y) => (x.a < y.a ? -1 : x.a > y.a ? 1 : 0));
  let meilleureSerieDefi = 0;
  let suite = 0;
  for (const t of auChrono) {
    suite = t.correct ? suite + 1 : 0;
    if (suite > meilleureSerieDefi) meilleureSerieDefi = suite;
  }

  const avecImage = autocollants.filter((a) => a.illustration);
  const contexte = construireContexte(journal, repere, gains, imagesDuJour);

  return {
    lecons: resumes,
    matieres: [...parMatiere.values()],
    duesTotal: resumes.reduce((n, l) => n + l.dues, 0),
    points: etoiles,
    serie,
    rang: etatRang(etoiles),
    objectif: objectifDuJour(gains),
    quetes: quetesDuJour(contexte),
    trophees: trophees({
      etoiles,
      images: avecImage.filter((a) => a.acquis).length,
      albumsComplets: [...albums.values()].filter((a) => a.total > 0 && a.gagnes === a.total).length,
      leconsTerminees: resumes.filter((l) => l.etapeTerminee).length,
      // Gagné une fois, gardé : la plus longue série tenue, pas celle en cours.
      serie: Math.max(serie.jours, meilleureSerieDeJours(jours)),
      meilleureSerieDefi,
    }),
    jours,
    serieManches: serieParfaite(toutesLesManches),
    autocollants,
    prochaineLecon: prochaine?.id ?? resumes[0]?.id ?? null,
  };
}
