import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';

/**
 * Ce que KlassAmy garde, pourquoi, et qui d'autre le voit.
 *
 * La page est publique : Google la lit avant de valider la connexion, et un
 * parent doit pouvoir la lire avant de s'inscrire. Chaque phrase décrit ce
 * que le code fait aujourd'hui. Un nouveau champ, un nouveau prestataire ou
 * un nouveau jeu qui enregistre quelque chose se déclare ici, le même jour.
 */

const CONTACT = 'seconstruirecameroun@gmail.com';
const MISE_A_JOUR = '13 décembre 2026';

function Partie({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <section className="grid gap-3">
      <h2 className="text-kid-lg font-black text-balance">{titre}</h2>
      {children}
    </section>
  );
}

function Liste({ children }: { children: ReactNode }) {
  return <ul className="grid list-disc gap-2 pl-6 marker:text-clay">{children}</ul>;
}

export default function Confidentialite() {
  // On y arrive souvent depuis un pied de page : sans cela, la page
  // s'ouvrirait déjà défilée jusqu'en bas.
  useEffect(() => {
    window.scrollTo(0, 0);
    const avant = document.title;
    document.title = 'Confidentialité · KlassAmy';
    return () => {
      document.title = avant;
    };
  }, []);

  const courriel = (
    <a href={`mailto:${CONTACT}`} className="font-bold break-words text-clay-dark underline">
      {CONTACT}
    </a>
  );

  return (
    <main className="enfant ciel min-h-screen">
      <header className="mx-auto flex w-full max-w-2xl items-center px-4 py-4 sm:px-6">
        <Link to="/" className="inline-flex" aria-label="Retour à l’accueil de KlassAmy">
          <Logo taille={36} />
        </Link>
      </header>

      <article className="mx-auto grid w-full max-w-2xl gap-9 px-4 pt-4 pb-14 text-kid-sm leading-relaxed text-ink-2 sm:px-6 [&_h1]:text-ink [&_h2]:text-ink [&_strong]:text-ink">
        <div className="grid gap-3">
          <h1 className="text-kid-xl font-black text-balance">
            Vos données et celles de vos enfants
          </h1>
          <p>
            KlassAmy transforme les cours du cahier en leçons et en jeux. Pour cela, l’application
            garde des informations sur votre famille. Voici lesquelles, à quoi elles servent, et
            comment les faire corriger ou effacer.
          </p>
          <p className="text-kid-xs text-muted">Dernière mise à jour : {MISE_A_JOUR}</p>
        </div>

        <Partie titre="L’essentiel">
          <Liste>
            <li>Le compte appartient au parent. L’enfant n’a ni adresse e-mail ni mot de passe.</li>
            <li>Nous ne vendons aucune donnée et n’affichons pas de publicité.</li>
            <li>
              Les cours que vous photographiez sont lus par une intelligence artificielle, celle de
              la société Anthropic.
            </li>
            <li>Vous pouvez demander à tout moment une copie de vos données ou leur suppression.</li>
          </Liste>
        </Partie>

        <Partie titre="Qui est responsable">
          <p>
            KlassAmy est édité par <strong>Se Construire</strong>, à Yaoundé, au Cameroun. Pour toute
            question sur vos données, écrivez-nous à {courriel}.
          </p>
        </Partie>

        <Partie titre="Ce que nous gardons">
          <Liste>
            <li>
              <strong>Votre compte :</strong> votre adresse e-mail, votre mot de passe et votre code
              parent à quatre chiffres, tous deux sous forme chiffrée illisible.
            </li>
            <li>
              <strong>La fiche de l’enfant :</strong> son prénom, sa classe et son image de profil.
              Sa date de naissance, son genre et son école sont facultatifs.
            </li>
            <li>
              <strong>Les cours :</strong> les photos et les PDF que vous envoyez, et les leçons,
              images, films et questions qui en sont tirés.
            </li>
            <li>
              <strong>Le travail de l’enfant :</strong> ses réponses, le temps passé sur chaque
              question, ses progrès, ses compositions et ses récompenses.
            </li>
            <li>
              <strong>Ses jeux :</strong> l’état de son île et ses parcours dans l’aventure.
            </li>
            <li>
              <strong>Ses amis,</strong> si vous les autorisez : la liste de ses amis, son surnom au
              village, les heures que vous fixez, la date de votre accord et ce qu’il signale.
            </li>
            <li>
              <strong>Les rappels du soir,</strong> si vous les activez : l’identifiant que le
              navigateur donne à l’appareil pour recevoir les notifications.
            </li>
          </Liste>
          <p>
            Ces informations servent à faire fonctionner l’application : préparer les leçons,
            adapter les révisions, vous montrer les progrès et envoyer les rappels demandés.
          </p>
        </Partie>

        <Partie titre="Les amis et le grand village">
          <p>
            Votre enfant peut recevoir des amis sur son île et se promener au grand village, où vont
            des enfants d’autres familles. <strong>C’est fermé au départ.</strong> Vous seul l’ouvrez,
            enfant par enfant, depuis votre espace protégé par un code.
          </p>
          <Liste>
            <li>
              <strong>Ses amis,</strong> quatre au plus, sont acceptés par les deux familles. Quand
              vous acceptez sa demande, l’autre famille voit son prénom et sa classe. Une fois amis,
              l’enfant voit aussi son île, son personnage et le nombre de leçons validées.
            </li>
            <li>
              <strong>Au village,</strong> les autres enfants voient un surnom choisi par
              l’application, sa classe, son personnage et son nombre de bonnes réponses de la semaine.
              Jamais son prénom, votre nom ou votre adresse.
            </li>
            <li>
              <strong>Personne ne voit</strong> ses notes, ses erreurs, ses cours ni son rapport.
            </li>
            <li>
              <strong>Les enfants ne s’écrivent pas.</strong> Ils choisissent une phrase parmi quatre.
              Ces phrases et leurs pas ne sont pas enregistrés.
            </li>
            <li>
              <strong>Un enfant peut en signaler un autre.</strong> Leurs îles se ferment aussitôt l’une à
              l’autre, et vous le lisez dans votre espace.
              Quand trois familles signalent le même enfant, le village se ferme pour lui.
            </li>
          </Liste>
          <p>
            Vous pouvez retirer un ami ou tout refermer à tout moment, et c’est immédiat pour toute
            nouvelle visite.
          </p>
        </Partie>

        <Partie titre="Si vous utilisez la connexion Google">
          <p>
            Google nous transmet votre nom, votre adresse e-mail et votre photo de profil. Nous les
            utilisons uniquement pour créer votre compte et vous reconnaître. Nous n’avons accès ni
            à vos messages, ni à vos contacts, ni à vos fichiers Google, et nous ne recevons jamais
            votre mot de passe Google.
          </p>
          <p>
            Ces informations sont conservées chez notre hébergeur Supabase avec votre compte. Nous
            ne les partageons avec personne d’autre.
          </p>
        </Partie>

        <Partie titre="Si vous payez par Mobile Money">
          <p>
            <strong>KlassAmy est gratuit pour l’instant et ne demande aucun paiement.</strong> Si un
            abonnement vous est proposé plus tard, voici ce qui se passera quand vous paierez.
          </p>
          <Liste>
            <li>
              <strong>Ce que nous garderons :</strong> la formule choisie, le montant, la date,
              l’opérateur (MTN ou Orange), le numéro qui paie, une référence et le résultat du
              paiement. Cela sert à ouvrir votre abonnement, à vous montrer vos paiements et à
              retrouver un paiement en cas de problème.
            </li>
            <li>
              <strong>Ce que nous enverrons à MeSomb,</strong> le service qui transmet la demande à
              l’opérateur : le numéro, l’opérateur, le montant et la référence. Ni votre nom, ni
              votre adresse e-mail, ni aucune information sur votre enfant.
            </li>
            <li>
              <strong>Ce que nous ne verrons jamais :</strong> votre code secret Mobile Money. Vous le
              tapez sur votre téléphone, en dehors de KlassAmy.
            </li>
          </Liste>
        </Partie>

        <Partie titre="L’intelligence artificielle">
          <p>
            Les photos de cours sont envoyées à Anthropic pour être lues et transformées en leçons.
            Nous n’y joignons pas la fiche de l’enfant. Mais{' '}
            <strong>si son nom est écrit sur la page, il est visible sur la photo</strong> : cachez-le
            si vous préférez.
          </p>
          <p>
            Vous pouvez aussi photographier un bulletin ou une carte scolaire pour remplir la fiche
            plus vite. Cette photo est également lue par Anthropic, puis effacée de notre stockage
            après la lecture. C’est facultatif.
          </p>
          <p>
            Selon ses conditions pour les entreprises, Anthropic n’utilise pas ces contenus pour
            entraîner ses modèles et les efface en principe sous 30 jours, sauf obligation légale ou
            contrôle d’un abus.
          </p>
        </Partie>

        <Partie titre="Les services qui nous aident">
          <Liste>
            <li>
              <strong>Supabase</strong> héberge les comptes, les données et les fichiers, en Irlande.
            </li>
            <li>
              <strong>Netlify</strong> diffuse le site.
            </li>
            <li>
              <strong>Anthropic</strong> lit les cours et prépare les leçons.
            </li>
            <li>
              <strong>Google</strong> gère la création des nouveaux comptes et la connexion Google.
            </li>
            <li>
              <strong>MeSomb,</strong> avec MTN ou Orange, traitera les paiements Mobile Money quand ils
              seront ouverts.
            </li>
            <li>
              <strong>YouTube</strong> fournit les vidéos de pause proposées sur certains profils.
              YouTube reçoit alors l’adresse internet de l’appareil.
            </li>
            <li>
              <strong>Le service de notifications de votre navigateur</strong> (Google, Apple ou
              Mozilla, par exemple) achemine les rappels du soir.
            </li>
          </Liste>
          <p>
            Vos données sont donc traitées en dehors du Cameroun, notamment en Irlande et aux
            États-Unis.
          </p>
        </Partie>

        <Partie titre="Qui peut voir vos données">
          <p>
            Chaque parent ne voit que sa propre famille, et les amis que vous avez acceptés. Les photos de cahier sont dans un espace
            privé. Les frères et sœurs d’un même compte peuvent voir leurs prénoms, leurs scores et
            leurs îles.
          </p>
          <p>
            Les images et les films des leçons sont accessibles à toute personne qui en possède le
            lien exact. Ces liens ne sont pas publiés.
          </p>
          <p>
            L’équipe de KlassAmy peut accéder aux données quand c’est nécessaire pour préparer des
            leçons, vous aider ou réparer une panne.
          </p>
        </Partie>

        <Partie titre="Sur votre appareil">
          <p>
            KlassAmy garde dans le navigateur votre connexion, le dernier profil ouvert et une copie
            de certains réglages et jeux. Nous n’utilisons pas d’outil de mesure d’audience ni de
            cookie publicitaire. Effacer les données du navigateur vous déconnecte.
          </p>
        </Partie>

        <Partie titre="Combien de temps">
          <p>
            Nous gardons vos données tant que votre compte existe. Si vous demandez sa suppression,
            nous effaçons le compte, les fiches des enfants, les cours, les résultats et la liste de
            vos paiements sous 30 jours.
          </p>
          <p>
            MeSomb et votre opérateur gardent leur propre trace des paiements, selon leurs règles.
            Nous ne pouvons pas l’effacer à leur place.
          </p>
        </Partie>

        <Partie titre="Vos droits et ceux de vos enfants">
          <p>
            Vous pouvez demander à voir les données de votre famille, à les corriger, à en recevoir
            une copie ou à les faire effacer, en tout ou en partie. Vous pouvez aussi retirer votre
            accord.
          </p>
          <p>
            Écrivez à {courriel} depuis l’adresse de votre compte, pour que nous puissions vérifier
            que la demande vient bien de vous. Les rappels du soir se coupent directement dans
            l’application.
          </p>
          <p>
            Seul un parent ou un responsable de l’enfant doit créer un compte et remplir sa fiche. Au
            Cameroun, la loi n° 2024/017 du 23 décembre 2024 protège les données personnelles.
          </p>
        </Partie>

        <Partie titre="Si cette page change">
          <p>
            Nous mettrons à jour la date en haut de la page. Si le changement est important, nous
            vous préviendrons dans l’application ou par e-mail.
          </p>
        </Partie>

        <p>
          <Link to="/" className="font-bold text-ink underline">
            Retour à l’accueil
          </Link>
        </p>
      </article>
    </main>
  );
}
