import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: 'AIzaSyCVH7b7C_HsFm2vlCA_Wz_TS_Q6fgJiynw',
  authDomain: 'to-do-app-2fb7c.firebaseapp.com',
  databaseURL: 'https://to-do-app-2fb7c-default-rtdb.firebaseio.com',
  projectId: 'to-do-app-2fb7c',
  storageBucket: 'to-do-app-2fb7c.firebasestorage.app',
  messagingSenderId: '128431910225',
  appId: '1:128431910225:web:e1a5f52831a25353cbb770',
  measurementId: 'G-ECEHX9WC27',
};

export const firebaseApp = initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
export const db = getDatabase(firebaseApp);