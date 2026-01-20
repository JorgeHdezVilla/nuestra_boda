const INVITATION_DATA = {
  subtitle: "¡Nos casamos!",
  names: {
    bride: "Fabiola Perez de la Cruz",
    groom: "Jorge Hernández Villa",
  },
  date: "Miercoles 18 de Febrero, 2026",
  time: "12:00 PM",
  tagline: "Dos caminos, un solo destino 💍",
};

/* Divide nombre y apellidos para mejor jerarquía */
function formatName(fullName) {
  const parts = fullName.split(" ");
  const firstNames = parts.slice(0, 2).join(" ");
  const lastNames = parts.slice(2).join(" ");

  return `
    <span class="first-name">${firstNames}</span>
    <span class="last-name">${lastNames}</span>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("subtitle").textContent =
    INVITATION_DATA.subtitle;

  document.getElementById("brideName").innerHTML =
    formatName(INVITATION_DATA.names.bride);

  document.getElementById("groomName").innerHTML =
    formatName(INVITATION_DATA.names.groom);

  document.getElementById("weddingDate").textContent =
    INVITATION_DATA.date;

  document.getElementById("weddingTime").textContent =
    INVITATION_DATA.time;

  document.getElementById("tagline").textContent =
    INVITATION_DATA.tagline;
});