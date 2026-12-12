import { useMemo, useState, type ReactNode } from 'react';
import Chargement from '../../components/Chargement';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { chargerTableauDeBord } from '../../lib/dashboard';
import { ErrorNote } from '../../components/ui';
import { usePersonnage } from '../../components/avatar/personnage';
import PersonnageIle from '../../components/ile/PersonnageIle';
import { LeconAFinir, jourDuCours } from '../../components/ile/DialoguesIle';
import { Arbre, Bateau, Habitant, Icone, Lanterne, TresorPose } from '../../components/ile/Dessins';
import Tiroir, { BoutonPrincipal } from '../../components/ile/Tiroir';
import { defiDesFreres, ilotsDeLArchipel, lanternesDesTerres, paroleDHabitant, texteDuDefi, type Ilot } from '../../lib/archipel';
import { TERRES_DE_NOVEMBRE, ZONES, lanternesPour, type LeconAGuider, type Pouvoir, type Zone } from '../../lib/ile';
import { deMois } from '../../lib/mois';
import { jouerSon } from '../../lib/sons';

/**
 * L'archipel : mois par mois, un îlot par matière, une lanterne par cours.
 *
 * Il ne coûte pas de ticket : il ne se joue pas, il mène aux cours. Chaque
 * habitant nomme la leçon à faire, et un bouton y mène ; la liste de toutes
 * les lanternes s'ouvre dans un tiroir. Une matière peut avoir vingt cours :
 * les aligner tous ici donnait une page sans fin, aux titres illisibles.
 */
export default function Archipel() {
  const { childId } = useParams<{ childId: string }>();
  const navigate = useNavigate();
  const bord = useQuery({ queryKey: ['tableau', childId], enabled: Boolean(childId), queryFn: () => chargerTableauDeBord(childId!) });
  const fratrie = useQuery({
    queryKey: ['fratrie', childId],
    enabled: Boolean(childId),
    queryFn: async () => {
      const { data, error } = await supabase.from('children').select('id, first_name').neq('id', childId!).order('created_at');
      if (error) throw error;
      return (data ?? []) as Array<{ id: string; first_name: string }>;
    },
  });
  const frere = fratrie.data?.[0] ?? null;
  const bordFrere = useQuery({ queryKey: ['tableau', frere?.id], enabled: Boolean(frere), queryFn: () => chargerTableauDeBord(frere!.id) });
  const [choisie, setChoisie] = useState<LeconAGuider | null>(null);
  const [liste, setListe] = useState<Ilot<LeconAGuider> | null>(null);
  const { calcul, reglages } = usePersonnage(childId);

  const lecons = bord.data?.lecons ?? [];
  const ilots = useMemo(() => ilotsDeLArchipel(lecons, new Date().toISOString()), [lecons]);
  const ilotsFrere = useMemo(() => ilotsDeLArchipel(bordFrere.data?.lecons ?? [], new Date().toISOString()), [bordFrere.data]);

  if (bord.error) return <main className="mx-auto max-w-md p-4"><ErrorNote error={bord.error} /></main>;
  if (!bord.data) return <Chargement label="Le bateau part vers l’archipel…" />;

  const allumees = ilots.reduce((t, i) => t + i.allumees, 0);
  const total = ilots.reduce((t, i) => t + i.lecons.length, 0);
  const defi = defiDesFreres(
    allumees,
    ilotsFrere.reduce((t, i) => t + i.allumees, 0),
    total + ilotsFrere.reduce((t, i) => t + i.lecons.length, 0),
  );
  const base = lanternesDesTerres(ilots);
  const terre = TERRES_DE_NOVEMBRE.find((z) => lanternesPour(z, base) > allumees) ?? null;
  const mois = [...new Set(ilots.map((i) => i.mois))];
  // Un seul bouton plein dans la page : le premier îlot où il reste à faire.
  const premier = ilots.find((i) => i.prochaine);
  const ouvrir = (id: string) => navigate(`/enfant/${childId}/lecon/${id}`);

  return (
    <main className="enfant min-h-dvh bg-[#d9f0f7] pb-16 font-kid text-ink">
      <header className="relative overflow-hidden">
        <Mer>
          {calcul ? <PersonnageIle apparence={reglages.apparence} equipement={calcul.porte} energie={calcul.energie} /> : null}
        </Mer>
        <div className="absolute inset-x-0 top-0 mx-auto flex max-w-6xl items-center gap-3 p-3 sm:px-5">
          <Link to={`/enfant/${childId}/ile`} className="grid size-[54px] shrink-0 place-items-center rounded-full bg-white-warm/95 shadow-[var(--shadow-card)]" aria-label="Retour à mon île">
            <Icone nom="retour" taille={30} />
          </Link>
          <h1 className="text-kid-lg font-bold leading-tight">L’archipel</h1>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-3 sm:px-5">
        <section className="relative -mt-8 grid gap-4 rounded-[var(--radius-card)] bg-white-warm p-5 shadow-[var(--shadow-card)] md:grid-cols-2 md:gap-8">
          <div>
            <p className="flex items-center gap-2 text-kid-lg font-bold tabular-nums">
              <Icone nom="lanterne" taille={40} />
              {allumees} lanterne{allumees > 1 ? 's' : ''} sur {total}
            </p>
            <div className="mt-2 h-4 overflow-hidden rounded-full bg-line">
              <div className="h-full rounded-full bg-gold" style={{ width: `${total ? Math.round((allumees / total) * 100) : 0}%` }} />
            </div>
            <p className="mt-2 text-kid-sm font-medium leading-snug">
              {terre
                ? `Encore ${lanternesPour(terre, base) - allumees}, et ${ZONES[terre].nom.toLowerCase()} sort de la mer sur ton île !`
                : 'Toutes les terres de ton île sont sorties de la mer !'}
            </p>
          </div>
          {frere ? (
            <div className="border-t-2 border-line pt-4 md:border-l-2 md:border-t-0 md:pl-8 md:pt-0">
              <p className="text-kid font-bold">Avec {frere.first_name}</p>
              <p className="mt-1 text-kid-sm font-medium leading-snug">
                {defi.ensemble} lanternes ensemble. {texteDuDefi(defi)}
              </p>
            </div>
          ) : null}
        </section>

        {ilots.length === 0 ? (
          <p className="mt-6 text-center text-kid font-medium">Pas encore de cours ici. Demande à ton parent d’ajouter tes leçons du mois.</p>
        ) : null}

        {mois.map((m) => {
          const siens = ilots.filter((i) => i.mois === m);
          return (
            <section key={m} className="mt-7">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <h2 className="text-kid-lg font-bold">Les îlots {deMois(m)}</h2>
                <p className="text-kid-sm font-bold tabular-nums text-ink-2">
                  {siens.reduce((t, i) => t + i.allumees, 0)} / {siens.reduce((t, i) => t + i.lecons.length, 0)} lanternes
                </p>
              </div>
              <div className="mt-3 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {siens.map((i) => (
                  <IlotVue
                    key={i.matiere}
                    ilot={i}
                    premier={i === premier}
                    onAllumer={(l) => {
                      jouerSon('etape');
                      setChoisie(l);
                    }}
                    onListe={() => setListe(i)}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {choisie ? (
        <Tiroir key={choisie.id} titre={choisie.validee ? 'Lanterne allumée !' : 'Une lanterne à allumer'} onFermer={() => setChoisie(null)} pied={choisie.validee ? null : <BoutonPrincipal onClick={() => ouvrir(choisie.id)}>Ouvrir ma leçon</BoutonPrincipal>}>
          <div className="grid justify-items-center">
            <svg viewBox="-20 -20 40 40" className="size-28 [@media(max-height:500px)]:hidden" aria-hidden="true">
              <Lanterne allumee={choisie.validee} prochaine />
            </svg>
          </div>
          {choisie.validee ? (
            <>
              <p className="text-center text-kid font-medium leading-snug">« {choisie.title} » est validée. Bravo, elle brille sur l’îlot.</p>
              <button type="button" onClick={() => setChoisie(null)} className="mt-4 min-h-[60px] w-full rounded-full border-2 border-line text-kid font-bold">
                {liste ? 'Revenir à la liste' : 'Fermer'}
              </button>
            </>
          ) : (
            <LeconAFinir lecon={choisie} />
          )}
        </Tiroir>
      ) : liste ? (
        <Tiroir key={liste.mois + liste.matiere} titre={liste.matiere} onFermer={() => setListe(null)}>
          <p className="text-kid-sm font-medium text-ink-2">
            {liste.allumees} lanterne{liste.allumees > 1 ? 's' : ''} allumée{liste.allumees > 1 ? 's' : ''} sur {liste.lecons.length}
          </p>
          <ul className="mt-2 divide-y-2 divide-line">
            {liste.lecons.map((l) => {
              const prochaine = liste.prochaine?.id === l.id;
              const jour = jourDuCours(l.date);
              return (
                <li key={l.id}>
                  <button type="button" onClick={() => setChoisie(l)} className="flex min-h-[72px] w-full items-center gap-3 py-2 text-left">
                    <svg viewBox="-19 -19 38 38" className="size-12 shrink-0" aria-hidden="true">
                      <Lanterne allumee={l.validee} prochaine={prochaine} />
                    </svg>
                    <span className="min-w-0 flex-1">
                      <span className="block text-kid-sm font-bold leading-snug">{l.title}</span>
                      <span className="block text-kid-xs font-medium text-ink-2">
                        {l.validee ? 'Allumée' : 'À allumer'}
                        {jour ? ` · ${jour}` : ''}
                      </span>
                    </span>
                    {prochaine ? <span className="shrink-0 rounded-full bg-sand px-3 py-1 text-kid-xs font-bold text-clay-dark">À faire</span> : null}
                  </button>
                </li>
              );
            })}
          </ul>
        </Tiroir>
      ) : null}
    </main>
  );
}

/** Le large : l'enfant dans son bateau, en route vers les îlots. */
function Mer({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-52 bg-[linear-gradient(#a9dcec,#e7f6ee_62%)] sm:h-60">
      <svg viewBox="0 0 1200 220" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full" aria-hidden="true">
        <g fill="#ffffff" opacity={0.85}>
          {[[360, 74, 1], [800, 52, 1.2], [1060, 88, 0.9], [120, 96, 1]].map(([x, y, t]) => (
            <g key={x} transform={`translate(${x} ${y}) scale(${t})`}>
              <rect x={-38} y={-12} width={76} height={20} rx={10} />
              <circle cx={-12} cy={-14} r={15} />
              <circle cx={12} cy={-18} r={19} />
            </g>
          ))}
        </g>
        <path d="M660,132 Q704,102 754,132Z M410,132 Q440,114 474,132Z M900,132 Q950,108 1010,132Z" fill="#9ed3b4" />
        <rect y={131} width={1200} height={100} fill="#8fd3ea" />
        <path d="M0,158 q50,-9 100,0 t100,0 t100,0 t100,0 t100,0 t100,0 t100,0 t100,0 t100,0 t100,0 t100,0 t100,0 V230 H0Z" fill="#7cc7e1" />
        <g transform="translate(600 170) scale(1.75)">
          <g transform="translate(-9 -3) scale(0.72)">{children}</g>
          <Bateau />
        </g>
        <path d="M-40,186 q50,-9 100,0 t100,0 t100,0 t100,0 t100,0 t100,0 t100,0 t100,0 t100,0 t100,0 t100,0 t100,0 t100,0 V240 H-40Z" fill="#d9f0f7" />
      </svg>
    </div>
  );
}

/** La flore de l'îlot, et qui l'habite, d'après le pouvoir de la matière. */
const FLORE: Record<Pouvoir | 'autre', { zone: Zone; n: number }> = {
  batisseur: { zone: 'marche', n: 0 },
  parole: { zone: 'temple', n: 1 },
  mainVerte: { zone: 'foret', n: 2 },
  explorateur: { zone: 'savane', n: 3 },
  autre: { zone: 'plage', n: 4 },
};

/** Le trésor est dessiné juste au-dessus : pas d'emoji dans la phrase, et les guillemets ne finissent pas seuls à la ligne. */
function enClair(parole: string, emoji: string) {
  return parole.replace(' ' + emoji, '').replace('Je suis Le ', 'Je suis le ').replace(/« /g, '«\u00a0').replace(/ ([»!:])/g, '\u00a0$1');
}

function IlotVue<L extends LeconAGuider>({ ilot, premier, onAllumer, onListe }: { ilot: Ilot<L>; premier: boolean; onAllumer: (l: L) => void; onListe: () => void }) {
  const prochaine = ilot.prochaine;
  return (
    <section className="flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-white-warm shadow-[var(--shadow-card)]">
      <Scene ilot={ilot} />
      <div className="flex flex-1 flex-col p-5 pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="min-w-0 text-kid-lg font-bold leading-tight">{ilot.matiere}</h3>
          <p className="shrink-0 text-kid font-bold tabular-nums text-ink-2">
            {ilot.allumees} / {ilot.lecons.length}
          </p>
        </div>
        <p className="mb-4 mt-1 text-kid-sm font-medium leading-snug">{enClair(paroleDHabitant(ilot), ilot.habitant.tresor.emoji)}</p>
        <div className="mt-auto grid gap-2">
          {prochaine ? (
            <button
              type="button"
              onClick={() => onAllumer(prochaine)}
              className={
                'min-h-[58px] rounded-full px-5 text-kid font-bold leading-tight ' +
                (premier ? 'bg-clay text-white-warm shadow-[0_4px_0_var(--color-clay-dark)]' : 'border-2 border-line')
              }
            >
              Allumer la prochaine
            </button>
          ) : null}
          <button type="button" onClick={onListe} className="min-h-[54px] rounded-full px-4 text-kid-sm font-bold text-ink-2 underline decoration-line decoration-2 underline-offset-4">
            {ilot.lecons.length > 1 ? `Voir les ${ilot.lecons.length} lanternes` : 'Voir la lanterne'}
          </button>
        </div>
      </div>
    </section>
  );
}

/** L'îlot : il fait soir tant que rien ne brille, et le jour se lève avec les lanternes. */
function Scene<L extends LeconAGuider>({ ilot }: { ilot: Ilot<L> }) {
  const { zone, n } = FLORE[ilot.pouvoir ?? 'autre'];
  const part = ilot.allumees / ilot.lecons.length;
  const ciel = ilot.complet ? ['#a9dcec', '#e9f7ea'] : part > 0 ? ['#b6bce4', '#fbdcc0'] : ['#8d93c6', '#d9c3df'];
  const mer = ilot.complet ? '#8fd3ea' : part > 0 ? '#8dbfe0' : '#7f9fcb';
  // Une guirlande lisible, même à vingt cours : dix lanternes par rang au plus.
  const rangs = Math.ceil(ilot.lecons.length / 10);
  const parRang = Math.ceil(ilot.lecons.length / rangs);
  return (
    <div style={{ background: `linear-gradient(${ciel[0]}, ${ciel[1]} 70%)` }}>
      <svg viewBox="0 0 360 190" className="block w-full" role="img" aria-label={`L’îlot de ${ilot.habitant.nom}, ${ilot.habitant.metier} : ${ilot.allumees} lanternes allumées sur ${ilot.lecons.length}`}>
        <rect y={140} width={360} height={50} fill={mer} />
        <ellipse cx={180} cy={158} rx={158} ry={25} fill="#ffffff" opacity={0.35} />
        <path d="M36,154 Q60,124 180,122 Q300,124 324,154 Q300,176 180,178 Q60,176 36,154Z" fill="#e6cd98" />
        <path d="M44,150 Q70,122 180,120 Q290,122 316,150 Q290,168 180,169 Q70,168 44,150Z" fill="#f7e7bd" />
        <path d="M74,144 Q100,124 180,123 Q260,124 286,144 Q260,158 180,159 Q100,158 74,144Z" fill={zone === 'savane' ? '#e3d58f' : '#a9dd9c'} />
        <g transform="translate(84 142) scale(1.5)">
          <Arbre zone={zone} n={n} />
        </g>
        <g transform="translate(118 134) scale(1.1)">
          <Arbre zone={zone} n={n + 1} />
        </g>
        <g transform="translate(186 152) scale(1.35)">
          <Habitant n={n} />
        </g>
        <g transform="translate(262 146) scale(1.15)" opacity={ilot.complet ? 1 : 0.38}>
          <TresorPose cle={ilot.habitant.tresor.cle} emoji={ilot.habitant.tresor.emoji} />
        </g>
        {Array.from({ length: rangs }, (_, r) => {
          const siennes = ilot.lecons.slice(r * parRang, (r + 1) * parRang);
          const y = 12 + r * 33;
          return (
            <g key={r}>
              <path d={`M0,${y - 8} Q180,${y + 14} 360,${y - 8}`} stroke="#6b5f7a" strokeOpacity={0.45} strokeWidth={1.6} fill="none" />
              {siennes.map((l, i) => {
                const t = (i + 0.5) / siennes.length;
                return (
                  <g key={l.id} transform={`translate(${t * 360} ${y - 8 + 44 * t * (1 - t) + 14}) scale(${rangs > 2 ? 0.72 : 0.85})`}>
                    <Lanterne allumee={l.validee} prochaine={ilot.prochaine?.id === l.id} />
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
