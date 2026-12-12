import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { TYPES_ACCEPTES, type FichierRefuse } from '../../lib/import';
import { brancherEnvois, poserBrouillon, preparerPages, useBrouillon, type PagePrise } from '../../lib/envois';
import Icone from '../parent/Icone';
import { LIEN_PRINCIPAL, LIEN_SECOND, SousTitre, Titre } from '../parent/Cadre';
import { ErrorNote } from '../ui';
import Appareil from './Appareil';
import { Annonce, BoutonRond, Pied } from './Ecran';

/**
 * Prendre les pages d'un cours, les regarder, les envoyer.
 *
 * Les pages vivent dans lib/envois : sortir de l'écran ne les perd pas.
 * L'appareil et la page agrandie sont dans l'adresse, pour que le bouton
 * « retour » du téléphone les referme au lieu de quitter le cours.
 */
export default function Photos({
  pour,
  debut,
  apres,
  onEnvoyer,
}: {
  /** « Pour Junior, en CM1 » */
  pour: string;
  /** Ce qui s'affiche au-dessus, tant qu'aucune page n'est prise. */
  debut: ReactNode;
  apres?: ReactNode;
  onEnvoyer: (pages: PagePrise[]) => void;
}) {
  const qc = useQueryClient();
  useEffect(() => brancherEnvois(qc), [qc]);
  const pages = useBrouillon();
  const actuelles = useRef(pages);
  actuelles.current = pages;

  const [params, setParams] = useSearchParams();
  const vue = params.get('vue');
  const voir = (v: string | null) =>
    setParams(
      (p) => {
        if (v) p.set('vue', v);
        else p.delete('vue');
        return p;
      },
      { replace: v === null || vue !== null },
    );

  const [refuses, setRefuses] = useState<FichierRefuse[]>([]);
  const [prepare, setPrepare] = useState(0);
  const champ = useRef<HTMLInputElement>(null);
  /** La page que la prochaine photo remplace. */
  const [remplace, setRemplace] = useState<string | null>(null);

  // L'une après l'autre : deux photos prises vite gardent leur ordre.
  const suite = useRef<Promise<void>>(Promise.resolve());
  function ajouter(fichiers: File[], a: string | null) {
    if (fichiers.length === 0) return;
    setPrepare((n) => n + 1);
    suite.current = suite.current.then(async () => {
      try {
        const r = await preparerPages(fichiers);
        setRefuses(r.refuses);
        const avant = actuelles.current;
        const i = a ? avant.findIndex((p) => p.id === a) : -1;
        const apresAjout =
          i >= 0 && r.pages.length > 0 ? [...avant.slice(0, i), ...r.pages, ...avant.slice(i + 1)] : [...avant, ...r.pages];
        actuelles.current = apresAjout;
        poserBrouillon(apresAjout);
      } finally {
        setPrepare((n) => n - 1);
      }
    });
  }

  function photographier(a: string | null) {
    setRemplace(a);
    voir('appareil');
  }
  const choisir = (a: string | null) => {
    setRemplace(a);
    champ.current?.click();
  };

  const rang = vue?.startsWith('page-') ? pages.findIndex((p) => 'page-' + p.id === vue) : -1;
  const ouverte = rang >= 0 ? pages[rang] : null;
  const defauts = pages.filter((p) => p.defaut);
  const n = pages.length;

  const fichier = (
    <input
      ref={champ}
      type="file"
      multiple
      accept={TYPES_ACCEPTES.join(',')}
      aria-label="Les pages du cahier"
      tabIndex={-1}
      className="sr-only"
      onChange={(e) => {
        ajouter([...(e.target.files ?? [])], remplace);
        e.target.value = '';
        voir(null);
      }}
    />
  );

  if (vue === 'bloque') {
    return (
      <>
        {fichier}
        <Annonce titre="L’appareil photo est bloqué" icone="photo">
          KlassAmy n’a pas pu l’ouvrir. Vous avez deux solutions.
        </Annonce>
        <section className="grid gap-1.5 rounded-[var(--radius-card)] bg-white-warm p-5">
          <SousTitre>Prendre les photos autrement</SousTitre>
          <p className="text-base">Utilisez l’appareil photo du téléphone, puis choisissez toutes vos photos d’un coup.</p>
        </section>
        <section className="grid gap-1.5 rounded-[var(--radius-card)] bg-white-warm p-5">
          <SousTitre>Donner l’autorisation</SousTitre>
          <p className="text-base">Touchez l’icône à gauche de l’adresse, puis autorisez l’appareil photo.</p>
        </section>
        <Pied>
          <button type="button" onClick={() => choisir(remplace)} className={LIEN_PRINCIPAL}>
            <Icone nom="image" />
            Choisir mes photos
          </button>
          <button type="button" onClick={() => voir('appareil')} className={LIEN_SECOND}>
            Réessayer
          </button>
        </Pied>
      </>
    );
  }

  const appareil =
    vue === 'appareil' ? (
      <Appareil
        pages={pages}
        une={remplace ? pages.findIndex((p) => p.id === remplace) + 1 || null : null}
        onPhoto={(f) => {
          ajouter([f], remplace);
          if (remplace) {
            setRemplace(null);
            voir(null);
          }
        }}
        onEffacer={() => poserBrouillon(pages.slice(0, -1))}
        onFini={() => voir(null)}
        onBloque={() => voir('bloque')}
      />
    ) : null;

  if (ouverte) {
    const deplacer = (pas: number) => {
      const l = [...pages];
      [l[rang], l[rang + pas]] = [l[rang + pas], l[rang]];
      poserBrouillon(l);
    };
    return (
      <>
        {fichier}
        <div className="flex items-center gap-3">
          <BoutonRond nom="gauche" label="Retour aux pages" onClick={() => voir(null)} />
          <h1 className="flex-1 text-center font-kid text-[1.375rem] font-semibold">
            Page {rang + 1} sur {n}
          </h1>
          <span className="size-12" />
        </div>
        {ouverte.defaut ? (
          <p className="rounded-2xl bg-gold/30 px-4 py-3 text-base">
            Cette page semble {ouverte.defaut}. Reprenez-la près d’une fenêtre, le téléphone tenu à deux mains. Vous
            pouvez aussi la garder.
          </p>
        ) : null}
        <Agrandie page={ouverte} rang={rang} />
        <div className="grid grid-cols-2 gap-2.5">
          <button type="button" disabled={rang === 0} onClick={() => deplacer(-1)} className={PETIT}>
            <Icone nom="gauche" taille={20} />
            Mettre avant
          </button>
          <button type="button" disabled={rang === n - 1} onClick={() => deplacer(1)} className={PETIT}>
            <Icone nom="droite" taille={20} />
            Mettre après
          </button>
          <button type="button" onClick={() => photographier(ouverte.id)} className={PETIT}>
            <Icone nom="refaire" taille={20} />
            Reprendre
          </button>
          <button
            type="button"
            onClick={() => {
              poserBrouillon(pages.filter((p) => p !== ouverte));
              voir(null);
            }}
            className={PETIT}
          >
            <Icone nom="corbeille" taille={20} />
            Supprimer
          </button>
        </div>
        <Pied>
          <button
            type="button"
            onClick={() => {
              poserBrouillon(pages.map((p) => (p === ouverte ? { ...p, defaut: null } : p)));
              voir(null);
            }}
            className={LIEN_PRINCIPAL}
          >
            <Icone nom="ok" />
            {ouverte.defaut ? 'Garder quand même' : 'C’est bon'}
          </button>
        </Pied>
      </>
    );
  }

  const refus = refuses.map((r) => <ErrorNote key={r.nom} error={`${r.nom} écarté : ${r.raison}`} />);

  if (n === 0 && prepare === 0) {
    return (
      <>
        {fichier}
        {appareil}
        {debut}
        {refus}
        <section className="grid justify-items-center gap-1 rounded-[var(--radius-card)] bg-white-warm p-5 text-center">
          <Eventail />
          <SousTitre>Prenez toutes les pages du cours</SousTitre>
          <p className="text-[17px] text-ink-2">À la suite, dans l’ordre du cahier.</p>
        </section>
        {apres}
        <Pied>
          <button type="button" onClick={() => photographier(null)} className={LIEN_PRINCIPAL}>
            <Icone nom="photo" />
            Photographier le cahier
          </button>
          <button type="button" onClick={() => choisir(null)} className={LIEN_SECOND}>
            <Icone nom="image" />
            Choisir des photos ou un PDF
          </button>
        </Pied>
      </>
    );
  }

  return (
    <>
      {fichier}
      {appareil}
      <div className="grid gap-1.5">
        <Titre>{n > 1 ? `Vos ${n} pages` : 'Votre page'}</Titre>
        <p className="text-[17px] text-ink-2">Touchez une page pour l’agrandir, la reprendre ou la déplacer.</p>
      </div>
      {refus}
      {defauts.length > 0 ? (
        <p className="flex items-center gap-3 rounded-2xl bg-gold/30 px-4 py-3 text-base">
          <Icone nom="alerte" />
          {defauts.length > 1
            ? `Les pages ${defauts.map((p) => pages.indexOf(p) + 1).join(', ')} risquent d’être mal lues.`
            : `La page ${pages.indexOf(defauts[0]) + 1} risque d’être mal lue.`}{' '}
          Vous pouvez envoyer quand même.
        </p>
      ) : null}
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {pages.map((p, i) => (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => voir('page-' + p.id)}
              aria-label={`Page ${i + 1}${p.defaut ? `, ${p.defaut}` : ''}`}
              className={
                'tuile relative block aspect-[4/5] w-full overflow-hidden rounded-[20px] border-2 bg-white-warm ' +
                (p.defaut ? 'border-clay-dark' : 'border-line')
              }
            >
              <Vue page={p} className="h-full w-full object-cover" />
              <span className="absolute bottom-2.5 left-2.5 grid size-9 place-items-center rounded-full bg-ink font-bold text-white-warm">
                {i + 1}
              </span>
              {p.defaut ? (
                <span className="absolute top-2.5 right-2.5 rounded-full bg-gold px-3 py-1 text-sm font-bold">
                  {p.defaut === 'floue' ? 'Floue ?' : 'Sombre ?'}
                </span>
              ) : null}
            </button>
          </li>
        ))}
        {prepare > 0 ? (
          <li role="status" className="grid aspect-[4/5] place-items-center rounded-[20px] bg-sand text-base">
            Un instant…
          </li>
        ) : null}
        <li>
          <button
            type="button"
            onClick={() => photographier(null)}
            className="tuile grid aspect-[4/5] w-full place-content-center justify-items-center gap-2 rounded-[20px] border-2 border-dashed border-ink-2 px-2 font-kid text-lg font-semibold"
          >
            <Icone nom="plus" taille={28} />
            Ajouter une page
          </button>
        </li>
      </ul>
      <button type="button" onClick={() => choisir(null)} className="min-h-12 text-base font-bold text-clay-dark">
        Choisir d’autres photos ou un PDF
      </button>
      <Pied>
        <button
          type="button"
          disabled={prepare > 0 || n === 0}
          onClick={() => onEnvoyer(pages)}
          className={LIEN_PRINCIPAL}
        >
          {n > 1 ? `Envoyer les ${n} pages` : 'Envoyer la page'}
        </button>
        <p className="text-center text-base text-ink-2">{pour}</p>
      </Pied>
    </>
  );
}

const PETIT =
  'tuile inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border-2 border-line bg-white-warm ' +
  'px-3 font-kid text-[17px] font-semibold disabled:opacity-40';

function Vue({ page, className }: { page: PagePrise; className: string }) {
  return page.url ? (
    <img src={page.url} alt="" className={className} />
  ) : (
    <span className="grid h-full w-full place-content-center justify-items-center gap-2 bg-sand p-3 text-center text-sm break-all">
      <Icone nom="feuille" taille={32} />
      {page.fichier.name}
    </span>
  );
}

/** Un appui double la taille : on vérifie un mot, pas toute la page. */
function Agrandie({ page, rang }: { page: PagePrise; rang: number }) {
  const [grande, setGrande] = useState(false);
  return (
    <button
      type="button"
      aria-label={grande ? 'Réduire la page' : 'Agrandir la page'}
      aria-pressed={grande}
      onClick={() => setGrande(!grande)}
      className="block max-h-[60dvh] min-h-60 w-full overflow-auto rounded-[var(--radius-card)] bg-sand"
    >
      {page.url ? (
        <img
          src={page.url}
          alt={`Page ${rang + 1} du cahier`}
          className={grande ? 'w-[220%] max-w-none' : 'mx-auto max-h-[60dvh] object-contain'}
        />
      ) : (
        <Vue page={page} className="" />
      )}
    </button>
  );
}

function Eventail() {
  return (
    <svg aria-hidden="true" viewBox="0 0 260 150" className="w-full max-w-64">
      {[-11, 11, 0].map((angle) => (
        <g key={angle} transform={`translate(${130 + angle * 5} 78) rotate(${angle})`}>
          <rect x="-46" y="-62" width="92" height="124" rx="8" className="fill-white stroke-line" strokeWidth="2" />
          <path d="M-32 -42h44" className="stroke-clay-dark" strokeWidth="6" strokeLinecap="round" />
          {[-22, -5, 12, 29].map((y, k) => (
            <path key={y} d={`M-32 ${y}h${[62, 54, 60, 40][k]}`} className="stroke-ink-2" strokeWidth="3" strokeLinecap="round" />
          ))}
        </g>
      ))}
    </svg>
  );
}
