import { auth, db } from "./firebase.js";
import { signInWithEmailAndPassword, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

window.login = async () => {
  try {
    await signInWithEmailAndPassword(auth, email.value, pass.value);
  } catch(e){
    alert("Error login");
  }
};

onAuthStateChanged(auth, (user)=>{
  if(user){
    login.style.display = "none";
    panel.style.display = "block";
  }
});

window.crear = async () => {
  await addDoc(collection(db, "productos"), {
    nombre: nombre.value,
    precio: precio.value,
    imagen: imagen.value
  });
  alert("Producto subido");
};