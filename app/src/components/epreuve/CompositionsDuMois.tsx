import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  bulletinDuMois,
  cleDeMoisDe,
  ecrireSurVingt,
  libelleDuMois,
  parMois,
  type Bulletin,
  type CompositionRow,
} from '../../lib/composition';
import { appreciation, mention } from '../../lib/epreuve';
import { medailleDe } from '../../lib/recompenses';
import Medaille from './Medaille';

/**
 * Les compositions de l’enfant, rangées par mois comme à l’école.
 *
 * Le mois en cours — et tout mois qui a encore une épreuve à faire — se montre
 * en grand : ses épreuves une par une, celles à faire en tête, et l’avancée
 * « 2 sur 4 ». Quand tout est fait, la carte devient le bulletin du mois : une
 * note sur 20 par matière et la moyenne.
 *
 * Les mois terminés se rangent dessous, en une ligne chacun : la moyenne et la
 * mention, et le détail d’un toucher. Une note qu’on ne revoit jamais
 * n’apprend rien.
 */

function Ligne({ childId, l, c }: { childId: string; l: Bulletin['lignes'][number]; c: CompositionRow }) {
  if (l.etat !== 'finie') {
    return (
      <Link
        to={`/enfant/${childId}/composition/${c.id}`}
        className="tuile flex items-center justify-between gap-3 rounded-[var(--radius-tile)] border-2 border-ink bg-white-warm px-3 py-2"
      >
        <span className="min-w-0">
          <span className="block truncate text-kid-sm font-extrabold">{l.matiere}</span>
          <span className="block text-kid-xs font-bold text-clay-dark">
            {l.etat === 'en_cours' ? 'Commencée : continue !' : `À faire · sur ${l.total} points`}
          </span>
        </span>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-white-warm shadow-[0_3px_0_var(--color-ink-2)]">
          ▶
        </span>
      </Link>
    );
  }
  const metal = medailleDe(l.justes ?? 0, l.total);
  return (
    <div className="flex items-center justify-between gap-3 rounded-[var(--radius-tile)] border border-line bg-white-warm/80 px-3 py-2">
      <span className="min-w-0 truncate text-kid-sm font-bold">{l.matiere}</span>
      <span className="flex shrink-0 items-center gap-2 text-right text-kid-sm font-black tabular-nums">
        {ecrireSurVingt(l.sur20 ?? 0)} / 20
        <span className="text-kid-xs text-clay-dark">{mention(l.justes ?? 0, l.total)}</span>
        {metal ? <Medaille metal={metal} taille={24} /> : null}
      </span>
    </div>
  );
}

function CarteDuMois({ childId, b, epreuves }: { childId: string; b: Bulletin; epreuves: CompositionRow[] }) {
  const parId = new Map(epreuves.map((c) => [c.id, c]));
  // Celles à faire d’abord : c’est ce que l’enfant doit voir en premier.
  const lignes = [...b.lignes].sort((x, y) => (x.etat === 'finie' ? 1 : 0) - (y.etat === 'finie' ? 1 : 0));
  const part = b.nombre ? b.faites / b.nombre : 0;
  return (
    <section
      className={
        'monte rounded-[var(--radius-card)] border-2 px-4 py-4 ' +
        (b.complet ? 'border-gold bg-white-warm' : 'border-ink bg-gold/25')
      }
    >
      <p className="text-kid-xs font-black tracking-wide text-clay-dark">
        {b.complet ? 'MON BULLETIN' : 'COMPOSITIONS'}
      </p>
      <h2 className="mt-0.5 text-kid-lg font-extrabold first-letter:uppercase">{libelleDuMois(b.mois)}</h2>

      {b.complet && b.moyenne !== null ? (
        <div className="mt-2 flex items-center gap-3">
          <span className="text-kid-xl font-black tabular-nums">{ecrireSurVingt(b.moyenne)} / 20</span>
          <span className="rounded-full bg-ink px-3 py-1 text-kid-sm font-black text-white-warm">
            {mention(b.moyenne, 20)}
          </span>
          <span className="text-kid-xs font-bold text-ink-2">{appreciation(mention(b.moyenne, 20))}</span>
        </div>
      ) : (
        <>
          <p className="mt-1 text-kid-sm font-bold text-ink-2">
            {b.faites} épreuve{b.faites > 1 ? 's' : ''} faite{b.faites > 1 ? 's' : ''} sur {b.nombre}
            {b.moyenne !== null ? ` · moyenne pour l’instant ${ecrireSurVingt(b.moyenne)} / 20` : ''}
          </p>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white-warm">
            <div className="h-full rounded-full bg-ink" style={{ width: `${Math.round(part * 100)}%` }} />
          </div>
        </>
      )}

      <div className="mt-3 grid gap-1.5">
        {lignes.map((l) => (
          <Ligne key={l.id} childId={childId} l={l} c={parId.get(l.id)!} />
        ))}
      </div>
    </section>
  );
}

export default function CompositionsDuMois({
  childId,
  compositions,
}: {
  childId: string;
  compositions: CompositionRow[];
}) {
  const [ouvert, setOuvert] = useState<string | null>(null);
  if (compositions.length === 0) return null;

  const maintenant = cleDeMoisDe(new Date());
  const mois = parMois(compositions).map((g) => ({ ...g, b: bulletinDuMois(g.mois, g.epreuves) }));
  // En grand : le mois en cours, et tout mois où il reste une épreuve à faire.
  const actifs = mois.filter((g) => g.mois === maintenant || !g.b.complet);
  const passes = mois.filter((g) => !actifs.includes(g));

  return (
    <>
      {actifs.map((g) => (
        <CarteDuMois key={g.mois} childId={childId} b={g.b} epreuves={g.epreuves} />
      ))}

      {passes.length > 0 ? (
        <section className="rounded-[var(--radius-card)] border border-line bg-white-warm/80 px-4 py-3">
          <h2 className="text-kid-sm font-extrabold">Mes bulletins</h2>
          <div className="mt-2 grid gap-1.5">
            {passes.map((g) => (
              <div key={g.mois}>
                <button
                  type="button"
                  onClick={() => setOuvert(ouvert === g.mois ? null : g.mois)}
                  className="flex w-full items-center justify-between gap-3 text-left"
                >
                  <span className="text-kid-sm font-bold first-letter:uppercase">{libelleDuMois(g.mois)}</span>
                  <span className="text-kid-sm font-black tabular-nums">
                    {g.b.moyenne !== null ? `${ecrireSurVingt(g.b.moyenne)} / 20 · ${mention(g.b.moyenne, 20)}` : '—'}
                  </span>
                </button>
                {ouvert === g.mois ? (
                  <div className="mt-1.5 grid gap-1">
                    {g.b.lignes.map((l) => (
                      <p key={l.id} className="flex justify-between gap-3 text-kid-xs text-ink-2">
                        <span className="truncate">{l.matiere}</span>
                        <span className="shrink-0 font-bold tabular-nums">
                          {l.sur20 !== null ? `${ecrireSurVingt(l.sur20)} / 20` : 'pas faite'}
                        </span>
                      </p>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
