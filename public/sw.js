const CACHE_NAME = 'priceline-bingo-v1';
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});

self.addEventListener('sync', event => {
  if (event.tag === 'background-sync') {
    event.waitUntil(syncCompletions());
  }
});

async function syncCompletions() {
  const db = await openDB();
  const completions = await getAllPendingCompletions(db);
  
  for (const completion of completions) {
    try {
      await fetch('/api/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(completion)
      });
      await markCompletionSynced(db, completion.id);
    } catch (error) {
      console.error('Failed to sync completion:', error);
    }
  }
}

function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('BingoOfflineDB', 1);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
    request.onupgradeneeded = event => {
      const db = event.target.result;
      const store = db.createObjectStore('completions', { keyPath: 'id', autoIncrement: true });
      store.createIndex('synced', 'synced');
    };
  });
}

async function getAllPendingCompletions(db) {
  const transaction = db.transaction(['completions'], 'readonly');
  const store = transaction.objectStore('completions');
  const index = store.index('synced');
  return new Promise((resolve, reject) => {
    const request = index.getAll(false);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
  });
}

async function markCompletionSynced(db, id) {
  const transaction = db.transaction(['completions'], 'readwrite');
  const store = transaction.objectStore('completions');
  const completion = await new Promise((resolve, reject) => {
    const request = store.get(id);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
  });
  
  completion.synced = true;
  store.put(completion);
}