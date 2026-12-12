import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icone from '../../components/parent/Icone';
import { Avancee, LIEN_PRINCIPAL, LIEN_SECOND, SousTitre, Titre } from '../../components/parent/Cadre';

/**
 * Le guide : six petites leçons pour prendre l'app en main.
 *
 * Chaque leçon tient en trois écrans et finit par un vrai geste, fait sur les
 * cours de la famille. Il n'y a ni quiz ni case à cocher : la leçon se coche
 * quand le geste a eu lieu (voir lib/guide.ts).
 */

/** Ce qu'on dessine dans le téléphone : t titre, l ligne, a ligne visée, b bouton. */
type Trait = ['t' | 'l' | 'a' | 'b', string] | ['photo'] | ['semaine'] | ['code'];
type Ecran = { titre: string; texte: string; dessin: Trait[] };

type Lecon = {
  titre: string;
  court: string;
  minutes: number;
  ecrans: Ecran[];
  /** « À vous » : l'invitation, le bouton, et où il mène. */
  geste: string;
  bouton: string;
  vers: (premierEnfant: string | null) => string;
};

export const LECONS: Lecon[] = [
  {
    titre: 'Ajouter votre enfant',
    court: 'Son prénom, sa classe, son école.',
    minutes: 1,
    ecrans: [
      {
        titre: 'Un profil par enfant',
        texte: 'Chaque enfant a son espace, ses leçons et son rapport. Vous pouvez en ajouter plusieurs.',
        dessin: [['t', 'Vos enfants'], ['l', 'Amina · CM1'], ['l', 'Samuel · Class 3'], ['b', 'Ajouter un enfant']],
      },
      {
        titre: 'Le prénom et la classe suffisent',
        texte: 'La classe décide des cours qui lui arrivent. L’école et la date de naissance peuvent attendre.',
        dessin: [['t', 'L’enfant'], ['a', 'Amina'], ['a', 'CM1'], ['l', 'École']],
      },
      {
        titre: 'Francophone ou anglophone',
        texte: 'Choisissez son sous-système : les classes proposées sont les bonnes, de la SIL au CM2 ou de Class 1 à Class 6.',
        dessin: [['t', 'Son école'], ['a', 'Francophone'], ['l', 'Anglophone'], ['b', 'Suivant']],
      },
    ],
    geste: 'Ajoutez votre premier enfant.',
    bouton: 'Ajouter un enfant',
    vers: () => '/parent?onglet=enfants&ajouter=1',
  },
  {
    titre: 'Photographier un cours',
    court: 'Une photo nette du cahier suffit.',
    minutes: 2,
    ecrans: [
      {
        titre: 'Une page, une photo',
        texte: 'Posez le cahier à plat, près d’une fenêtre. Toute la page doit tenir dans l’image, sans ombre.',
        dessin: [['photo']],
      },
      {
        titre: 'Envoyez plusieurs pages à la fois',
        texte: 'Photographiez toutes les pages à la suite. KlassAmy retrouve la matière et sépare les leçons.',
        dessin: [['t', 'Envoyer un cours'], ['l', 'Pour Amina'], ['a', '3 pages choisies'], ['b', 'Envoyer']],
      },
      {
        titre: 'Comptez quelques minutes',
        texte: 'KlassAmy lit les pages, en tire une leçon et écrit les questions. Vous pouvez fermer la page, ou photographier un autre cours.',
        dessin: [['t', 'Lecture du cahier…'], ['l', 'Géographie'], ['l', 'L’hydrographie'], ['a', '12 questions']],
      },
    ],
    geste: 'Prenez le cahier de ce soir et photographiez une page.',
    bouton: 'Photographier un cours',
    vers: () => '/parent?onglet=cours&ecran=ajouter',
  },
  {
    titre: 'Relire et publier',
    court: 'Rien n’arrive à l’enfant sans votre accord.',
    minutes: 2,
    ecrans: [
      {
        titre: 'Comparez avec la page',
        texte: 'La photo du cahier s’affiche à côté du texte. Vérifiez surtout les noms, les dates et les nombres.',
        dessin: [['photo'], ['l', 'La Sanaga est un fleuve.']],
      },
      {
        titre: 'Corrigez, puis publiez',
        texte: 'Touchez le crayon pour corriger une phrase ou une question. Quand tout est juste, publiez : la leçon arrive dans l’espace de l’enfant.',
        dessin: [['t', 'L’hydrographie'], ['a', 'La Sanaga est le plus long fleuve du Cameroun.'], ['l', 'Un affluent se jette dans un autre cours d’eau.'], ['b', 'Publier pour Amina']],
      },
      {
        titre: 'Un doute ? Ne publiez pas',
        texte: 'Une leçon non publiée reste invisible pour l’enfant. Vous pouvez y revenir demain, ou l’écarter.',
        dessin: [['t', 'À relire'], ['a', '1 leçon attend'], ['l', 'L’enfant ne la voit pas']],
      },
    ],
    geste: 'Relisez la leçon tirée de votre photo, puis publiez-la.',
    bouton: 'Voir les leçons à relire',
    vers: () => '/parent?onglet=cours',
  },
  {
    titre: 'Lire son rapport',
    court: 'Ce qui est réussi, ce qu’il faut reprendre.',
    minutes: 2,
    ecrans: [
      {
        titre: 'Commencez par « À reprendre ce soir »',
        texte: 'Trois ou quatre points précis, avec la réponse que votre enfant a donnée. Cinq minutes à table suffisent.',
        dessin: [['t', 'À reprendre ce soir'], ['a', 'La date de l’indépendance'], ['l', 'A répondu « 1961 »']],
      },
      {
        titre: 'Regardez les jours, pas la durée',
        texte: 'Dix minutes par jour valent mieux qu’une heure le dimanche. Le dessin montre chaque jour de la semaine.',
        dessin: [['t', 'Cette semaine'], ['semaine']],
      },
      {
        titre: 'Dites aussi ce qui va bien',
        texte: 'Le rapport nomme la matière la plus solide. Commencez par là quand vous en parlez ensemble.',
        dessin: [['t', 'Ce qui est réussi'], ['a', 'Agriculture'], ['l', '2 leçons validées']],
      },
    ],
    geste: 'Ouvrez le rapport complet de votre enfant.',
    bouton: 'Voir son rapport',
    vers: (id) => (id ? `/parent/enfant/${id}` : '/parent?onglet=enfants'),
  },
  {
    titre: 'Préparer une composition',
    court: 'Réviser avant les évaluations de l’école.',
    minutes: 2,
    ecrans: [
      {
        titre: 'Une épreuve par matière, chaque mois',
        texte: 'Comme à l’école : une situation problème, un oral, puis des exercices tirés de ses leçons.',
        dessin: [['t', 'Les compositions'], ['l', 'Mathématiques'], ['l', 'Français'], ['l', 'Sciences']],
      },
      {
        titre: 'Les leçons du mois sont déjà cochées',
        texte: 'Décochez ce qui n’est pas au programme de l’école, ajoutez une leçon plus ancienne si besoin.',
        dessin: [['t', 'Sciences'], ['a', 'L’eau potable'], ['a', 'La tige'], ['l', 'Les métaux']],
      },
      {
        titre: 'L’enfant compose sans aide',
        texte: 'Laissez l’épreuve aller jusqu’au bout. La note montre ce qui reste à revoir avant le vrai jour.',
        dessin: [['t', 'Composition de sciences'], ['a', '14 / 20'], ['l', 'À revoir : la tige']],
      },
    ],
    geste: 'Donnez une première épreuve, dans une seule matière.',
    bouton: 'Préparer une composition',
    vers: (id) => (id ? `/parent/enfant/${id}/composition` : '/parent?onglet=enfants'),
  },
  {
    titre: 'Régler les rappels du soir',
    court: 'Et protéger cet espace par un code.',
    minutes: 1,
    ecrans: [
      {
        titre: 'Un seul message, vers 18 h',
        texte: 'Il part seulement si l’enfant n’a pas encore joué. Activez-le sur le téléphone qui reste à la maison.',
        dessin: [['t', 'Rappels du soir'], ['a', 'Amina · activé'], ['l', 'Samuel']],
      },
      {
        titre: 'Quatre chiffres pour vous',
        texte: 'Sans code, un enfant peut ouvrir cet espace et publier une leçon. Choisissez un code que personne ne devine.',
        dessin: [['t', 'Espace parent'], ['code']],
      },
      {
        titre: 'Tout se change dans Compte',
        texte: 'Les rappels, le code et vos paiements sont au même endroit, dans le dernier onglet.',
        dessin: [['t', 'Réglages'], ['l', 'Rappels du soir'], ['l', 'Code de l’espace parent']],
      },
    ],
    geste: 'Activez un rappel ou choisissez un code.',
    bouton: 'Ouvrir les réglages',
    vers: () => '/parent?onglet=compte&reglage=code',
  },
];

const FONDS = ['bg-sky', 'bg-sand', 'bg-mint', 'bg-lilac', 'bg-sand', 'bg-sky'];

function Dessin({ traits, fond }: { traits: Trait[]; fond: string }) {
  return (
    <div aria-hidden="true" className={'flex h-80 justify-center overflow-hidden rounded-[28px] px-5 pt-7 ' + fond}>
      <div className="flex w-full max-w-[280px] flex-col gap-2.5 rounded-t-[28px] border-8 border-b-0 border-ink bg-paper px-4 pt-5">
        {traits.map((tr, i) => {
          if (tr[0] === 'photo') {
            return (
              <svg key={i} viewBox="0 0 220 150" className="w-full">
                <rect x="20" y="8" width="180" height="150" rx="10" className="fill-white-warm stroke-line" strokeWidth="2" />
                <path d="M40 34h80" className="stroke-clay-dark" strokeWidth="8" strokeLinecap="round" />
                {[58, 78, 98, 118, 138].map((y, k) => (
                  <path key={y} d={`M40 ${y}h${[140, 120, 136, 96, 128][k]}`} className="stroke-ink-2" strokeWidth="4" strokeLinecap="round" />
                ))}
                <path d="M4 30V4h26M190 4h26v26" fill="none" className="stroke-ink" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            );
          }
          if (tr[0] === 'semaine') {
            return (
              <span key={i} className="flex h-28 items-end gap-2">
                {[70, 45, 0, 90, 60, 0, 80].map((h, k) => (
                  <span key={k} className={'flex-1 rounded-lg ' + (h ? 'bg-leaf' : 'bg-line')} style={{ height: h ? `${h}%` : 6 }} />
                ))}
              </span>
            );
          }
          if (tr[0] === 'code') {
            return (
              <span key={i} className="flex justify-center gap-2.5 pt-3">
                {[0, 1, 2, 3].map((k) => (
                  <span key={k} className="grid h-14 w-11 place-items-center rounded-xl border-2 border-line bg-white-warm text-2xl font-bold">
                    {k < 3 ? '•' : ''}
                  </span>
                ))}
              </span>
            );
          }
          const [sorte, texte] = tr;
          return (
            <span
              key={i}
              className={
                {
                  t: 'font-kid text-xl leading-tight font-semibold',
                  l: 'rounded-xl bg-white-warm p-3 text-[15px] leading-snug',
                  a: 'rounded-xl border-2 border-clay-dark bg-white-warm p-3 text-[15px] leading-snug font-semibold',
                  b: 'rounded-full bg-clay-dark p-3 text-center text-base font-semibold text-white-warm',
                }[sorte]
              }
            >
              {texte}
            </span>
          );
        })}
      </div>
    </div>
  );
}

/** Une leçon du guide : trois écrans, puis le geste. */
export function LeconDuGuide({
  numero,
  faite,
  premierEnfant,
}: {
  numero: number;
  faite: boolean;
  premierEnfant: string | null;
}) {
  const lecon = LECONS[numero - 1];
  const [pas, setPas] = useState(0);
  const ecran = lecon.ecrans[pas];
  const dernier = pas === lecon.ecrans.length - 1;
  const geste = (
    <Link to={lecon.vers(premierEnfant)} className={LIEN_PRINCIPAL}>
      {lecon.bouton}
    </Link>
  );

  return (
    <div className="mx-auto grid w-full max-w-5xl gap-5 px-5 pt-5 pb-8 lg:grid-cols-2 lg:gap-x-12 lg:px-12">
      <div
        role="img"
        aria-label={`Écran ${pas + 1} sur ${lecon.ecrans.length}`}
        className="flex gap-1.5 lg:col-span-2"
      >
        {lecon.ecrans.map((_, i) => (
          <span key={i} className={'h-2 flex-1 rounded-full ' + (i <= pas ? 'bg-clay-dark' : 'bg-line')} />
        ))}
      </div>
      <Dessin traits={ecran.dessin} fond={FONDS[numero - 1]} />
      <div className="flex flex-col gap-5">
        <div aria-live="polite" className="grid gap-2 lg:min-h-40">
          <Titre>{ecran.titre}</Titre>
          <p className="text-[17px] leading-relaxed">{ecran.texte}</p>
        </div>
        {dernier ? (
          <div className="grid gap-3 rounded-[var(--radius-card)] bg-sand p-4">
            <p className="text-base leading-relaxed">
              <strong>{faite ? 'Déjà fait.' : 'À vous.'}</strong>{' '}
              {faite ? 'Vous pouvez recommencer quand vous voulez.' : `${lecon.geste} Cette leçon se cochera toute seule.`}
            </p>
            {geste}
          </div>
        ) : (
          <button type="button" onClick={() => setPas(pas + 1)} className={LIEN_PRINCIPAL}>
            Continuer
          </button>
        )}
        {pas > 0 ? (
          <button type="button" onClick={() => setPas(pas - 1)} className={LIEN_SECOND}>
            Écran précédent
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default function Guide({ faites }: { faites: boolean[] }) {
  const n = faites.filter(Boolean).length;
  const prochaine = faites.indexOf(false);
  const reste = LECONS.reduce((t, l, i) => t + (faites[i] ? 0 : l.minutes), 0);

  return (
    <>
      <div className="rounded-b-[32px] bg-sky lg:mx-auto lg:mt-10 lg:max-w-5xl lg:rounded-[32px]">
        <div className="grid max-w-2xl gap-3.5 px-5 pt-6 pb-7 lg:p-10">
          <Titre>{n === 6 ? 'Vous savez tout faire' : 'Prenez KlassAmy en main en dix minutes'}</Titre>
          <p className="text-[17px] leading-relaxed">
            {n === 6
              ? 'Les six leçons restent ici, pour y revenir quand vous voulez.'
              : 'Six petites leçons. Chacune se termine par un vrai geste, sur les cours de votre enfant.'}
          </p>
          <Avancee faites={faites} />
          {n < 6 ? (
            <p className="text-base font-semibold">
              {n} leçon{n > 1 ? 's' : ''} faite{n > 1 ? 's' : ''} sur 6, encore {reste} minute{reste > 1 ? 's' : ''}
            </p>
          ) : null}
        </div>
      </div>

      <ol className="mx-auto w-full max-w-5xl px-5 pt-7 pb-8 lg:px-12">
        {LECONS.map((l, i) => {
          const la = i === prochaine;
          return (
            <li key={l.titre} className="flex max-w-2xl gap-3.5">
              <span className="flex flex-col items-center">
                <span
                  className={
                    'grid h-11 w-11 shrink-0 place-items-center rounded-full font-kid text-xl font-semibold ' +
                    (faites[i]
                      ? 'bg-leaf text-ink'
                      : la
                        ? 'bg-clay-dark text-white-warm'
                        : 'border-2 border-line bg-white-warm text-ink-2')
                  }
                >
                  {faites[i] ? <Icone nom="ok" trait={3} /> : i + 1}
                </span>
                {i < 5 ? (
                  <span aria-hidden="true" className={'my-1 w-1 flex-1 rounded-full ' + (faites[i] ? 'bg-leaf' : 'bg-line')} />
                ) : null}
              </span>
              {la ? (
                <div className="mb-5 min-w-0 flex-1 rounded-[var(--radius-card)] bg-white-warm p-5 shadow-[var(--shadow-card)]">
                  <SousTitre>{l.titre}</SousTitre>
                  <p className="mt-1 text-base text-ink-2">{l.court}</p>
                  <Link to={`/parent?onglet=guide&lecon=${i + 1}`} className={LIEN_PRINCIPAL + ' mt-4 w-full'}>
                    {n === 0 ? 'Commencer' : 'Continuer'} · {l.minutes} min
                  </Link>
                </div>
              ) : (
                <Link
                  to={`/parent?onglet=guide&lecon=${i + 1}`}
                  className="flex min-h-14 min-w-0 flex-1 items-start justify-between gap-3 pt-0.5 pb-6"
                >
                  <span>
                    <strong className="block font-kid text-[19px] leading-snug font-semibold">{l.titre}</strong>
                    <span className="mt-0.5 block text-base leading-snug text-ink-2">{faites[i] ? 'Fait' : l.court}</span>
                  </span>
                  <span className="shrink-0 pt-0.5 text-base text-ink-2">{faites[i] ? 'Revoir' : `${l.minutes} min`}</span>
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </>
  );
}
