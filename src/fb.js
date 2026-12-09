import { initializeApp } from 'firebase/app';
import { initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, sendPasswordResetEmail } from 'firebase/auth';
import { initializeFirestore, doc, getDoc, setDoc, updateDoc, deleteDoc, collection, onSnapshot, query, orderBy, limit } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDd3VXMA0P9uk9ZuCzstjb4s4x4qp7xWgk",
  authDomain: "monkemayhem-1bcbb.firebaseapp.com",
  projectId: "monkemayhem-1bcbb",
  storageBucket: "monkemayhem-1bcbb.firebasestorage.app",
  messagingSenderId: "679555123346",
  appId: "1:679555123346:web:721ec854615bf4e7463e4b"
};

export const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] });
const fs = initializeFirestore(app, { ignoreUndefinedProperties: true, experimentalAutoDetectLongPolling: true });
export { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, sendPasswordResetEmail };

/* Same small API the game used before: db.doc(path).get/set/update/delete, db.collection(name).onSnapshot */
const wrap = s => ({ exists: s.exists(), id: s.id, data: () => s.data() });
export const fdb = {
  doc: p => { const r = doc(fs, p); return { get: async () => wrap(await getDoc(r)), set: v => setDoc(r, v), update: v => updateDoc(r, v), delete: () => deleteDoc(r) }; },
  collection: name => ({
    onSnapshot: (cb, err) => onSnapshot(collection(fs, name), s => cb({ docs: s.docs.map(d => ({ id: d.id, data: () => d.data() })), metadata: s.metadata }), err)
  })
};

/* Live presence + chat for the Hangout, kept in Firestore */
export function makeRoom(getMe) {
  let state = null, peersCb = null, lastDocs = [];
  const start = Date.now();
  const push = () => { const me = getMe(); if (!me || !state) return; setDoc(doc(fs, 'presence/' + me), { ...state, uid: me, at: Date.now() }).catch(() => {}); };
  setInterval(push, 25000);
  const emitPeers = () => { if (!peersCb) return; const now = Date.now(); peersCb(lastDocs.filter(d => d.at > now - 70000).map(d => ({ presence: d }))); };
  setInterval(emitPeers, 20000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') push(); });
  return {
    presence(st) { state = { ...st }; push(); },
    onPeers(fn) {
      peersCb = fn;
      onSnapshot(collection(fs, 'presence'), s => { lastDocs = s.docs.map(d => d.data()); emitPeers(); }, () => {});
    },
    emit(topic, data) {
      if (topic !== 'say') return;
      const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
      return setDoc(doc(fs, 'chat/' + id), { uid: data.uid, text: String(data.text).slice(0, 200), at: Date.now() });
    },
    on(topic, fn) {
      if (topic !== 'say') return;
      onSnapshot(query(collection(fs, 'chat'), orderBy('at', 'desc'), limit(40)), s => {
        for (const ch of s.docChanges()) { if (ch.type !== 'added') continue; const d = ch.doc.data(); if (d.at > start - 2000) fn(d); }
      }, () => {});
    }
  };
}
