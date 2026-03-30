import { db } from "./firebase.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const id = new URLSearchParams(location.search).get("id");
const snap = await getDoc(doc(db, "productos", id));
const p = snap.data();

const div = document.getElementById("detalle");

div.innerHTML = `
<div class="detalle">
<h1>${p.nombre}</h1>
<img src="${p.imagen}">
<p class="precio">$${p.precio}</p>
<a class="btn" href="https://wa.me/549XXXXXXXXXX?text=Hola quiero ${p.nombre}">
Comprar por WhatsApp
</a>
</div>`;
