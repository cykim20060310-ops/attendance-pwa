// =========================================================
// Service Worker - 기본 오프라인 캐싱
// 정적 자산(HTML/CSS/JS/아이콘)을 캐싱하여 오프라인에서도 앱 셸이 뜨도록 함
// (Supabase 데이터 통신은 온라인 필요 - 추후 필요시 백그라운드 동기화 확장 가능)
// =========================================================
const CACHE_NAME = 'church-attendance-v1';
const APP_SHELL = [
  './index.html',
  './css/base.css',
  './css/components.css',
  './css/pages.css',
  './manifest.json',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// 네트워크 우선, 실패 시 캐시 fallback (Supabase API 요청은 캐싱하지 않음)
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.origin.includes('supabase.co')) return; // API 요청은 SW 개입 X

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const clone = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
