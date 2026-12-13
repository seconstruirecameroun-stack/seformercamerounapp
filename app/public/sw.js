/**
 * Le service worker.
 *
 * Il ne sert qu'à une chose : recevoir le rappel du soir et l'afficher, même
 * quand l'app est fermée. C'est le seul moyen, sur le web, d'aller chercher
 * un enfant qui ne pense pas à ouvrir une application de révision.
 *
 * Il garde aussi la coquille de l'app — la page et ses paquets — pour qu'elle
 * s'ouvre d'un coup, même sans réseau. Jamais les leçons ni les réponses :
 * elles viennent toujours de la base, et une vieille leçon servie sans qu'on
 * s'en aperçoive ferait plus de mal qu'une attente.
 */

const PAGE = 'klassamy-page';
const PAQUETS = 'klassamy-paquets';
const IMAGES = 'klassamy-images';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

const estPaquet = (r) => r.ok && !/text\/html/.test(r.headers.get('content-type') || '');

/** La page du serveur ; si elle a changé, ses paquets d'abord, elle ensuite. */
async function rafraichir() {
  const neuve = await fetch('/', { cache: 'no-cache' });
  if (!neuve.ok || !/text\/html/.test(neuve.headers.get('content-type') || '')) return neuve;
  const copie = neuve.clone();
  const texte = await neuve.clone().text();
  const cache = await caches.open(PAGE);
  const ancienne = await cache.match('/');
  if (ancienne && (await ancienne.text()) === texte) return neuve;
  const paquets = await caches.open(PAQUETS);
  const liste = [...new Set(texte.match(/\/assets\/[\w.-]+\.(?:js|css)/g) || [])];
  for (const u of liste) {
    if (await paquets.match(u)) continue;
    const r = await fetch(u);
    if (!estPaquet(r)) return neuve;
    await paquets.put(u, r);
  }
  await cache.put('/', copie);
  // Les plus anciens s'en vont : quelques versions suffisent.
  const cles = await paquets.keys();
  for (const k of cles.slice(0, Math.max(0, cles.length - 120))) await paquets.delete(k);
  if (ancienne) for (const f of await self.clients.matchAll({ type: 'window' })) f.postMessage('version-prete');
  return neuve;
}

const estIllustration = (url) =>
  (url.origin === self.location.origin && url.pathname.startsWith('/illustrations/')) ||
  url.pathname.startsWith('/storage/v1/object/public/illustrations/');

async function illustration(e, adresse) {
  // Rien de tout cela ne doit empêcher une image de s'afficher.
  const c = await caches.open(IMAGES).catch(() => null);
  const garde = c && (await c.match(adresse).catch(() => null));
  const chercher = async () => {
    const r = await fetch(adresse, { mode: 'cors', credentials: 'omit' });
    if (c && r.ok && /^image\//.test(r.headers.get('content-type') || '')) {
      await c.put(adresse, r.clone());
      const cles = await c.keys();
      for (const k of cles.slice(0, Math.max(0, cles.length - 300))) await c.delete(k);
    }
    return r;
  };
  if (!garde) return chercher().catch(() => fetch(e.request));
  // « ?v= » : une image changée change d'adresse, celle-ci est donc définitive.
  if (!/[?&]v=/.test(adresse)) e.waitUntil(chercher().catch(() => {}));
  return garde;
}

self.addEventListener('fetch', (e) => {
  const { request } = e;
  const url = new URL(request.url);
  if (request.method !== 'GET') return;

  // Les images des leçons : montrées aussitôt depuis l'appareil, et relues
  // derrière au cas où le parent en aurait changé une.
  if (request.destination === 'image' && estIllustration(url)) {
    e.respondWith(illustration(e, request.url));
    return;
  }
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    if (/\.\w+$/.test(url.pathname)) return;
    const fraiche = rafraichir();
    e.waitUntil(fraiche.catch(() => {}));
    e.respondWith(
      caches
        .open(PAGE)
        .then((c) => c.match('/'))
        .then((gardee) => gardee || fraiche)
        .catch(() => fetch(request)),
    );
    return;
  }

  if (url.pathname.startsWith('/assets/')) {
    e.respondWith(
      caches.open(PAQUETS).then(async (c) => {
        const garde = await c.match(request);
        if (garde) return garde;
        const r = await fetch(request);
        if (estPaquet(r)) e.waitUntil(c.put(request, r.clone()));
        return r;
      }),
    );
  }
});

self.addEventListener('push', (e) => {
  // Un push sans contenu lisible ne doit pas laisser une notification vide :
  // mieux vaut une phrase générique que « site web » affiché par le système.
  let message = { titre: 'KlassAmy', texte: 'Niba t’attend !', url: '/' };
  try {
    if (e.data) message = { ...message, ...e.data.json() };
  } catch (err) {
    message.texte = e.data ? e.data.text() : message.texte;
  }

  e.waitUntil(
    self.registration.showNotification(message.titre, {
      body: message.texte,
      icon: '/icone-192.png',
      badge: '/icone-192.png',
      lang: 'fr',
      // Une étiquette par enfant : deux rappels du même soir se remplacent
      // au lieu de s'empiler.
      tag: message.tag || 'rappel',
      renotify: true,
      data: { url: message.url || '/' },
    }),
  );
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const cible = (e.notification.data && e.notification.data.url) || '/';
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((fenetres) => {
      // Si l'app est déjà ouverte, on l'amène au bon endroit plutôt que
      // d'ouvrir un deuxième onglet par-dessus.
      for (const f of fenetres) {
        if ('focus' in f) {
          f.navigate(cible).catch(() => {});
          return f.focus();
        }
      }
      return self.clients.openWindow(cible);
    }),
  );
});
