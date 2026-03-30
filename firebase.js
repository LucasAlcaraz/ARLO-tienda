import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAp9y9Ve0mMwg5v2inBeIjaObUuUmNNQRQ",
  authDomain: "arlo-tienda.firebaseapp.com",
  projectId: "arlo-tienda",
  storageBucket: "arlo-tienda.firebasestorage.app",
  messagingSenderId: "450135459278",
  appId: "1:450135459278:web:481a2de3a04c03abe3579f"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
