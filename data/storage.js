// NutriFlow V35 — Hybrid Storage (Sync localStorage + Persistent IndexedDB Mirror)
(function () {
  const DB_NAME = 'NutriFlowDB';
  const DB_VERSION = 1;
  const STORE_NAME = 'app_state';
  const STATE_RECORD_KEY = 'current_state_v28';

  function openDb() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') return reject(new Error('IndexedDB unavailable'));
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveToIndexedDB(stateObj) {
    try {
      const db = await openDb();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put({ schemaVersion: 28, updatedAt: Date.now(), data: stateObj }, STATE_RECORD_KEY);
        tx.oncomplete = () => { db.close(); resolve(true); };
        tx.onerror = () => { db.close(); reject(tx.error); };
      });
    } catch (_) {
      return false;
    }
  }

  async function loadFromIndexedDB() {
    try {
      const db = await openDb();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).get(STATE_RECORD_KEY);
        req.onsuccess = () => { db.close(); resolve(req.result ? req.result.data : null); };
        req.onerror = () => { db.close(); reject(req.error); };
      });
    } catch (_) {
      return null;
    }
  }

  window.NutriStorage = {
    saveToIndexedDB,
    loadFromIndexedDB
  };
})();
