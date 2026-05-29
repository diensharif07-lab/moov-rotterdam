// MOOV Firebase init — shared by signup.html, login.html, app.html.
// One-time setup: create a Firebase project (free Spark plan), enable
// Email/Password auth, create a Firestore database (europe-west region),
// then paste your project's web-app config object into `firebaseConfig`
// below and remove the throw.
//
// Get the config snippet from:
//   Firebase console → Project settings → "Your apps" → Web app → SDK setup

import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js';
import { getAuth }       from 'https://www.gstatic.com/firebasejs/10.13.2/firebase-auth.js';
import { getFirestore }  from 'https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js';

const firebaseConfig = {
  apiKey: 'AIzaSyBZ4joX6g96QOq5R0M5SHMnZ1eUIgsxUP8',
  authDomain: 'moovrotterdam.firebaseapp.com',
  projectId: 'moovrotterdam',
  storageBucket: 'moovrotterdam.firebasestorage.app',
  messagingSenderId: '180667135191',
  appId: '1:180667135191:web:b5d7d08bfd31690695ac92',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db   = getFirestore(app);
