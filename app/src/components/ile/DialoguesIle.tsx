import {
  NOMS_DE_RANG,
  POUVOIRS,
  cheminDeValidation,
  estRecent,
  leconsPourLeRang,
  manquePourRangSuivant,
  nomAuRang,
  type LeconAGuider,
  type Pouvoir,
  type Rangs,
} from '../../lib/ile';
import { deMois } from '../../lib/mois';
import type { Apparence } from '../avatar/apparence';
import PersonnageIle, { type Equipement } from './PersonnageIle';

/**
 * Ce qui parle à l'enfant sur l'île : le guide de la première visite, le
 * dialogue du pouvoir qui manque, la fête d'une zone qui s'ouvre, et la
 * fiche de son personnage.
 *
 * Tout tient dans une carte posée en bas de l'île — à droite quand l'écran
 * est couché, pour laisser voir ce dont on parle —, comme les bulles d'un
 * jeu vidéo : une phrase courte, un ou deux gros boutons. L'enfant ne lit
 * jamais un paragraphe pour savoir quoi faire.
 */

export const GUIDE = 'Papa Ndolo';

/** Les étapes du guide. `cible` dit ce que la flèche montre pendant l'étape. */
export const ETAPES_DU_GUIDE: Array<{ texte: string; cible: 'rien' | 'sable' | 'riviere' | 'ticket' | 'personnage' }> = [
  { texte: `Bienvenue sur ton île ! Je suis ${GUIDE}. Touche le sable pour marcher.`, cible: 'sable' },
  { texte: 'Tu vois la rivière ? Pour passer, il te faut un pouvoir. Tes leçons te le donnent.', cible: 'riviere' },
  { texte: 'Ton île est à toi toute la journée ! Le compteur 📺 dit ton temps de vidéo : 15 minutes de leçon = 10 minutes de vidéo.', cible: 'ticket' },
  { texte: 'Touche ton personnage pour voir tes pouvoirs et tes objets. Bonne aventure !', cible: 'personnage' },
];

function Carte({ children }: { children: React.ReactNode }) {
  return (
    <div className="ile-monte absolute inset-x-3 bottom-3 z-40 mx-auto max-h-[calc(100%-1.5rem)] max-w-lg overflow-y-auto rounded-[var(--radius-card)] bg-white-warm p-4 text-ink shadow-[var(--shadow-card)] landscape:left-auto landscape:mx-0 landscape:w-[min(25rem,52%)]">
      {children}
    </div>
  );
}

/** Les boutons restent en vue quand la carte défile : couché, un téléphone les cachait sous le pli. */
const Actions = ({ children }: { children: React.ReactNode }) => <div className="sticky -bottom-4 -mx-4 -mb-4 flex gap-2 bg-white-warm px-4 pb-4 pt-3">{children}</div>;

const Bouton = ({ principal, ...p }: React.ButtonHTMLAttributes<HTMLButtonElement> & { principal?: boolean }) => (
  <button
    type="button"
    {...p}
    className={
      'min-h-[54px] flex-1 rounded-full px-4 text-kid-sm font-black ' +
      (principal ? 'bg-clay text-white-warm shadow-[0_4px_0_var(--color-clay-dark)]' : 'border-2 border-line bg-white-warm text-ink')
    }
  />
);

/** Le guide, un vieux pêcheur de l'île. */
function PortraitGuide() {
  return (
    <svg viewBox="-20 -46 40 50" className="size-14 shrink-0" aria-hidden>
      <circle cx={0} cy={-20} r={20} fill="var(--color-sky)" />
      <rect x={-10} y={-12} width={20} height={16} rx={6} fill="#2f6db5" />
      <circle cx={0} cy={-22} r={10} fill="#6b3e1e" />
      <path d="M-7,-16 q7,7 14,0 q-2,4 -7,4 q-5,0 -7,-4z" fill="#e8e8ec" />
      <circle cx={-3.5} cy={-24} r={1.4} fill="#14100d" />
      <circle cx={3.5} cy={-24} r={1.4} fill="#14100d" />
      <ellipse cx={0} cy={-32} rx={14} ry={3} fill="#d9b48a" />
      <path d="M-8,-32 q0,-8 8,-8 q8,0 8,8z" fill="#d9b48a" />
    </svg>
  );
}

export function Guide({ etape, onSuivant, onPasser }: { etape: number; onSuivant: () => void; onPasser: () => void }) {
  const e = ETAPES_DU_GUIDE[etape];
  const derniere = etape === ETAPES_DU_GUIDE.length - 1;
  return (
    <Carte>
      <div className="flex items-start gap-3">
        <PortraitGuide />
        <div>
          <p className="text-kid-xs font-black text-ink-2">{GUIDE} · {etape + 1}/{ETAPES_DU_GUIDE.length}</p>
          <p className="text-kid-sm font-bold leading-snug">{e.texte}</p>
        </div>
      </div>
      <Actions>
        {derniere ? null : <Bouton onClick={onPasser}>Passer</Bouton>}
        {e.cible === 'sable' ? null : <Bouton principal onClick={onSuivant}>{derniere ? 'C’est parti !' : 'Suivant'}</Bouton>}
      </Actions>
    </Carte>
  );
}

/** « 27 novembre » : le jour du cours, comme sur le cahier. */
export function jourDuCours(date: string | null): string | null {
  if (!date) return null;
  const d = new Date(date + 'T00:00:00Z');
  return Number.isNaN(d.getTime()) ? null : d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', timeZone: 'UTC' });
}

/**
 * La leçon à finir, nommée, avec ce qu'il y reste à faire étape par étape.
 * Un cours récent porte son étiquette : c'est lui qui passe d'abord.
 */
export function LeconAFinir({ lecon }: { lecon: LeconAGuider }) {
  const jour = jourDuCours(lecon.date);
  return (
    <div className="mt-2 rounded-[var(--radius-tile)] bg-sand p-3">
      {estRecent(lecon) ? (
        <p className="inline-block rounded-full bg-white-warm px-3 py-0.5 text-kid-xs font-black text-clay-dark">Cours {deMois(lecon.date)} : à finir d’abord</p>
      ) : null}
      <p className="mt-1 text-kid-sm font-black leading-snug">« {lecon.title} »</p>
      <p className="text-kid-xs font-bold text-ink-2">
        {lecon.matiere}
        {jour ? ` · cours du ${jour}` : ''}
      </p>
      <ol className="mt-1.5 grid gap-0.5">
        {cheminDeValidation(lecon).map((e, i) => (
          <li key={i} className="flex gap-1.5 text-kid-xs font-bold leading-snug">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ink text-kid-xs font-black text-white-warm">{i + 1}</span>
            <span>{e}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function DialoguePouvoir({
  pouvoir,
  validees,
  rang = 1,
  disponible = true,
  lecons,
  par,
  onAller,
  onOuvrir,
  onFermer,
}: {
  pouvoir: Pouvoir;
  validees: number;
  /** Le rang qu'il faut : 1 Apprenti, 2 Fort, 3 Maître. */
  rang?: number;
  /** Faux quand aucune leçon de cette matière n'attend : le bouton mènerait nulle part. */
  disponible?: boolean;
  /** Les leçons à finir pour ce pouvoir, dans l'ordre où les faire. */
  lecons?: LeconAGuider[];
  /** La zone fermée qui barre la route, quand l'enfant visait plus loin. */
  par?: string;
  onAller: () => void;
  /** Ouvre directement la leçon nommée. */
  onOuvrir?: (id: string) => void;
  onFermer: () => void;
}) {
  const p = POUVOIRS.find((x) => x.cle === pouvoir)!;
  const manque = leconsPourLeRang(validees, rang);
  const matiere = p.matieres.split(',')[0];
  const nom = nomAuRang(pouvoir, rang);
  const premiere = lecons?.[0];
  const ensuite = (lecons ?? []).slice(1, Math.max(1, manque));
  const precise = Boolean(premiere && onOuvrir);
  return (
    <Carte>
      <div className="flex items-start gap-3">
        <PortraitGuide />
        <div className="min-w-0">
          <p className="text-kid-xs font-black" style={{ color: p.encre }}>{'☆'.repeat(Math.max(1, rang))} {nom}</p>
          <p className="text-kid-sm font-bold leading-snug">
            {par ? `Pour aller là, il faut d’abord ouvrir ${par.toLowerCase()}. ` : ''}
            Il te faut le pouvoir {nom}{' '}!{' '}
            {disponible || precise
              ? `Valide ${manque > 1 ? manque + ' leçons' : 'une leçon'} de ${p.matieres.toLowerCase().replace(/, ([^,]*)$/, ' ou $1')}.`
              : `Tu n’as pas encore de leçon de ${matiere.toLowerCase()} à valider : demande à tes parents d’en ajouter une.`}
          </p>
          {precise ? <p className="mt-0.5 text-kid-xs font-bold text-ink-2">Valider, c’est réussir la manche sans aucune faute.</p> : null}
        </div>
      </div>
      {precise ? <LeconAFinir lecon={premiere!} /> : null}
      {precise && ensuite.length ? (
        <p className="mt-1.5 text-kid-xs font-bold leading-snug text-ink-2">
          Ensuite : {ensuite.map((l) => `« ${l.title} »`).join(', ')}.
        </p>
      ) : null}
      <Actions>
        {precise ? (
          <>
            <Bouton onClick={onFermer}>Plus tard</Bouton>
            <Bouton principal onClick={() => onOuvrir!(premiere!.id)}>Ouvrir ma leçon</Bouton>
          </>
        ) : disponible ? (
          <>
            <Bouton onClick={onFermer}>Plus tard</Bouton>
            <Bouton principal onClick={onAller}>Mes leçons de {matiere}</Bouton>
          </>
        ) : (
          <Bouton principal onClick={onFermer}>D’accord</Bouton>
        )}
      </Actions>
    </Carte>
  );
}

export function Fete({
  pouvoir,
  rang = 1,
  zone,
  sortDeLaMer = false,
  onVoir,
}: {
  pouvoir: Pouvoir;
  rang?: number;
  zone: string;
  sortDeLaMer?: boolean;
  onVoir: () => void;
}) {
  const p = POUVOIRS.find((x) => x.cle === pouvoir)!;
  return (
    <Carte>
      <p className="text-center text-kid-xs font-black" style={{ color: p.encre }}>{rang > 1 ? '★ Ton pouvoir grandit ★' : '★ Nouveau pouvoir ★'}</p>
      <p className="text-center text-kid font-black">{nomAuRang(pouvoir, rang)}{' '}!</p>
      <p className="text-center text-kid-sm font-bold text-ink-2">
        {sortDeLaMer ? `Ton île grandit : ${zone.toLowerCase()} sort de la mer !` : `Ta leçon l’a gagné : ${zone.toLowerCase()} s’ouvre.`}
      </p>
      <Actions>
        <Bouton principal onClick={onVoir}>Allons voir !</Bouton>
      </Actions>
    </Carte>
  );
}

export function FichePersonnage({
  apparence,
  equipement,
  energie,
  rangs,
  validees,
  niveau,
  onFermer,
  onPage,
}: {
  apparence: Apparence;
  equipement: Equipement;
  energie: number;
  rangs: Rangs;
  validees: Record<Pouvoir, number>;
  niveau?: string;
  onFermer: () => void;
  onPage?: () => void;
}) {
  const objets = Object.values(equipement).filter(Boolean);
  const couleur = energie >= 60 ? '#22c55e' : energie >= 40 ? '#f59e0b' : '#ef4444';
  return (
    <div className="absolute inset-0 z-40 bg-ink/35 md:grid md:place-items-center md:p-6" role="dialog" aria-modal="true" aria-label="Mon personnage">
    <div className="ile-monte flex h-full w-full flex-col overflow-y-auto bg-white-warm p-4 text-ink md:h-auto md:max-h-full md:max-w-lg md:rounded-[var(--radius-card)] md:shadow-[var(--shadow-card)]">
      <div className="flex items-center gap-3">
        <svg viewBox="-28 -62 56 68" className="h-28 w-24 shrink-0 rounded-[var(--radius-tile)] bg-sky" aria-hidden>
          <PersonnageIle apparence={apparence} equipement={equipement} energie={energie} />
        </svg>
        <div className="min-w-0 flex-1">
          <p className="text-kid font-black">Mon personnage</p>
          {niveau ? <p className="text-kid-xs font-bold text-ink-2">{niveau}</p> : null}
          <p className="mt-1 text-kid-xs font-black">Énergie {energie} %</p>
          <div className="mt-1 h-3 overflow-hidden rounded-full bg-line">
            <div className="h-full rounded-full" style={{ width: `${energie}%`, background: couleur }} />
          </div>
          {energie <= 60 ? <p className="mt-1 text-kid-xs font-bold leading-tight text-ink-2">Il bâille : une leçon le recharge.</p> : null}
        </div>
      </div>

      <p className="mt-3 text-kid-sm font-black">Mes pouvoirs</p>
      <div className="mt-1 grid gap-1.5">
        {POUVOIRS.map((p) => {
          const r = rangs[p.cle];
          const manque = manquePourRangSuivant(validees[p.cle]);
          return (
            <div key={p.cle} className="flex items-center justify-between gap-2 rounded-[var(--radius-tile)] border-2 px-3 py-1.5" style={{ borderColor: r ? p.couleur : 'var(--color-line)' }}>
              <div className="min-w-0">
                <p className="text-kid-xs font-black" style={{ color: r ? p.encre : undefined }}>{r ? '★'.repeat(r) : '☆'} {p.nom}</p>
                <p className="text-kid-xs font-bold leading-tight text-ink-2">{r ? 'Pour ' + p.fait : 'Avec : ' + p.matieres}</p>
              </div>
              <p className="shrink-0 text-right text-kid-xs font-bold leading-tight text-ink-2">
                {NOMS_DE_RANG[r]}
                {manque ? <span className="block">encore {manque}</span> : null}
              </p>
            </div>
          );
        })}
      </div>

      <p className="mt-3 text-kid-sm font-black">Ce que je porte</p>
      <p className="text-kid-xs font-bold text-ink-2">{objets.length ? objets.map((o) => o!.nom).join(' · ') : 'Rien encore : tes leçons te donnent des objets.'}</p>

      <div className="mt-auto flex gap-2 pt-3">
        <Bouton onClick={onFermer}>Retour à l’île</Bouton>
        {onPage ? <Bouton principal onClick={onPage}>Ma page personnage</Bouton> : null}
      </div>
    </div>
    </div>
  );
}
