import { iniciarIdioma } from "./idioma.js?v=72";
import { iniciarTema } from "./tema.js?v=72";
import { iniciarContratar } from "./contratar.js?v=3";

function actualizarAnio() {
  const anio = document.getElementById("anio-copyright");
  if (anio) anio.textContent = String(new Date().getFullYear());
}

actualizarAnio();
window.addEventListener("pageshow", actualizarAnio);

iniciarIdioma();
iniciarTema();
iniciarContratar();
