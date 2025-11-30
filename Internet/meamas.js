const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const questionContainer = document.getElementById("questionContainer");

const modal = document.getElementById("modal");
const closeBtn = document.querySelector(".close");

// Evento botón "Sí" → abre modal
yesBtn.addEventListener("click", () => {
  modal.style.display = "block";
});

// Evento botón "No" → huye
noBtn.addEventListener("mouseover", () => {
  const containerRect = questionContainer.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const newLeft = Math.random() * (containerRect.width - btnRect.width);
  const newTop = Math.random() * (containerRect.height - btnRect.height);

  noBtn.style.left = `${newLeft}px`;
  noBtn.style.top = `${newTop}px`;
});

// Evento cerrar modal
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// Cerrar modal si clickeás afuera
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
