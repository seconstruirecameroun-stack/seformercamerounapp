import { useEffect, useRef, useState, type ReactElement, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Mascotte from '../components/jeu/Mascotte';
import Logo from '../components/Logo';

/**
 * La page qu'un parent voit avant d'avoir un compte.
 *
 * Elle n'a qu'un travail : faire comprendre en dix secondes ce que l'app fait
 * du cahier de son enfant, et donner envie d'essayer. Cinq blocs, pas un de
 * plus : le cahier qui devient un jeu, les trois étapes, le jeu, ce que le
 * parent garde en main, et un dernier appel. Le reste se découvre dans l'app.
 *
 * Trois règles tenues d'un bout à l'autre :
 *
 * 1. On montre l'app telle qu'elle est. L'île, l'aventure, les bonbons et la
 *    question sont rendus par l'app elle-même, avec des données inventées.
 *    Seule la page de cahier est dessinée : c'est le cahier, pas l'app.
 *
 * 2. Aucun chiffre inventé. Pas de « 10 000 familles », pas de témoignage
 *    fabriqué. Tout ce qui est annoncé ici existe dans l'app aujourd'hui.
 *
 * 3. Aucun prénom d'enfant. Les images ont été choisies et rognées pour
 *    qu'aucune n'en porte : une page publique n'a pas à nommer un élève.
 *
 * Le dessin suit la maquette du 12 décembre 2026. La page bascule du
 * téléphone à l'ordinateur à 900 px.
 */

const CREER = '/connexion?mode=creation';
const CONNEXION = '/connexion';

/* Le relief clay n'appartient qu'au bouton principal : s'il apparaît, c'est
   qu'il y a quelque chose à toucher. */
const BOUTON =
  'tuile items-center justify-center gap-2.5 rounded-full bg-clay font-bold text-white-warm shadow-[0_5px_0_var(--color-clay-dark)] hover:[transform:translateY(2px)] hover:shadow-[0_3px_0_var(--color-clay-dark)] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-ink';
const BOUTON_CLAIR =
  'tuile items-center rounded-full border-ink bg-white-warm font-semibold whitespace-nowrap hover:text-clay-dark focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-ink';
const LIEN = 'inline-flex min-h-[54px] items-center font-semibold underline hover:text-clay-dark';
const AUTOCOLLANT =
  'rounded-[24px] border-[3px] border-ink bg-white-warm shadow-[0_7px_0_var(--color-ink)] transition-[translate,rotate] duration-250 ease-out-quint motion-safe:hover:-translate-y-1.5 motion-safe:hover:rotate-0';
const TITRE = 'text-[clamp(2.25rem,4.2vw,3.25rem)] leading-[1.06] font-bold tracking-[-0.01em] text-balance';
const BULLE =
  'rounded-[18px] border-[2.5px] border-ink bg-white-warm px-4 py-2 text-[1.1875rem] font-bold whitespace-nowrap shadow-[0_4px_0_var(--color-ink)]';

type Icone = (props: { className?: string }) => ReactElement;

const ETAPES: { titre: string; texte: string; fond: string; icone: Icone; badge?: 'coche' | 'etoiles' }[] = [
  {
    titre: 'Vous photographiez la leçon',
    texte: 'Celle du jour, telle qu’elle est écrite dans son cahier.',
    fond: 'bg-sand',
    icone: Appareil,
  },
  {
    titre: 'L’app prépare ses questions',
    texte: 'Vous les relisez : rien n’arrive à l’enfant sans votre feu vert.',
    fond: 'bg-mint',
    icone: BulleQuestion,
    badge: 'coche',
  },
  {
    titre: 'Il joue jusqu’au sans-faute',
    texte: 'Une erreur ? Il revoit la notion, puis il rejoue.',
    fond: 'bg-lilac',
    icone: Manette,
    badge: 'etoiles',
  },
];

const AUSSI = [
  'Médailles et coffres',
  'Défis du jour',
  'Vidéos à gagner',
  'Son personnage à habiller',
  'Compositions du mois',
  'Jeux entre frères et sœurs',
];

const PARENTS: { titre: string; texte: string; fond: string; icone: Icone }[] = [
  {
    titre: 'Ses progrès, en clair',
    texte: 'Ce qu’il sait, ce qu’il confond, ce qu’il doit retravailler.',
    fond: 'bg-sky',
    icone: Barres,
  },
  {
    titre: 'L’écran, c’est vous qui décidez',
    texte: 'Pas de vidéo sans leçon, et un plafond par jour.',
    fond: 'bg-mint',
    icone: Sablier,
  },
  {
    titre: 'Un rappel le soir',
    texte: 'S’il n’a pas joué de la journée, une notification l’invite à revenir.',
    fond: 'bg-sand',
    icone: Cloche,
  },
];

export default function Landing() {
  const { heros, fin, visible } = useBarreDuBas();

  return (
    <div className="enfant min-h-screen overflow-x-clip bg-paper text-ink">
      <header className="z-20 border-b border-line bg-paper/95 min-[900px]:sticky min-[900px]:top-0">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-3 px-4 py-3 min-[900px]:gap-4 min-[900px]:px-5">
          <Logo taille={40} />
          <nav aria-label="Compte" className="flex shrink-0 items-center gap-2.5">
            <Link to={CONNEXION} className={BOUTON_CLAIR + ' inline-flex min-h-[54px] border-2 px-4 text-kid-sm min-[900px]:px-5'}>
              Se connecter
            </Link>
            <Link
              to={CREER}
              className={
                BOUTON +
                ' hidden min-h-[54px] px-[22px] text-[1.1875rem] whitespace-nowrap min-[900px]:inline-flex'
              }
            >
              Créer mon compte
            </Link>
          </nav>
        </div>
      </header>

      <main>
        {/* ───────── Le cahier devient un jeu ───────── */}
        <div className="relative overflow-hidden bg-linear-to-b from-sky to-paper to-94%">
          <Nuage className="top-10 left-[2%] w-[140px]" />
          <Nuage className="top-5 right-[3%] w-[118px] opacity-90" />
          <Nuage className="top-3.5 left-[44%] w-[84px] opacity-75" />

          {/* Au téléphone, le texte passe avant l'image : le bouton doit tenir
              dans le premier écran. Le bloc de texte s'efface (display:
              contents) pour que ses enfants se rangent un à un. */}
          <section className="relative mx-auto flex max-w-[1160px] flex-col px-5 pt-[clamp(28px,4.5vw,64px)] pb-[clamp(28px,3vw,40px)] min-[900px]:grid min-[900px]:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] min-[900px]:items-center min-[900px]:gap-[clamp(36px,5vw,64px)]">
            <div className="contents min-[900px]:block">
              <p className="order-1 inline-flex items-center self-start rounded-full border-2 border-ink bg-white-warm px-4 py-[7px] text-kid-xs font-semibold text-balance">
                École camerounaise · du CE1 au CM2
              </p>
              <h1 className="order-2 mt-5 text-[clamp(2.5rem,12.8vw,3.125rem)] leading-[0.98] font-bold tracking-[-0.02em] text-balance min-[900px]:text-[clamp(3.125rem,6.4vw,5.125rem)]">
                Son cahier devient un&nbsp;jeu.
              </h1>
              <p className="order-3 mt-[22px] max-w-[23em] text-[clamp(1.25rem,1.8vw,1.4375rem)] leading-[1.42] text-pretty">
                Vous photographiez sa leçon. L’app en fait des questions. Votre enfant révise en
                jouant, sur votre téléphone.
              </p>
              <div className="order-4 mt-7 flex flex-wrap gap-3.5">
                <Link ref={heros} to={CREER} className={BOUTON + ' inline-flex min-h-[60px] px-[30px] text-kid'}>
                  Créer mon compte
                  <Fleche />
                </Link>
                <a
                  href="#comment"
                  className={BOUTON_CLAIR + ' hidden min-h-[60px] border-[2.5px] px-[26px] text-kid min-[900px]:inline-flex'}
                >
                  Comment ça marche
                </a>
              </div>
              <ul className="order-5 mt-[22px] flex flex-wrap gap-x-6 gap-y-2.5 text-kid-sm font-medium">
                <li className="flex items-start gap-2">
                  <Coche className="mt-px" />
                  Gratuit pour l’instant
                </li>
                <li className="flex items-start gap-2">
                  <Coche className="mt-px" />
                  Un téléphone pour toute la famille
                </li>
              </ul>
            </div>
            <div className="order-6 mt-10 min-w-0 min-[900px]:mt-0">
              <Scene />
            </div>
          </section>

          <svg
            aria-hidden="true"
            viewBox="0 0 1440 110"
            preserveAspectRatio="none"
            className="relative block h-[clamp(54px,7vw,110px)] w-full"
          >
            <path d="M0 60C150 16 330 10 520 46S880 98 1080 48S1330 10 1440 38V110H0z" className="fill-mint" />
            <path d="M0 94C240 68 480 72 720 88S1200 106 1440 82V110H0z" className="fill-paper" />
          </svg>
        </div>

        {/* ───────── Comment ça marche ───────── */}
        <section
          id="comment"
          className="mx-auto max-w-[1160px] scroll-mt-24 px-5 pt-[clamp(48px,6vw,80px)]"
        >
          <h2 className={TITRE + ' text-center'}>Comment ça marche&nbsp;?</h2>
          <div className="relative mt-[clamp(40px,5vw,60px)]">
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 120"
              preserveAspectRatio="none"
              fill="none"
              className="absolute top-1.5 left-[16.7%] h-[120px] w-[66.6%] max-[899px]:hidden"
            >
              <path
                d="M0 60C170 -10 330 130 500 60S830 -10 1000 60"
                className="stroke-ink"
                strokeWidth={4}
                strokeLinecap="round"
                strokeDasharray="0.1 15"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <ol className="relative grid gap-6 min-[900px]:grid-cols-3 min-[900px]:gap-[clamp(24px,4vw,48px)]">
              {ETAPES.map((etape, i) => {
                const Dessin = etape.icone;
                return (
                  <li
                    key={etape.titre}
                    className="grid grid-cols-[92px_minmax(0,1fr)] items-center gap-x-[18px] min-[900px]:block min-[900px]:text-center"
                  >
                    <div
                      className={`relative flex size-[88px] items-center justify-center rounded-full border-[3px] border-ink shadow-[0_6px_0_var(--color-ink)] min-[900px]:mx-auto min-[900px]:size-[132px] ${etape.fond}`}
                    >
                      <Dessin className="size-[42px] min-[900px]:size-[60px]" />
                      <span
                        aria-hidden="true"
                        className="absolute -top-2 -left-2 flex size-9 items-center justify-center rounded-full border-[3px] border-ink bg-white-warm text-[1.1875rem] font-bold min-[900px]:-top-1.5 min-[900px]:-left-1.5 min-[900px]:size-[46px] min-[900px]:text-2xl"
                      >
                        {i + 1}
                      </span>
                      {etape.badge === 'coche' && (
                        <span
                          aria-hidden="true"
                          className="absolute -right-2 -bottom-2 flex size-[34px] items-center justify-center rounded-full border-[3px] border-ink bg-leaf text-white-warm min-[900px]:-right-1.5 min-[900px]:-bottom-1.5 min-[900px]:size-[46px]"
                        >
                          <Coche taille="size-[62%]" />
                        </span>
                      )}
                      {etape.badge === 'etoiles' && (
                        <>
                          <Etoile className="absolute -top-3 -right-2.5 w-7 rotate-[14deg] min-[900px]:-top-4 min-[900px]:-right-3.5 min-[900px]:w-[38px]" />
                          <Etoile className="absolute -top-[30px] right-[30px] w-[22px] -rotate-12 max-[899px]:hidden" />
                        </>
                      )}
                    </div>
                    <div>
                      <h3 className="text-[1.375rem] leading-[1.15] font-bold text-balance min-[900px]:mt-[26px] min-[900px]:text-[1.5625rem]">
                        {etape.titre}
                      </h3>
                      <p className="mt-2 text-kid-sm leading-[1.4] text-pretty min-[900px]:mx-auto min-[900px]:max-w-[17em] min-[900px]:text-[1.1875rem]">
                        {etape.texte}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ───────── Le jeu ───────── */}
        <section id="jeu" className="relative mt-[clamp(96px,11vw,150px)] bg-lilac">
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 60"
            preserveAspectRatio="none"
            className="absolute -top-[59px] left-0 block h-[60px] w-full"
          >
            <path
              d="M0 60V32C120 4 240 4 360 30S600 58 720 30S960 4 1080 30S1320 58 1440 30V60z"
              className="fill-lilac"
            />
          </svg>
          <div className="mx-auto max-w-[1160px] px-5 pt-[clamp(24px,3vw,40px)] pb-[clamp(64px,8vw,96px)]">
            <h2 className={TITRE + ' mx-auto max-w-[15em] text-center'}>
              Chaque leçon réussie fait grandir son&nbsp;île.
            </h2>
            <p className="mt-3.5 text-center text-[clamp(1.1875rem,1.6vw,1.375rem)] leading-[1.4] text-balance">
              Il revient pour jouer. Il repart en ayant&nbsp;révisé.
            </p>
            <div className="mt-[clamp(36px,4.5vw,56px)] grid gap-[22px] min-[900px]:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] min-[900px]:gap-[26px]">
              <figure
                className={
                  AUTOCOLLANT +
                  ' relative min-h-[320px] -rotate-[1.2deg] overflow-hidden bg-sky min-[900px]:row-span-2 min-[900px]:min-h-[474px]'
                }
              >
                <img
                  src="/accueil/ile.webp"
                  width={704}
                  height={690}
                  alt="Son île, vue de dessus : son personnage au milieu des arbres, au bord de l’eau"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 size-full object-cover object-[50%_10%]"
                />
                <figcaption className="absolute bottom-4 left-4 rounded-full border-2 border-ink bg-sand px-4 py-2 text-[1.1875rem] leading-[1.1] font-bold">
                  Son île
                </figcaption>
              </figure>
              <figure className={AUTOCOLLANT + ' relative rotate-[1.2deg] overflow-hidden'}>
                <img
                  src="/accueil/aventure.webp"
                  width={1200}
                  height={600}
                  alt="La grande aventure : la forêt, la savane et la montagne"
                  loading="lazy"
                  decoding="async"
                  className="block h-[184px] w-full object-cover object-[50%_18%] min-[900px]:h-[224px]"
                />
                <figcaption className="absolute bottom-3.5 left-3.5 rounded-full border-2 border-ink bg-white-warm px-[15px] py-[7px] text-kid-sm leading-[1.1] font-bold whitespace-nowrap">
                  La grande aventure
                </figcaption>
              </figure>
              <figure className={AUTOCOLLANT + ' relative -rotate-1 overflow-hidden'}>
                <img
                  src="/accueil/bonbons.webp"
                  width={732}
                  height={429}
                  alt="Le plateau de bonbons : chaque bonne réponse donne un coup à jouer"
                  loading="lazy"
                  decoding="async"
                  className="block h-[184px] w-full object-cover min-[900px]:h-[224px]"
                />
                <figcaption className="absolute bottom-3.5 left-3.5 rounded-full border-2 border-ink bg-mint px-[15px] py-[7px] text-kid-sm leading-[1.1] font-bold whitespace-nowrap">
                  Le plateau de bonbons
                </figcaption>
              </figure>
            </div>
            {/* De simples étiquettes : sans bordure, elles ne se prennent
                pas pour des boutons. */}
            <p className="mt-[clamp(36px,4vw,48px)] text-center text-[1.1875rem] font-bold">Et aussi&nbsp;:</p>
            <ul className="mx-auto mt-3 flex max-w-[820px] flex-wrap justify-center gap-x-2.5 gap-y-2">
              {AUSSI.map((etiquette) => (
                <li key={etiquette} className="rounded-full bg-white-warm px-[15px] py-[7px] text-kid-sm font-semibold">
                  {etiquette}
                </li>
              ))}
            </ul>
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 60"
            preserveAspectRatio="none"
            className="absolute -bottom-[59px] left-0 block h-[60px] w-full"
          >
            <path
              d="M0 0V28C120 56 240 56 360 30S600 2 720 30S960 56 1080 30S1320 2 1440 30V0z"
              className="fill-lilac"
            />
          </svg>
        </section>

        {/* ───────── Côté parent ───────── */}
        <section id="parents" className="mx-auto max-w-[1160px] px-5 pt-[clamp(110px,12vw,150px)]">
          <h2 className={TITRE + ' text-center'}>Vous gardez la main.</h2>
          <ul className="mt-[clamp(36px,4.5vw,56px)] grid gap-3.5 min-[900px]:grid-cols-3 min-[900px]:gap-6">
            {PARENTS.map((carte) => {
              const Dessin = carte.icone;
              return (
                <li
                  key={carte.titre}
                  className="grid grid-cols-[56px_minmax(0,1fr)] items-start gap-x-4 gap-y-1 rounded-[24px] border-2 border-line bg-white-warm p-5 shadow-[0_5px_0_var(--color-line)] min-[900px]:block min-[900px]:p-7"
                >
                  <span
                    aria-hidden="true"
                    className={`row-span-2 flex size-14 items-center justify-center rounded-[18px] border-[2.5px] border-ink min-[900px]:size-[66px] ${carte.fond}`}
                  >
                    <Dessin className="size-[30px] min-[900px]:size-[34px]" />
                  </span>
                  <h3 className="mt-0.5 text-[1.4375rem] leading-[1.2] font-bold text-balance min-[900px]:mt-[18px]">
                    {carte.titre}
                  </h3>
                  <p className="text-[1.1875rem] leading-[1.45] text-pretty min-[900px]:mt-2">{carte.texte}</p>
                </li>
              );
            })}
          </ul>
          <p className="mt-[26px] text-center text-kid-sm font-semibold text-balance">
            <Cadenas className="mr-2 inline-block size-[22px] align-[-4px]" />
            Un code à quatre chiffres protège l’espace parent.
          </p>
        </section>

        {/* ───────── Le dernier appel ───────── */}
        <section
          ref={fin}
          className="relative mt-[clamp(72px,9vw,112px)] overflow-hidden bg-linear-to-b from-paper to-sky text-center"
        >
          <Nuage className="top-[40%] left-[6%] w-[130px]" />
          <Nuage className="top-[30%] right-[7%] w-[104px] opacity-90" />
          <div className="relative mx-auto max-w-[760px] px-5 pt-[clamp(28px,3vw,44px)] pb-[clamp(36px,4vw,52px)]">
            <div className="relative mx-auto size-[150px]">
              <div className="flex size-full -rotate-6 items-center justify-center rounded-full border-[3px] border-ink bg-white-warm shadow-[0_6px_0_var(--color-ink)]">
                <Mascotte humeur="fete" taille={136} className="h-auto w-[94%]" />
              </div>
              <p
                className={
                  BULLE +
                  ' absolute -top-5 left-[calc(100%-26px)] min-[900px]:top-0.5 min-[900px]:left-[calc(100%+4px)]'
                }
              >
                On joue&nbsp;?
                <span
                  aria-hidden="true"
                  className="absolute -bottom-[9px] left-4 size-3.5 rotate-45 border-r-[2.5px] border-b-[2.5px] border-ink bg-white-warm"
                />
              </p>
            </div>
            <h2 className={TITRE + ' mx-auto mt-[26px] max-w-[13em]'}>Essayez ce soir avec sa leçon du&nbsp;jour.</h2>
            <p className="mx-auto mt-4 max-w-[28em] text-[clamp(1.1875rem,1.6vw,1.375rem)] leading-[1.45] text-pretty">
              Créez votre compte, ajoutez un enfant, photographiez une page. La première leçon prend
              quelques minutes.
            </p>
            <Link to={CREER} className={BOUTON + ' mt-[30px] inline-flex min-h-[62px] px-[34px] text-[1.375rem]'}>
              Créer mon compte
              <Fleche />
            </Link>
            {/* Au téléphone, une colonne alignée à gauche : une coche reste
                contre sa ligne même quand le texte passe à la ligne. */}
            <ul className="mx-auto mt-[26px] flex w-fit max-w-full flex-col items-start gap-2.5 text-left text-kid-sm font-medium min-[900px]:w-auto min-[900px]:flex-row min-[900px]:flex-wrap min-[900px]:justify-center min-[900px]:gap-x-6">
              {['Gratuit, sans limite de leçons ni d’enfants', 'Rien à télécharger', 'Cours en français ou en anglais'].map(
                (ligne) => (
                  <li key={ligne} className="flex items-start gap-2 min-[900px]:items-center">
                    <Coche className="mt-px min-[900px]:mt-0" />
                    {ligne}
                  </li>
                ),
              )}
            </ul>
            <p className="mx-auto mt-4 max-w-[30em] text-kid-xs leading-[1.45]">
              Si un tarif apparaît un jour, il sera écrit sur cette page.
            </p>
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 90"
            preserveAspectRatio="none"
            className="relative block h-[clamp(44px,6vw,90px)] w-full"
          >
            <path d="M0 40C170 6 380 12 560 46S900 92 1100 44S1340 10 1440 30V90H0z" className="fill-mint" />
          </svg>
        </section>
      </main>

      <footer className="-mt-px bg-mint px-5 pt-1.5 pb-[30px] text-center text-kid-sm">
        <p>
          <strong className="font-bold">
            Klass<span className="text-clay-dark">Amy</span>
          </strong>{' '}
          · Fait à Yaoundé, pour l’école camerounaise
        </p>
        <p className="mt-2 flex flex-wrap items-center justify-center gap-x-5">
          <span>
            Déjà un compte&nbsp;?{' '}
            <Link to={CONNEXION} className={LIEN}>
              Se connecter
            </Link>
          </span>
          <Link to="/confidentialite" className={LIEN}>
            Confidentialité
          </Link>
        </p>
      </footer>

      {/* Au téléphone, une fois le premier bouton passé, « Créer mon compte »
          reste sous le pouce. Il s'efface au dernier appel, qui porte le sien. */}
      <div
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 px-5 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] transition-[translate,opacity,visibility] duration-200 ease-out-quint motion-reduce:transition-none min-[900px]:hidden ${
          visible ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-full opacity-0'
        }`}
      >
        <Link to={CREER} className={BOUTON + ' flex min-h-[60px] w-full text-kid'}>
          Créer mon compte
          <Fleche />
        </Link>
      </div>
    </div>
  );
}

/**
 * Le bouton du bas ne se montre que quand aucun autre « Créer mon compte »
 * n'est à l'écran : ni celui du haut, ni celui du dernier appel.
 */
function useBarreDuBas() {
  const heros = useRef<HTMLAnchorElement>(null);
  const fin = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const cibles = [heros.current, fin.current].filter((c): c is HTMLAnchorElement | HTMLElement => c !== null);
    if (cibles.length < 2 || typeof IntersectionObserver === 'undefined') return;
    const aLEcran = new Map<Element, boolean>();
    const observateur = new IntersectionObserver((entrees) => {
      for (const entree of entrees) aLEcran.set(entree.target, entree.isIntersecting);
      setVisible(cibles.every((c) => aLEcran.get(c) === false));
    });
    cibles.forEach((c) => observateur.observe(c));
    return () => observateur.disconnect();
  }, []);

  return { heros, fin, visible };
}

/** Le cahier, la question qu'on en tire, et Niba qui invite à jouer. */
function Scene() {
  return (
    <div className="relative mx-auto aspect-[1/0.86] w-full max-w-[380px] min-[900px]:aspect-[1/0.8] min-[900px]:max-w-[580px]">
      <figure className={AUTOCOLLANT + ' absolute top-[16%] left-0 z-[1] w-[44%] -rotate-6 px-2.5 pt-2.5'}>
        <img
          src="/accueil/cahier.webp"
          width={600}
          height={600}
          alt="Une page de cahier : la leçon « L’hydrographie », écrite en classe"
          decoding="async"
          className="block h-auto w-full rounded-xl"
        />
        <figcaption className="flex items-center gap-1.5 px-1 pt-2.5 pb-3 text-kid-xs leading-tight font-bold min-[900px]:gap-2 min-[900px]:text-[1.1875rem]">
          <Appareil className="size-[18px] shrink-0 min-[900px]:size-[22px]" />
          Son cahier
        </figcaption>
      </figure>
      <svg
        aria-hidden="true"
        viewBox="0 0 120 80"
        fill="none"
        strokeWidth={3.6}
        strokeLinecap="round"
        className="absolute top-[-2%] left-[28%] z-[3] w-[24%] overflow-visible stroke-ink max-[899px]:hidden"
      >
        <path d="M6 64C24 12 76 2 110 30" strokeDasharray="0.1 10" />
        <path d="M104 15L110 30L95 29" strokeLinejoin="round" />
      </svg>
      <figure className={AUTOCOLLANT + ' absolute top-0 right-[5%] z-[2] w-[48%] rotate-3 px-2.5 pt-2.5'}>
        <img
          src="/accueil/question.webp"
          width={560}
          height={568}
          alt="La question que l’app en a tirée : quel est le plus long fleuve du Cameroun ? Le Wouri, la Sanaga ou le Mbam"
          decoding="async"
          className="block h-auto w-full rounded-xl"
        />
        <figcaption className="flex items-center gap-1.5 px-1 pt-2.5 pb-3 text-kid-xs leading-tight font-bold min-[900px]:gap-2 min-[900px]:text-[1.1875rem]">
          <Manette className="size-[18px] shrink-0 min-[900px]:size-[22px]" />
          Son jeu
        </figcaption>
      </figure>
      <p className={BULLE + ' absolute top-[80%] right-[29%] z-[5] max-[899px]:hidden'}>
        À toi de jouer&nbsp;!
        <span
          aria-hidden="true"
          className="absolute top-1/2 -right-[9px] -mt-2 size-3.5 rotate-45 border-t-[2.5px] border-r-[2.5px] border-ink bg-white-warm"
        />
      </p>
      <div className="absolute top-[61%] -right-[2%] z-[4] flex aspect-square w-[27%] rotate-8 items-center justify-center rounded-full border-[3px] border-ink bg-white-warm shadow-[0_6px_0_var(--color-ink)]">
        <Mascotte taille={120} className="h-auto w-[94%]" />
      </div>
    </div>
  );
}

/* ───────── Les dessins ───────── */

function Trait({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

function Coche({ taille = 'size-[22px]', className = '' }: { taille?: string; className?: string }) {
  return (
    <Trait className={`shrink-0 ${taille} ${className}`}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </Trait>
  );
}

function Fleche() {
  return (
    <Trait className="size-[22px] shrink-0">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Trait>
  );
}

function Appareil({ className = '' }: { className?: string }) {
  return (
    <Trait className={className}>
      <path d="M4 8.5h3l1.5-2.5h7L17 8.5h3v10H4z" />
      <circle cx="12" cy="13" r="3.2" />
    </Trait>
  );
}

function BulleQuestion({ className = '' }: { className?: string }) {
  return (
    <Trait className={className}>
      <path d="M6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 3.5V17A2.5 2.5 0 0 1 4 14.5v-8A2.5 2.5 0 0 1 6.5 4z" />
      <path d="M10 8.7a2.1 2.1 0 1 1 2.8 2c-.5.2-.8.6-.8 1.1v.4" />
      <path d="M12 14.6h.01" />
    </Trait>
  );
}

function Manette({ className = '' }: { className?: string }) {
  return (
    <Trait className={className}>
      <path d="M7.5 8h9a4.5 4.5 0 0 1 4.5 4.5v.5a3.5 3.5 0 0 1-6.2 2.2L14 14h-4l-.8 1.2A3.5 3.5 0 0 1 3 13v-.5A4.5 4.5 0 0 1 7.5 8z" />
      <path d="M7.5 10.2v3.6M5.7 12h3.6" />
      <path d="M15.6 11.2h.01M17.6 13.2h.01" />
    </Trait>
  );
}

function Barres({ className = '' }: { className?: string }) {
  return (
    <Trait className={className}>
      <path d="M4 20h16" />
      <path d="M7 20v-7M12 20V6M17 20v-10" />
    </Trait>
  );
}

function Sablier({ className = '' }: { className?: string }) {
  return (
    <Trait className={className}>
      <path d="M7 3h10M7 21h10" />
      <path d="M8 3v3a4 4 0 0 0 1.6 3.2L12 11l2.4-1.8A4 4 0 0 0 16 6V3M8 21v-3a4 4 0 0 1 1.6-3.2L12 13l2.4 1.8A4 4 0 0 1 16 18v3" />
    </Trait>
  );
}

function Cloche({ className = '' }: { className?: string }) {
  return (
    <Trait className={className}>
      <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z" />
      <path d="M10 20.5a2 2 0 0 0 4 0" />
    </Trait>
  );
}

function Cadenas({ className = '' }: { className?: string }) {
  return (
    <Trait className={className}>
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
    </Trait>
  );
}

/* L'or ne signale jamais une action, seulement un gain : ici, le sans-faute. */
function Etoile({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M12 2.8l2.7 5.5 6 .9-4.3 4.2 1 6-5.4-2.9-5.4 2.9 1-6L3.3 9.2l6-.9z"
        className="fill-gold stroke-ink"
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Les nuages ne décorent que l'ordinateur : au téléphone, ils passaient sous
   le texte. */
function Nuage({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 140 56"
      className={'pointer-events-none absolute fill-white-warm max-[899px]:hidden ' + className}
    >
      <circle cx="38" cy="34" r="18" />
      <circle cx="66" cy="24" r="24" />
      <circle cx="96" cy="33" r="18" />
      <rect x="38" y="30" width="60" height="22" rx="11" />
    </svg>
  );
}
