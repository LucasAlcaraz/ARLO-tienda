import { db } from "./firebase.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const id = new URLSearchParams(location.search).get("id");
const snap = await getDoc(doc(db,"productos",id));
const p = snap.data();

detalle.innerHTML=`
<h1>${p.nombre}</h1>
<img src="${p.imagen}">
<p class="precio">$${p.precio}</p>
<a class="btn" href="https://wa.me/5491161685829?text=Hola quiero ${p.nombre}">Consultar</a>
`;
