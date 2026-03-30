import { db } from "./firebase.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const cont = document.getElementById("productos");
const buscador = document.getElementById("buscador");

let lista = [];

const snap = await getDocs(collection(db, "productos"));

snap.forEach(doc => {
  lista.push({id: doc.id, ...doc.data()});
});

function render(data){
  cont.innerHTML = "";
  data.forEach(p => {
    cont.innerHTML += `
    <div class="card" onclick="location.href='producto.html?id=${p.id}'">
      <img src="${p.imagen}">
      <h3>${p.nombre}</h3>
      <p>$${p.precio}</p>
    </div>`;
  });
}

render(lista);

buscador.addEventListener("input", ()=>{
  const f = lista.filter(p => p.nombre.toLowerCase().includes(buscador.value.toLowerCase()));
  render(f);
});
