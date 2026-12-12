const CACHE_NAME = 'nutriflow-v36-1';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './apple-touch-icon.png',
  './apple-touch-icon-167.png',
  './apple-touch-icon-152.png',
  './icon-192.png',
  './icon-512.png',
  './favicon-32.png',
  './assets/app.css',
  './assets/app.js',
  './assets/vendor/chart.umd.min.js',
  './data/storage.js',
  './data/ingredients.js',
  './data/recipes.js',
  './data/encyclopedia.js',
  './assets/dishes/almondPancake.webp',
  './assets/dishes/avocadoToastEgg.webp',
  './assets/dishes/bambooTofuSoup.webp',
  './assets/dishes/bananaPeanut.webp',
  './assets/dishes/banhBeoHue.webp',
  './assets/dishes/banhCuon.webp',
  './assets/dishes/banhMiEgg.webp',
  './assets/dishes/blackBeanPumpkin.webp',
  './assets/dishes/boiledCornEgg.webp',
  './assets/dishes/boiledPorkGinger.webp',
  './assets/dishes/boLucLac.webp',
  './assets/dishes/breakfastSalad.webp',
  './assets/dishes/bunBoHue.webp',
  './assets/dishes/bunChaGrilled.webp',
  './assets/dishes/bunDau.webp',
  './assets/dishes/bunMocDocMung.webp',
  './assets/dishes/bunRieuCua.webp',
  './assets/dishes/bunTronNamBo.webp',
  './assets/dishes/caKhoTo.webp',
  './assets/dishes/canhCuaRauDay.webp',
  './assets/dishes/canhSoup.webp',
  './assets/dishes/caoLau.webp',
  './assets/dishes/cheHatSen.webp',
  './assets/dishes/chickpeaCurry.webp',
  './assets/dishes/coconutNutsDrink.webp',
  './assets/dishes/coffeeTea.webp',
  './assets/dishes/comChayThapCam.webp',
  './assets/dishes/comHenHue.webp',
  './assets/dishes/comTamSuon.webp',
  './assets/dishes/cottageCheeseBerries.webp',
  './assets/dishes/duckBreastOrange.webp',
  './assets/dishes/eggOmeletteTofu.webp',
  './assets/dishes/fruitYogurtNuts.webp',
  './assets/dishes/gaLuocLaChanh.webp',
  './assets/dishes/goiGaSalad.webp',
  './assets/dishes/huTieuMien.webp',
  './assets/dishes/ketoEggAvocado.webp',
  './assets/dishes/ketoPorkBelly.webp',
  './assets/dishes/khoQuaHam.webp',
  './assets/dishes/lauHaiSan.webp',
  './assets/dishes/liverHeartStirFry.webp',
  './assets/dishes/mackerelTomato.webp',
  './assets/dishes/mashedAvocadoNuts.webp',
  './assets/dishes/mienGaMangKho.webp',
  './assets/dishes/miQuang.webp',
  './assets/dishes/oatmealPorridge.webp',
  './assets/dishes/pantryFresh.webp',
  './assets/dishes/pastaBeef.webp',
  './assets/dishes/phoBeef.webp',
  './assets/dishes/phoGa.webp',
  './assets/dishes/plateMain.webp',
  './assets/dishes/pokeBowlSalmon.webp',
  './assets/dishes/porkBeefBraised.webp',
  './assets/dishes/porridgeChao.webp',
  './assets/dishes/salmonFish.webp',
  './assets/dishes/shrimpSeafood.webp',
  './assets/dishes/silkenTofuSteamed.webp',
  './assets/dishes/smoothieChia.webp',
  './assets/dishes/soupNoodle.webp',
  './assets/dishes/springRollSalad.webp',
  './assets/dishes/steamedFishGinger.webp',
  './assets/dishes/stirFryVeggies.webp',
  './assets/dishes/sweetPotatoSnack.webp',
  './assets/dishes/tempehLemongrass.webp',
  './assets/dishes/tofuBlackPepper.webp',
  './assets/dishes/tofuVegan.webp',
  './assets/dishes/tropicalFruitBowl.webp',
  './assets/dishes/xoiDauXanh.webp'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);

  // Cache-First for immutable dish artwork & app icons
  if (url.origin === self.location.origin && (url.pathname.includes('/assets/dishes/') || /\.(png|webp|svg|ico)$/i.test(url.pathname))) {
    e.respondWith(
      caches.match(e.request).then(cached => {
        if (cached) return cached;
        return fetch(e.request).then(resp => {
          if (resp && resp.status === 200) {
            const cl = resp.clone();
            caches.open(CACHE_NAME).then(c => c.put(e.request, cl)).catch(() => {});
          }
          return resp;
        }).catch(() => Response.error());
      })
    );
    return;
  }

  // Stale-While-Revalidate for same-origin App Shell, JS, CSS & Nutrition Data
  if (url.origin === self.location.origin) {
    e.respondWith(
      caches.match(e.request).then(cached => {
        const networkPromise = fetch(e.request).then(resp => {
          if (resp && resp.status === 200) {
            const cl = resp.clone();
            caches.open(CACHE_NAME).then(c => c.put(e.request, cl)).catch(() => {});
          }
          return resp;
        }).catch(() => null);

        if (cached) {
          e.waitUntil(networkPromise);
          return cached;
        }
        return networkPromise.then(resp => {
          if (resp) return resp;
          if (e.request.mode === 'navigate') return caches.match('./index.html');
          return Response.error();
        });
      })
    );
    return;
  }

  // External optional assets (e.g. Google Fonts): network with silent cache fallback
  e.respondWith(
    fetch(e.request).then(resp => {
      if (resp && (resp.status === 200 || resp.type === 'opaque')) {
        const cl = resp.clone();
        caches.open(CACHE_NAME).then(c => c.put(e.request, cl)).catch(() => {});
      }
      return resp;
    }).catch(() => caches.match(e.request).then(c => c || Response.error()))
  );
});
