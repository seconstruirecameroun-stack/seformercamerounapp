import { useMemo, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import Chargement from '../../components/Chargement';
import { PorteFermee, Retour } from '../../components/amis/Commandes';
import { Tete } from '../../components/amis/Portrait';
import { APPARENCE_DEFAUT } from '../../components/avatar/apparence';
import { Arbre, Maison } from '../../components/ile/Dessins';
import { ErrorNote } from '../../components/ui';
import { TEXTE_DU_CODE, demanderAmi, repondreAmi, requeteAmis, type Lien } from '../../lib/amis';
import { useEnsemble } from '../../lib/ensemble';
import { useQuiEstLa } from '../../lib/salle';
import { aUneVitrine, apparenceValide, dansLesHeures, equipementValide, vitrineValide } from '../../lib/village';

/**
 * Mes amis : le grand village, les îles ouvertes, et la porte où l'on frappe.
 *
 * Un ami s'ajoute avec un code donné de la main à la main : il n'y a ni
 * recherche, ni suggestion, ni liste d'enfants inconnus.
 */

const CARTE = 'grid gap-3 rounded-[var(--radius-card)] border border-line bg-white-warm p-4';

export default function MesAmis() {
  const { childId } = useParams<{ childId: string }>();
  const e = useEnsemble(childId);
  const { maFiche, amis, freres } = e;
  const ouvert = Boolean(maFiche && dansLesHeures(maFiche));
  const village = Boolean(maFiche?.village && !maFiche.suspendu && ouvert);

  // Qui est sur son île, qui est au village : on regarde de loin, sans y entrer.
  const iles = useMemo(
    () => [...freres.flatMap((f) => (f.fiche ? [f.fiche.fiche] : [])), ...(ouvert ? amis.filter((a) => a.ouverte).map((a) => a.fiche!) : [])],
    [freres, amis, ouvert],
  );
  const la = useQuiEstLa([...iles.map((f) => 'ile:' + f), ...(village ? ['village:1'] : [])]);
  const auVillage = la.get('village:1') ?? [];
  const etatDe = (fiche: string): [string, boolean] =>
    auVillage.includes(fiche) ? ['Au village', true] : la.get('ile:' + fiche)?.includes(fiche) ? ['Sur son île', true] : ['Pas là', false];

  if (e.fiches.isLoading) return <Chargement />;
  if (!maFiche)
    return <PorteFermee titre="On ne trouve pas tes amis" texte="Vérifie ta connexion, puis reviens." vers={`/enfant/${childId}/mon-ile`} bouton="Revenir à l’île" />;

  const liens = e.liens.data ?? [];
  const frappent = liens.filter((l) => l.etat === 'frappe');
  const attendent = liens.filter((l) => l.etat === 'mon_parent' || l.etat === 'envoyee');

  return (
    <main className="enfant ciel min-h-dvh">
      <div className="mx-auto grid max-w-2xl grid-cols-1 gap-4 px-4 pt-4 pb-10 sm:px-6">
        <header className="flex items-center gap-3">
          <Retour vers={`/enfant/${childId}/mon-ile`} nom="Retour à l’île" />
          <div className="min-w-0">
            <h1 className="text-kid-lg leading-tight font-bold sm:text-kid-xl">Mes amis</h1>
            <p className="text-kid-sm text-ink-2">Ton île, la leur, le village</p>
          </div>
        </header>
        {e.liens.error ? <ErrorNote error={e.liens.error} /> : null}

        {frappent.map((l) => (
          <OnFrappe key={l.lien} childId={childId!} lien={l} />
        ))}

        <section className="overflow-hidden rounded-[var(--radius-card)] bg-mint shadow-[var(--shadow-card)]">
          <Apercu />
          <div className="grid gap-3 p-4">
            <div>
              <h2 className="text-kid-xl leading-tight font-bold">Le grand village</h2>
              <p className="text-kid-sm" role="status">
                {!maFiche.village
                  ? 'Demande à ton parent de l’ouvrir.'
                  : maFiche.suspendu
                    ? 'Le village est fermé. Parles-en à ton parent.'
                    : !ouvert
                      ? `Il ouvre de ${maFiche.heure_debut} h à ${maFiche.heure_fin} h.`
                      : e.endormie
                        ? 'Ton île dort. Une séance la réveille !'
                        : auVillage.length > 0
                          ? `${auVillage.length} enfant${auVillage.length > 1 ? 's s’y promènent' : ' s’y promène'}.`
                          : 'Personne pour l’instant. Sois le premier !'}
              </p>
            </div>
            {village && !e.endormie ? (
              <Link
                to={`/enfant/${childId}/village`}
                className="tuile grid min-h-[60px] place-items-center rounded-full bg-clay px-5 text-kid font-bold text-white-warm shadow-[0_4px_0_var(--color-clay-dark)]"
              >
                Aller au village
              </Link>
            ) : null}
          </div>
        </section>

        {freres.length + amis.length > 0 ? (
          <section className={CARTE}>
            <h2 className="text-kid-lg font-bold">Les îles ouvertes pour toi</h2>
            <ul className="grid gap-2">
              {freres.map((f) => {
                const v = f.fiche && aUneVitrine(f.fiche.vitrine) ? vitrineValide(f.fiche.vitrine) : null;
                const [texte, vert] = f.fiche ? etatDe(f.fiche.fiche) : ['Pas là', false];
                return (
                  <Rangee
                    key={f.id}
                    tete={<Tete apparence={v?.apparence ?? APPARENCE_DEFAUT} equipement={v?.equipement ?? {}} />}
                    nom={f.first_name}
                    etat={v ? texte : 'Son île n’est pas encore prête'}
                    vert={vert}
                    vers={v && !e.endormie ? `/enfant/${childId}/amis/${f.fiche!.fiche}` : null}
                  />
                );
              })}
              {amis.map((a) => {
                const [texte, vert] = etatDe(a.fiche!);
                return (
                  <Rangee
                    key={a.lien}
                    tete={<Tete apparence={apparenceValide(a.apparence)} equipement={equipementValide(a.equipement)} />}
                    nom={a.prenom ?? 'Ton ami'}
                    etat={!a.ouverte || !maFiche.amis ? 'Son île est fermée' : !ouvert ? `À partir de ${maFiche.heure_debut} h` : texte}
                    vert={vert}
                    vers={a.ouverte && ouvert && maFiche.amis && !e.endormie ? `/enfant/${childId}/amis/${a.fiche}` : null}
                  />
                );
              })}
            </ul>
          </section>
        ) : null}

        {attendent.length > 0 ? (
          <section className={CARTE}>
            <h2 className="text-kid-lg font-bold">On attend une réponse</h2>
            <ul className="grid gap-1">
              {attendent.map((l) => (
                <li key={l.lien} className="text-kid-sm leading-snug">
                  {l.etat === 'envoyee'
                    ? 'Ta demande est partie. L’autre famille doit dire oui.'
                    : l.prenom
                      ? `${l.prenom} : ton parent doit dire oui.`
                      : 'Ton parent doit dire oui à ta demande.'}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {maFiche.amis ? (
          <InviterUnAmi childId={childId!} code={maFiche.code} />
        ) : (
          <section className="grid gap-1 rounded-[var(--radius-card)] bg-lilac p-4">
            <h2 className="text-kid-lg font-bold">Inviter un ami</h2>
            <p className="text-kid-sm leading-snug">Demande à ton parent d’ouvrir ton île à tes amis.</p>
          </section>
        )}
      </div>
    </main>
  );
}

function Rangee({ tete, nom, etat, vert, vers }: { tete: ReactNode; nom: string; etat: string; vert: boolean; vers: string | null }) {
  return (
    <li className="flex min-h-[64px] flex-wrap items-center gap-x-3 gap-y-1">
      {tete}
      <span className="min-w-[7rem] flex-1">
        <span className="block truncate text-kid leading-tight font-bold">{nom}</span>
        <span className={'flex items-center gap-1.5 text-kid-sm leading-tight ' + (vert ? 'font-bold text-leaf-dark' : 'text-ink-2')}>
          {vert ? <span className="size-3 shrink-0 rounded-full bg-leaf" aria-hidden="true" /> : null}
          {etat}
        </span>
      </span>
      {vers ? (
        <Link to={vers} aria-label={`Visiter l’île : ${nom}`} className="tuile ml-auto grid min-h-[54px] shrink-0 place-items-center rounded-full bg-ink px-5 text-kid-sm font-bold text-white-warm">
          Visiter
        </Link>
      ) : null}
    </li>
  );
}

function OnFrappe({ childId, lien }: { childId: string; lien: Lien }) {
  const qc = useQueryClient();
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState<unknown>(null);
  async function dire(oui: boolean) {
    setEnvoi(true);
    setErreur(null);
    try {
      await repondreAmi(lien.lien, 'enfant', oui);
      await qc.invalidateQueries({ queryKey: requeteAmis(childId).queryKey });
    } catch (x) {
      setErreur(x);
    } finally {
      setEnvoi(false);
    }
  }
  return (
    <section className="monte grid gap-3 rounded-[var(--radius-card)] bg-lilac p-4">
      <h2 className="text-kid-lg font-bold">On frappe à ta porte</h2>
      <div className="flex items-center gap-3">
        <Tete apparence={apparenceValide(lien.apparence)} equipement={equipementValide(lien.equipement)} fond="bg-white-warm" />
        <p className="min-w-0 text-kid leading-snug">
          <b>{lien.prenom}</b>
          {lien.classe ? ` (${lien.classe})` : ''} veut visiter ton île.
        </p>
      </div>
      {erreur ? <ErrorNote error={erreur} /> : null}
      <div className="grid grid-cols-2 gap-2.5">
        <button type="button" disabled={envoi} onClick={() => void dire(true)} className="tuile min-h-[56px] rounded-full bg-leaf-dark px-3 text-kid font-bold text-white-warm disabled:opacity-60">
          Ouvrir
        </button>
        <button type="button" disabled={envoi} onClick={() => void dire(false)} className="tuile min-h-[56px] rounded-full border-2 border-ink px-3 text-kid font-bold disabled:opacity-60">
          Non merci
        </button>
      </div>
      <p className="text-kid-xs leading-snug">Ensuite, ton parent dit oui lui aussi.</p>
    </section>
  );
}

function InviterUnAmi({ childId, code }: { childId: string; code: string }) {
  const qc = useQueryClient();
  const [saisi, setSaisi] = useState('');
  const [envoi, setEnvoi] = useState(false);
  const [reponse, setReponse] = useState<string | null>(null);
  const [erreur, setErreur] = useState<unknown>(null);

  async function envoyer(ev: React.FormEvent) {
    ev.preventDefault();
    if (saisi.length !== 6 || envoi) return;
    setEnvoi(true);
    setErreur(null);
    setReponse(null);
    try {
      const r = await demanderAmi(childId, saisi);
      setReponse(TEXTE_DU_CODE[r]);
      if (r === 'envoyee') setSaisi('');
      await qc.invalidateQueries({ queryKey: requeteAmis(childId).queryKey });
    } catch (x) {
      setErreur(x);
    } finally {
      setEnvoi(false);
    }
  }

  return (
    <section className={CARTE}>
      <h2 className="text-kid-lg font-bold">Inviter un ami</h2>
      <div className="rounded-[var(--radius-tile)] bg-sand p-3 text-center">
        <p className="text-kid-sm">Donne ce code à ton ami</p>
        <p className="mt-1 text-kid-xl leading-none font-bold tracking-[0.12em]" aria-label={[...code].join(' ')}>
          {code.slice(0, 3)} {code.slice(3)}
        </p>
      </div>
      <form onSubmit={(ev) => void envoyer(ev)} className="grid gap-2">
        <label htmlFor="code-ami" className="text-kid-sm font-bold">
          Ou écris le code de ton ami
        </label>
        <div className="flex flex-wrap gap-2">
          <input
            id="code-ami"
            value={saisi}
            onChange={(ev) => setSaisi(ev.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6))}
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            className="min-h-[56px] min-w-[9.5rem] flex-1 basis-0 rounded-full border-2 border-ink/30 bg-white-warm px-4 text-center text-kid font-bold tracking-[0.12em] outline-none focus:border-ink"
          />
          <button type="submit" disabled={saisi.length !== 6 || envoi} className="tuile min-h-[56px] grow rounded-full bg-ink px-5 text-kid font-bold text-white-warm disabled:opacity-40 sm:grow-0">
            {envoi ? 'On envoie…' : 'Envoyer'}
          </button>
        </div>
      </form>
      {reponse ? (
        <p role="status" className="text-kid-sm leading-snug font-bold">
          {reponse}
        </p>
      ) : null}
      {erreur ? <ErrorNote error={erreur} /> : null}
    </section>
  );
}

/** Un coin du village, en vignette. */
function Apercu() {
  return (
    <svg viewBox="-190 -82 380 130" className="block h-[130px] w-full sm:h-[170px]" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <rect x={-600} y={-120} width={1200} height={300} fill="#bfe6f4" />
      <path d="M-600,-6 Q-300,-34 0,-18 T600,-14 V200 H-600Z" fill="#a9dba0" />
      <path d="M-600,40 Q-200,6 20,22 T600,16 V200 H-600Z" fill="#f1dcb0" />
      <g transform="translate(-128 8) scale(1.35)"><Maison rang={3} n={1} /></g>
      <g transform="translate(-66 2) scale(1.2)"><Arbre zone="village" n={1} /></g>
      <g transform="translate(58 6) scale(1.35)"><Maison rang={2} n={2} /></g>
      <g transform="translate(140 6) scale(1.3)"><Arbre zone="village" n={3} /></g>
    </svg>
  );
}
