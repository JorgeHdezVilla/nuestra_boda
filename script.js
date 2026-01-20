// script.js

const INVITATION_DATA = {
  names: "María Fernanda González Pérez & José Alejandro Rodríguez Martínez",
  subtitle: "¡Nos casamos!",
  date: "Sábado 10 de Mayo, 2026",
  time: "5:00 PM",
  tagline: "Dos caminos, un solo destino 💍",
};

document.addEventListener("DOMContentLoaded", () => {
  const bindings = {
    coupleNames: "names",
    subtitle: "subtitle",
    weddingDate: "date",
    weddingTime: "time",
    tagline: "tagline",
  };

  Object.entries(bindings).forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (el && INVITATION_DATA[key]) {
      el.textContent = INVITATION_DATA[key];
    }
  });
});

// === AJUSTE OPCIONAL EN script.js PARA MEJOR LAYOUT DE NOMBRES ===
// Reemplaza SOLO la parte donde se setea coupleNames

const brideEl = document.querySelector(".person.bride");
const groomEl = document.querySelector(".person.groom");

if (INVITATION_DATA.names) {
  brideEl.textContent = INVITATION_DATA.names.bride;
  groomEl.textContent = INVITATION_DATA.names.groom;
}