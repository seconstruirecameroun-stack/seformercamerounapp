import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { chargerTableauDeBord } from '../../lib/dashboard';
import { ErrorNote, Loading } from '../../components/ui';
import { LeconAFinir } from '../../components/ile/DialoguesIle';
import { defiDesFreres, ilotsDuMois, paroleDHabitant, type Ilot } from '../../lib/archipel';
import { TERRES_DE_NOVEMBRE, ZONES, lanternesPour, type LeconAGuider } from '../../lib/ile';
import { jouerSon } from '../../lib/sons';

/**
 * L'archipel de novembre : un îlot par matière, une lanterne par cours.
 *
 * Il ne coûte pas de ticket : il ne se joue pas, il mène aux cours. Chaque
 * habitant nomme la leçon à faire ; une lanterne touchée dit ce qu'il y
 * reste, en étapes précises, et ouvre la leçon.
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
  const [choisie, setChoisie] = useState<{ lecon: LeconAGuider; ilot: string } | null>(null);

  const lecons = bord.data?.lecons ?? [];
  const ilots = useMemo(() => ilotsDuMois(lecons), [lecons]);
  const ilotsFrere = useMemo(() => ilotsDuMois(bordFrere.data?.lecons ?? []), [bordFrere.data]);

  if (bord.error) return <main className="mx-auto max-w-md p-4"><ErrorNote error={bord.error} /></main>;
  if (!bord.data) return <Loading label="Le bateau part vers l’archipel…" />;

  const allumees = ilots.reduce((t, i) => t + i.allumees, 0);
  const total = ilots.reduce((t, i) => t + i.lecons.length, 0);
  const defi = defiDesFreres(allumees, ilotsFrere.reduce((t, i) => t + i.allumees, 0));
  const terre = TERRES_DE_NOVEMBRE.find((z) => lanternesPour(z, total) > allumees) ?? null;
  const ouvrir = (id: string) => navigate(`/enfant/${childId}/lecon/${id}`);

  return (
    <main className="mx-auto max-w-md p-4 pb-24 font-kid">
      <header className="flex items-center gap-2">
        <Link
          to={`/enfant/${childId}/ile`}
          className="grid min-h-[54px] min-w-[54px] place-items-center rounded-full border-2 border-line bg-white-warm text-kid font-black"
          aria-label="Retour à mon île"
        >
          ←
        </Link>
        <h1 className="text-kid-xl font-black">⛵ L’archipel de novembre</h1>
      </header>

      <section className="mt-3 rounded-[var(--radius-card)] border-2 border-ink bg-[linear-gradient(180deg,#1e3a8a,#3b82f6)] p-3 text-white-warm">
        <p className="text-kid font-black">
          🏮 {allumees} / {total} lanternes allumées
        </p>
        <p className="mt-1 text-kid-sm font-bold leading-snug">
          Chaque cours de novembre validé sans faute allume sa lanterne.
          {terre
            ? ` Encore ${lanternesPour(terre, total) - allumees}, et ${ZONES[terre].nom.toLowerCase()} sort de la mer sur ton île !`
            : ' Toutes les terres de ton île sont sorties de la mer !'}
        </p>
        {frere ? (
          <p className="mt-2 rounded-[var(--radius-tile)] bg-white-warm/15 px-2 py-1.5 text-kid-xs font-bold">
            🤝 Avec {frere.first_name} : {defi.ensemble} lanternes ensemble. Encore {defi.manque} pour la fête des deux îles !
          </p>
        ) : null}
      </section>

      {ilots.length === 0 ? (
        <p className="mt-4 text-kid font-bold">Pas encore de cours de novembre ici. Demande à ton parent d’ajouter tes leçons du mois.</p>
      ) : null}

      <div className="mt-3 grid gap-4">
        {ilots.map((i) => (
          <IlotVue key={i.matiere} ilot={i} onChoisir={(l) => { jouerSon('etape'); setChoisie({ lecon: l, ilot: i.matiere }); }} />
        ))}
      </div>

      {choisie ? (
        <div className="fixed inset-0 z-50 grid place-items-end bg-ink/60 p-3 sm:place-items-center" role="dialog" aria-label={choisie.lecon.title} onClick={() => setChoisie(null)}>
          <div className="w-full max-w-md rounded-[var(--radius-card)] bg-white-warm p-4 shadow-[var(--shadow-card)]" onClick={(e) => e.stopPropagation()}>
            {choisie.lecon.validee ? (
              <>
                <p className="text-kid-lg font-black">🏮 Lanterne allumée !</p>
                <p className="mt-1 text-kid-sm font-bold">« {choisie.lecon.title} » est validée. Bravo, elle brille sur l’îlot.</p>
                <button type="button" onClick={() => setChoisie(null)} className="mt-3 min-h-[54px] w-full rounded-full border-2 border-line text-kid-sm font-black">
                  Fermer
                </button>
              </>
            ) : (
              <>
                <p className="text-kid-lg font-black">🕯️ Lanterne éteinte</p>
                <LeconAFinir lecon={choisie.lecon} />
                <button
                  type="button"
                  onClick={() => ouvrir(choisie.lecon.id)}
                  className="mt-3 grid min-h-[54px] w-full place-items-center rounded-full bg-clay px-4 text-kid-sm font-black text-white-warm shadow-[0_4px_0_var(--color-clay-dark)]"
                >
                  Allumer cette lanterne ▶
                </button>
                <button type="button" onClick={() => setChoisie(null)} className="mt-2 min-h-[48px] w-full rounded-full border-2 border-line text-kid-sm font-black">
                  Plus tard
                </button>
              </>
            )}
          </div>
        </div>
      ) : null}
    </main>
  );
}

function IlotVue<L extends LeconAGuider>({ ilot, onChoisir }: { ilot: Ilot<L>; onChoisir: (l: L) => void }) {
  const h = ilot.habitant;
  return (
    <section className="overflow-hidden rounded-[var(--radius-card)] border-2 border-ink bg-white-warm shadow-[var(--shadow-card)]">
      <div className="relative px-3 pb-3 pt-4" style={{ background: `linear-gradient(180deg, #bfe6f7 0%, #bfe6f7 55%, ${h.couleur}33 100%)` }}>
        <div className="flex items-start gap-3">
          <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full border-2 border-ink bg-white-warm text-[38px]" aria-hidden="true">
            {h.emoji}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-kid-xs font-black tracking-wide" style={{ color: h.couleur }}>
              {ilot.matiere.toUpperCase()}
            </p>
            <p className="text-kid-sm font-black">
              {h.nom}, {h.metier}
            </p>
            <p className="mt-1 rounded-[var(--radius-tile)] border border-line bg-white-warm px-2 py-1.5 text-kid-xs font-bold leading-snug">{paroleDHabitant(ilot)}</p>
          </div>
        </div>
        <p className="mt-2 text-kid-xs font-black">
          🏮 {ilot.allumees} / {ilot.lecons.length}
          {ilot.complet ? `  ·  🎁 ${h.tresor.emoji} gagné !` : `  ·  trésor : ${h.tresor.emoji}`}
        </p>
      </div>

      <ol className="grid grid-cols-4 gap-2 p-3 sm:grid-cols-5">
        {ilot.lecons.map((l) => {
          const prochaine = ilot.prochaine?.id === l.id;
          return (
            <li key={l.id}>
              <button
                type="button"
                onClick={() => onChoisir(l)}
                title={l.title}
                className={
                  'relative grid min-h-[72px] w-full place-items-center rounded-[var(--radius-tile)] border-2 p-1 text-center ' +
                  (l.validee ? 'border-gold bg-gold/25' : prochaine ? 'border-clay bg-clay/10' : 'border-line bg-sand/40')
                }
              >
                <span className="text-[26px]" style={l.validee ? { filter: 'drop-shadow(0 0 6px #f5b335)' } : { filter: 'grayscale(1)', opacity: 0.6 }}>
                  🏮
                </span>
                <span className="line-clamp-2 text-[10px] font-bold leading-tight">{l.title}</span>
                {prochaine ? (
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-clay px-1.5 text-[10px] font-black text-white-warm">À faire</span>
                ) : null}
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
