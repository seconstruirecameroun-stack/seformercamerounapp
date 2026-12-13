import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { SousTitre, Titre } from '../../components/parent/Cadre';
import { Button, ErrorNote, Loading } from '../../components/ui';
import {
  changerCode,
  changerSurnom,
  leverSignalement,
  reglerFiche,
  repondreAmi,
  requeteAmis,
  requeteFiches,
  requeteSignalements,
  retirerAmi,
  type Fiche,
  type Lien,
  type Signalement,
} from '../../lib/amis';
import { supabase } from '../../lib/supabase';
import { deNom, surnomDe } from '../../lib/village';
import type { EnfantDuParent } from './ParentSpace';

/**
 * Les amis d'un enfant, côté parent : ouvrir, fixer les heures, accepter.
 *
 * Tout est fermé au départ, et l'accord se donne ici, derrière le code de
 * l'espace parent. Chaque interrupteur dit d'abord ce que les autres verront :
 * un accord ne vaut que si l'on sait à quoi l'on dit oui.
 */

const AUTEUR = 'seconstruirecameroun@gmail.com';
const LIEN_TEXTE = 'min-h-12 text-base font-semibold text-clay-dark underline underline-offset-4';
const CHAMP = 'min-h-12 rounded-2xl border-2 border-line bg-white-warm px-3 text-base font-semibold text-ink outline-none focus:border-clay disabled:opacity-50';
const RAISONS: Record<Signalement['raison'], string> = { embete: '« On m’embête »', peur: '« J’ai peur »', autre: '« Autre chose »' };

function Interrupteur({ titre, texte, actif, bloque, onChange }: { titre: string; texte: ReactNode; actif: boolean; bloque: boolean; onChange: (oui: boolean) => void }) {
  return (
    <label className={'flex items-start gap-4 border-t border-line py-4 ' + (bloque ? 'opacity-60' : 'cursor-pointer')}>
      <span className="min-w-0 flex-1">
        <strong className="block text-[17px] leading-snug font-semibold">{titre}</strong>
        <span className="mt-1 block text-base leading-relaxed text-ink-2">{texte}</span>
      </span>
      <input type="checkbox" role="switch" className="peer sr-only" checked={actif} disabled={bloque} onChange={(e) => onChange(e.target.checked)} />
      <span
        aria-hidden="true"
        className={
          'relative mt-0.5 h-8 w-14 shrink-0 rounded-full transition-colors peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink ' +
          (actif ? 'bg-leaf-dark' : 'bg-ink-2/40')
        }
      >
        <span className={'absolute top-1 size-6 rounded-full bg-white-warm transition-[left] ' + (actif ? 'left-7' : 'left-1')} />
      </span>
    </label>
  );
}

function Demande({ texte, conseil, onRepondre }: { texte: ReactNode; conseil: string; onRepondre: (oui: boolean) => Promise<void> }) {
  const [envoi, setEnvoi] = useState(false);
  const dire = (oui: boolean) => {
    setEnvoi(true);
    void onRepondre(oui).finally(() => setEnvoi(false));
  };
  return (
    <li className="grid gap-3 rounded-[var(--radius-card)] bg-sand p-4">
      <p className="text-[17px] leading-relaxed">{texte}</p>
      <p className="text-base leading-relaxed text-ink-2">{conseil}</p>
      <div className="flex flex-wrap gap-2.5">
        <Button disabled={envoi} onClick={() => dire(true)}>
          Accepter
        </Button>
        <Button variant="secondary" disabled={envoi} onClick={() => dire(false)}>
          Refuser
        </Button>
      </div>
    </li>
  );
}

function UnAmi({ lien, onRetirer }: { lien: Lien; onRetirer: () => Promise<void> }) {
  const [sur, setSur] = useState(false);
  const [envoi, setEnvoi] = useState(false);
  return (
    <li className="flex min-h-16 flex-wrap items-center gap-x-4 gap-y-1 border-t border-line py-2">
      <span className="min-w-0 flex-1">
        <strong className="block truncate text-[17px] font-semibold">{lien.prenom}</strong>
        <span className="block text-base text-ink-2">
          {lien.classe ?? 'Classe non précisée'}
          {lien.ouverte ? '' : ' · île fermée en ce moment'}
        </span>
      </span>
      {sur ? (
        <span className="flex gap-2">
          <Button
            variant="danger"
            disabled={envoi}
            onClick={() => {
              setEnvoi(true);
              void onRetirer().finally(() => setEnvoi(false));
            }}
          >
            Oui, retirer
          </Button>
          <Button variant="ghost" onClick={() => setSur(false)}>
            Garder
          </Button>
        </span>
      ) : (
        <button type="button" onClick={() => setSur(true)} className={LIEN_TEXTE} aria-label={`Retirer ${lien.prenom}`}>
          Retirer
        </button>
      )}
    </li>
  );
}

export default function Amis({ enfant }: { enfant: EnfantDuParent }) {
  const qc = useQueryClient();
  const fiches = useQuery(requeteFiches(enfant.id));
  const fiche = fiches.data?.find((f) => f.child_id === enfant.id);
  const liens = useQuery({ ...requeteAmis(enfant.id), enabled: Boolean(fiche), staleTime: 0 });
  const signalements = useQuery({ ...requeteSignalements, enabled: Boolean(fiche) });
  const code = useQuery({
    queryKey: ['pin-set'],
    queryFn: async () => {
      const { data, error } = await supabase.rpc('parent_pin_is_set');
      if (error) throw error;
      return data as boolean;
    },
  });
  const [occupe, setOccupe] = useState(false);
  const [erreur, setErreur] = useState<unknown>(null);
  const [avis, setAvis] = useState<string | null>(null);
  const nom = enfant.first_name;

  if (fiches.isLoading) return <Loading />;
  if (!fiche) return <div className="mx-auto max-w-2xl p-5"><ErrorNote error={fiches.error ?? new Error('Cette partie n’est pas encore ouverte.')} /></div>;

  const relire = () => qc.invalidateQueries({ queryKey: requeteAmis(enfant.id).queryKey });
  async function faire(f: () => Promise<unknown>) {
    setErreur(null);
    setAvis(null);
    setOccupe(true);
    try {
      await f();
    } catch (e) {
      setErreur(e);
    } finally {
      setOccupe(false);
    }
  }
  const regler = (r: Partial<Pick<Fiche, 'amis' | 'village' | 'heure_debut' | 'heure_fin'>>) =>
    faire(async () => {
      await reglerFiche(enfant.id, r);
      await qc.invalidateQueries({ queryKey: ['fiches'] });
    });
  const repondre = (lien: string, oui: boolean) =>
    faire(async () => {
      const r = await repondreAmi(lien, 'parent', oui);
      if (r === 'plein') setAvis('L’un des deux enfants a déjà quatre amis, le maximum. Retirez un ami pour faire de la place.');
      if (r === 'introuvable') setAvis('Cette demande n’existe plus : l’autre famille l’a peut-être retirée.');
      await relire();
    });

  const tous = liens.data ?? [];
  const demandes = tous.filter((l) => l.etat === 'mon_parent');
  const amis = tous.filter((l) => l.etat === 'ami');
  const envoyees = tous.filter((l) => l.etat === 'envoyee').length;
  const siens = (signalements.data ?? []).filter((s) => s.child_id === enfant.id);
  const ferme = !code.data;
  const heures = Array.from({ length: 25 }, (_, h) => h);

  return (
    <div className="mx-auto grid w-full max-w-5xl gap-7 px-5 pt-4 pb-12 lg:px-12">
      <div className="grid gap-2">
        <Titre>Les amis {deNom(nom)}</Titre>
        <p className="max-w-prose text-base leading-relaxed text-ink-2">
          Tout est fermé tant que vous ne l’ouvrez pas. Les enfants ne s’écrivent pas : ils se parlent avec quatre phrases toutes faites (Salut, Viens, Bravo, Merci).
        </p>
      </div>

      {erreur ? <ErrorNote error={erreur} /> : null}
      {avis ? <p role="status" className="rounded-2xl bg-gold/25 px-4 py-3 text-base font-semibold">{avis}</p> : null}
      {fiche.suspendu ? (
        <p className="rounded-2xl bg-clay/10 px-4 py-3 text-base leading-relaxed">
          <strong>Le village est fermé pour {nom}.</strong> Trois familles l’ont signalé ce mois-ci. Cela peut être un malentendu : parlez-en ensemble, puis écrivez-nous à{' '}
          <a className="font-semibold text-clay-dark underline" href={`mailto:${AUTEUR}`}>{AUTEUR}</a> pour rouvrir.
        </p>
      ) : null}

      {demandes.length > 0 ? (
        <section>
          <SousTitre>{demandes.length > 1 ? `${demandes.length} demandes attendent votre accord` : 'Une demande attend votre accord'}</SousTitre>
          <ul className="mt-3 grid gap-3 lg:grid-cols-2">
            {demandes.map((l) =>
              l.prenom ? (
                <Demande
                  key={l.lien}
                  texte={<><strong>{l.prenom}</strong>{l.classe ? ` (${l.classe})` : ''} veut devenir ami avec {nom}. Son parent est d’accord, {nom} aussi.</>}
                  conseil="Acceptez seulement si vous connaissez cette famille."
                  onRepondre={(oui) => repondre(l.lien, oui)}
                />
              ) : (
                <Demande
                  key={l.lien}
                  texte={<><strong>{nom}</strong> a tapé le code d’un ami et demande à visiter son île.</>}
                  conseil={`Demandez à ${nom} de qui il s’agit. Si vous acceptez, l’autre famille verra son prénom et sa classe, et devra accepter à son tour.`}
                  onRepondre={(oui) => repondre(l.lien, oui)}
                />
              ),
            )}
          </ul>
        </section>
      ) : null}

      <div className="grid items-start gap-7 lg:grid-cols-2 lg:gap-12">
        <section>
          <SousTitre>Ce que vous autorisez</SousTitre>
          {ferme && !code.isLoading ? (
            <p className="mt-3 rounded-2xl bg-gold/25 px-4 py-3 text-base leading-relaxed">
              Choisissez d’abord le code de votre espace : sans lui, {nom} pourrait ouvrir la porte sans vous.{' '}
              <Link to="/parent?onglet=compte&reglage=code" className="font-semibold text-clay-dark underline">Choisir un code</Link>
            </p>
          ) : null}
          <div className="mt-3 border-b border-line">
            <Interrupteur
              titre="Ouvrir son île à ses amis"
              texte={<>Quatre amis au plus, acceptés par vous et par leur parent. Ils voient son prénom, sa classe, son île, son personnage et le nombre de ses leçons validées. Jamais ses notes ni ses erreurs.</>}
              actif={fiche.amis}
              bloque={occupe || (ferme && !fiche.amis)}
              onChange={(oui) => void regler({ amis: oui })}
            />
            <Interrupteur
              titre={`Laisser ${nom} aller au grand village`}
              texte={<>Il y croise des enfants d’autres familles sous un surnom : <strong className="text-ink">{surnomDe(fiche.surnom)}</strong>. Les autres voient ce surnom, sa classe, son personnage et son nombre de bonnes réponses de la semaine. Son prénom reste caché, sauf pour ses amis.</>}
              actif={fiche.village}
              bloque={occupe || (ferme && !fiche.village)}
              onChange={(oui) => void regler({ village: oui })}
            />
          </div>
          <fieldset className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2" disabled={occupe}>
            <legend className="mb-2 text-[17px] font-semibold">Les heures permises</legend>
            <label className="flex items-center gap-2 text-base">
              De
              <select className={CHAMP} value={fiche.heure_debut} onChange={(e) => void regler({ heure_debut: Number(e.target.value) })}>
                {heures.filter((h) => h < fiche.heure_fin).map((h) => <option key={h} value={h}>{h} h</option>)}
              </select>
            </label>
            <label className="flex items-center gap-2 text-base">
              à
              <select className={CHAMP} value={fiche.heure_fin} onChange={(e) => void regler({ heure_fin: Number(e.target.value) })}>
                {heures.filter((h) => h > fiche.heure_debut).map((h) => <option key={h} value={h}>{h} h</option>)}
              </select>
            </label>
          </fieldset>
          <p className="mt-3 text-base leading-relaxed text-ink-2">
            Vous pouvez tout refermer quand vous voulez. <Link to="/confidentialite" className="font-semibold text-clay-dark underline">Ce que nous gardons</Link>
          </p>
        </section>

        <div className="grid gap-7">
          <section>
            <SousTitre>Ses amis</SousTitre>
            {liens.error ? <ErrorNote error={liens.error} /> : null}
            {amis.length > 0 ? (
              <ul className="mt-3 border-b border-line">
                {amis.map((l) => (
                  <UnAmi key={l.lien} lien={l} onRetirer={() => faire(async () => { await retirerAmi(enfant.id, l.lien); await relire(); })} />
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-base leading-relaxed text-ink-2">Aucun ami pour l’instant.</p>
            )}
            {envoyees > 0 ? (
              <p className="mt-2 text-base leading-relaxed text-ink-2">{envoyees > 1 ? `${envoyees} demandes attendent` : 'Une demande attend'} la réponse de l’autre famille.</p>
            ) : null}
          </section>

          {fiche.amis ? (
            <section>
              <SousTitre>Son code d’ami</SousTitre>
              <p className="mt-2 font-kid text-[1.75rem] leading-tight font-semibold tracking-[0.1em]">{fiche.code.slice(0, 3)} {fiche.code.slice(3)}</p>
              <p className="mt-1 text-base leading-relaxed text-ink-2">À donner de la main à la main, à un enfant que vous connaissez.</p>
              <button
                type="button"
                disabled={occupe}
                className={LIEN_TEXTE}
                onClick={() => void faire(async () => { await changerCode(enfant.id); await qc.invalidateQueries({ queryKey: ['fiches'] }); setAvis('Le code a changé. L’ancien n’ouvre plus rien ; ses amis restent ses amis.'); })}
              >
                Changer ce code
              </button>
            </section>
          ) : null}

          {fiche.village ? (
            <section>
              <SousTitre>Son surnom au village</SousTitre>
              <p className="mt-2 font-kid text-[1.375rem] leading-tight font-semibold">{surnomDe(fiche.surnom)}</p>
              <button
                type="button"
                disabled={occupe}
                className={LIEN_TEXTE}
                onClick={() => void faire(async () => { await changerSurnom(enfant.id); await qc.invalidateQueries({ queryKey: ['fiches'] }); })}
              >
                En tirer un autre
              </button>
            </section>
          ) : null}

          {siens.length > 0 ? (
            <section>
              <SousTitre>Ce que {nom} a signalé</SousTitre>
              <ul className="mt-3 border-b border-line">
                {siens.map((s) => (
                  <li key={s.cible + s.created_at} className="border-t border-line py-3 text-base leading-relaxed">
                    <strong>{new Date(s.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}</strong>, {s.lieu === 'ile' ? 'sur une île' : 'au village'} : {RAISONS[s.raison]}
                    <span className="block text-ink-2">
                      {tous.find((l) => l.fiche === s.cible)?.prenom ?? 'Cet enfant'} ne lui apparaît plus, et leurs îles sont fermées l’une à l’autre. Parlez-en ensemble.
                    </span>
                    <button
                      type="button"
                      disabled={occupe}
                      className={LIEN_TEXTE}
                      onClick={() => void faire(async () => { await leverSignalement(enfant.id, s.cible); await qc.invalidateQueries({ queryKey: requeteSignalements.queryKey }); await relire(); })}
                    >
                      C’était une erreur, annuler
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </div>
    </div>
  );
}
