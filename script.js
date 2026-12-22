const celebrateButton = document.querySelector("#celebrate-button");
const feedback = document.querySelector("#button-feedback");
const confettiLayer = document.querySelector("#confetti-layer");
const confettiColors = ["#f2a9c9", "#d8c5ff", "#f6d89a", "#a8d8cc", "#ffffff"];

celebrateButton.addEventListener("click", () => {
  feedback.textContent = "Mais um abraço apertado e muitos desejos lindos pra você! ✨";

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  for (let index = 0; index < 45; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor =
      confettiColors[Math.floor(Math.random() * confettiColors.length)];
    piece.style.animationDelay = `${Math.random() * 0.7}s`;
    piece.style.animationDuration = `${1.7 + Math.random() * 1.5}s`;
    confettiLayer.append(piece);
    piece.addEventListener("animationend", () => piece.remove(), { once: true });
  }
});
