/**
 * paiement — l'abonnement réglé par MTN MoMo ou Orange Money, via MeSomb.
 *
 * Trois actions dans une seule fonction :
 *   payer      le parent choisit une formule et un numéro, son téléphone sonne ;
 *   suivre     l'écran demande où en est ce paiement ;
 *   rattraper  pg_cron, toutes les cinq minutes, pour les confirmations
 *              arrivées après la fermeture de l'app.
 *
 * Quatre partis pris :
 *
 * 1. Le prix est lu en base. Le téléphone n'envoie que le nom de la formule.
 *
 * 2. La tentative est écrite AVANT d'appeler MeSomb. Sans cela, un paiement
 *    confirmé pendant une coupure serait encaissé sans jamais rien ouvrir.
 *
 * 3. Dans le doute, un paiement reste « en attente ». Dire « échec » à un
 *    parent déjà débité le ferait payer deux fois.
 *
 * 4. C'est la seule fonction qui porte la clé d'administration, parce que le
 *    parent ne doit pas pouvoir écrire son propre abonnement. Elle ne s'en
 *    sert que pour ses deux tables, après avoir vérifié qui appelle.
 *
 * Secrets : MESOMB_APP_KEY, MESOMB_ACCESS_KEY, MESOMB_SECRET_KEY.
 *
 * À déployer SANS vérification du jeton par la passerelle (--no-verify-jwt),
 * comme rappel-du-soir : pg_cron n'a pas de jeton. La fonction vérifie
 * elle-même le parent, ou le secret de la tâche planifiée.
 */

import { createClient, type SupabaseClient } from 'npm:@supabase/supabase-js@2.49.4';
// Cette adresse et pas « npm: » : c'est celle qui s'est révélée fonctionner
// sur Supabase dans l'autre application qui paie par MeSomb.
import { PaymentOperation } from 'https://esm.sh/@hachther/mesomb@2';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers':
    'authorization, x-client-info, apikey, content-type, x-paiement-secret',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const repondre = (corps: unknown, status = 200) =>
  new Response(JSON.stringify(corps), {
    status,
    headers: { ...CORS, 'Content-Type': 'application/json' },
  });

/** Passé ce délai sans confirmation, la demande est close. */
const EXPIRATION_MS = 24 * 60 * 60 * 1000;
/** Chaque demande fait sonner un téléphone : on n'en lance pas à la chaîne. */
const DEMANDES_PAR_JOUR = 10;

type Paiement = { ref: string; parent_id: string; statut: string; created_at: string };
type Statut = 'attente' | 'paye' | 'echec';

async function clore(admin: SupabaseClient, ref: string): Promise<Statut> {
  // Jamais par-dessus un paiement confirmé entre-temps.
  const { data } = await admin
    .from('paiements')
    .update({ statut: 'echec' })
    .eq('ref', ref)
    .eq('statut', 'attente')
    .select('ref');
  if (data && data.length > 0) return 'echec';
  const { data: ligne } = await admin.from('paiements').select('statut').eq('ref', ref).maybeSingle();
  return (ligne?.statut as Statut) ?? 'echec';
}

async function crediter(admin: SupabaseClient, ref: string): Promise<Statut> {
  const { error } = await admin.rpc('valider_paiement', { p_ref: ref });
  if (error) {
    // Payé mais pas crédité : la ligne reste en attente, et le prochain
    // passage réessaiera.
    console.error('valider_paiement', ref, error.message);
    return 'attente';
  }
  return 'paye';
}

/** Les états que MeSomb connaît pour notre référence, ou null s'il ne répond pas. */
async function etatsChez(mesomb: PaymentOperation, ref: string): Promise<string[] | null> {
  try {
    // « EXTERNAL » : on cherche par notre référence, pas par la leur.
    const brut: unknown = await mesomb.getTransactions([ref], 'EXTERNAL');
    const liste = Array.isArray(brut) ? brut : ((brut as { results?: unknown[] })?.results ?? []);
    return liste.map((t) => String((t as { status?: unknown })?.status ?? '').toUpperCase());
  } catch (e) {
    console.error('getTransactions', ref, e);
    return null;
  }
}

/** Redemande à MeSomb où en est un paiement, et en tire la conséquence. */
async function verifier(
  admin: SupabaseClient,
  mesomb: PaymentOperation,
  p: Paiement,
): Promise<Statut> {
  if (p.statut !== 'attente') return p.statut as Statut;

  const etats = await etatsChez(mesomb, p.ref);
  if (etats === null) return 'attente';

  if (etats.includes('SUCCESS')) return crediter(admin, p.ref);
  const refuse = etats.length > 0 && etats.every((s) => s === 'FAILED');
  const expire = Date.now() - new Date(p.created_at).getTime() > EXPIRATION_MS;
  return refuse || expire ? clore(admin, p.ref) : 'attente';
}

/** Le refus de MeSomb, dit au parent dans sa langue. */
function direLeRefus(e: unknown): string {
  const code = String((e as { code?: unknown })?.code ?? '').toLowerCase();
  const texte = String((e as { message?: unknown })?.message ?? '').toLowerCase();
  if (code.includes('low-balance') || texte.includes('balance') || texte.includes('solde')) {
    return 'Le solde de ce compte Mobile Money ne suffit pas.';
  }
  if (code.includes('subscriber') || texte.includes('subscriber')) {
    return 'Ce numéro n’a pas de compte Mobile Money chez cet opérateur.';
  }
  return 'Le paiement n’a pas abouti. Vérifiez le numéro et l’opérateur, puis réessayez.';
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });

  try {
    const admin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    );

    let corps: Record<string, unknown>;
    try {
      corps = await req.json();
    } catch (_) {
      return repondre({ erreur: 'corps illisible' }, 400);
    }

    const applicationKey = Deno.env.get('MESOMB_APP_KEY');
    const accessKey = Deno.env.get('MESOMB_ACCESS_KEY');
    const secretKey = Deno.env.get('MESOMB_SECRET_KEY');
    if (!applicationKey || !accessKey || !secretKey) {
      return repondre({ statut: 'echec', message: 'Le paiement n’est pas encore configuré.' });
    }
    const mesomb = new PaymentOperation({ applicationKey, accessKey, secretKey, language: 'fr' });

    // ── la tâche planifiée ──────────────────────────────────────────────
    if (corps.action === 'rattraper') {
      const { data: s } = await admin
        .from('app_config').select('valeur').eq('cle', 'paiement_secret').maybeSingle();
      if (!s?.valeur || req.headers.get('x-paiement-secret') !== s.valeur) {
        return repondre({ erreur: 'non autorisé' }, 401);
      }
      const { data: attente } = await admin
        .from('paiements').select('ref, parent_id, statut, created_at')
        .eq('statut', 'attente').order('created_at').limit(50);
      let payes = 0;
      for (const p of (attente ?? []) as Paiement[]) {
        if ((await verifier(admin, mesomb, p)) === 'paye') payes++;
      }
      return repondre({ verifies: attente?.length ?? 0, payes });
    }

    // ── le parent ───────────────────────────────────────────────────────
    const jeton = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '');
    const { data: u } = await admin.auth.getUser(jeton);
    const parentId = u?.user?.id;
    if (!parentId) return repondre({ erreur: 'session invalide' }, 401);

    const idem = String(corps.ref ?? '');
    if (!/^[0-9a-f-]{36}$/i.test(idem)) return repondre({ erreur: 'référence invalide' }, 400);
    const ref = 'klassamy-' + idem.toLowerCase();

    const { data: deja } = await admin
      .from('paiements').select('ref, parent_id, statut, created_at').eq('ref', ref).maybeSingle();
    if (deja && deja.parent_id !== parentId) return repondre({ erreur: 'paiement inconnu' }, 404);

    // Un « payer » rejoué avec la même référence n'encaisse pas : il suit.
    if (corps.action === 'suivre' || deja) {
      if (!deja) return repondre({ erreur: 'paiement inconnu' }, 404);
      return repondre({ statut: await verifier(admin, mesomb, deja as Paiement) });
    }
    if (corps.action !== 'payer') return repondre({ erreur: 'action inconnue' }, 400);

    const service = corps.service;
    const numero = String(corps.numero ?? '').replace(/\D/g, '').replace(/^237(?=\d{9}$)/, '');
    if ((service !== 'MTN' && service !== 'ORANGE') || !/^6\d{8}$/.test(numero)) {
      return repondre({ statut: 'echec', message: 'Ce numéro n’est pas un mobile camerounais.' });
    }

    const { data: conf } = await admin
      .from('app_config').select('cle, valeur').in('cle', ['paiement_actif', 'paiement_testeur']);
    const reglage = (cle: string) => conf?.find((c) => c.cle === cle)?.valeur;
    const testeur = reglage('paiement_testeur') === parentId;
    if (reglage('paiement_actif') !== 'oui' && !testeur) {
      return repondre({ statut: 'echec', message: 'Le paiement n’est pas encore ouvert.' });
    }

    const { data: tarif } = await admin
      .from('tarifs').select('code, prix, essai').eq('code', String(corps.tarif ?? '')).maybeSingle();
    if (!tarif || (tarif.essai && !testeur)) return repondre({ erreur: 'formule inconnue' }, 400);

    const hier = new Date(Date.now() - EXPIRATION_MS).toISOString();
    const { data: recents, error: errRecents } = await admin
      .from('paiements').select('statut, created_at').eq('parent_id', parentId).gt('created_at', hier);
    if (errRecents) throw errRecents;
    if (recents.length >= DEMANDES_PAR_JOUR) {
      return repondre({ statut: 'echec', message: 'Trop de demandes aujourd’hui. Réessayez demain.' });
    }
    const enCours = recents.some(
      (p) => p.statut === 'attente' && Date.now() - new Date(p.created_at).getTime() < 3 * 60 * 1000,
    );
    if (enCours) {
      return repondre({
        statut: 'echec',
        message: 'Un paiement est déjà en cours. Confirmez-le sur votre téléphone, ou attendez trois minutes.',
      });
    }

    const { error: errTrace } = await admin.from('paiements').insert({
      ref, parent_id: parentId, tarif: tarif.code, montant: tarif.prix, service, numero,
    });
    if (errTrace) throw errTrace;

    try {
      // Les frais sont pris sur le montant : le parent paie le prix affiché,
      // pas un franc de plus.
      const r = await mesomb.makeCollect({
        amount: tarif.prix, service, payer: numero, nonce: ref, trxID: ref, fees: true,
      });
      if (r.isOperationSuccess() && r.isTransactionSuccess()) {
        return repondre({ statut: await crediter(admin, ref) });
      }
      const statut = await verifier(admin, mesomb, {
        ref, parent_id: parentId, statut: 'attente', created_at: new Date().toISOString(),
      });
      return repondre({ statut, ...(statut === 'echec' ? { message: direLeRefus(r) } : {}) });
    } catch (e) {
      console.error('makeCollect', ref, e);
      const nom = String((e as { name?: unknown })?.name ?? '');
      // Clés ou service refusés : aucun téléphone n'a sonné, c'est sûr.
      if (nom === 'PermissionDeniedError' || nom === 'ServiceNotFoundError') {
        await clore(admin, ref);
        return repondre({ statut: 'echec', message: 'Le service de paiement ne répond pas. Réessayez plus tard.' });
      }
      const statut = await verifier(admin, mesomb, {
        ref, parent_id: parentId, statut: 'attente', created_at: new Date().toISOString(),
      });
      if (
        statut === 'attente' &&
        nom === 'InvalidClientRequestError' &&
        (await etatsChez(mesomb, ref))?.length === 0
      ) {
        // MeSomb a refusé la demande et n'en garde aucune trace : rien n'est parti.
        return repondre({ statut: await clore(admin, ref), message: direLeRefus(e) });
      }
      return repondre({ statut, ...(statut === 'echec' ? { message: direLeRefus(e) } : {}) });
    }
  } catch (e) {
    console.error('paiement', e);
    return repondre({ erreur: 'Erreur interne, réessayez.' }, 500);
  }
});
