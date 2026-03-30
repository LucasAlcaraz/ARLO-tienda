import { db, auth } from "./firebase.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

signInWithEmailAndPassword(auth, "TU_MAIL", "TU_PASSWORD");

window.crear = async () => {
  await addDoc(collection(db, "productos"), {
    nombre: nombre.value,
    precio: precio.value,
    imagen: imagen.value
  });
  alert("Producto subido");
};
