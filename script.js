const overlay = document.getElementById("fullscreenOverlay");
const overlayImage = document.getElementById("overlayImage");
const closeBtn = document.querySelector(".close-btn");

document.querySelectorAll(".fullscreen-trigger").forEach(card => {
  card.addEventListener("click", () => {
    overlayImage.src = card.dataset.image;
    overlay.classList.add("show");
  });
});

closeBtn.addEventListener("click", () => {
  overlay.classList.remove("show");
});

overlay.addEventListener("click", e => {
  if (e.target === overlay) overlay.classList.remove("show");
});

const popup = document.getElementById("contactPopup");
document.getElementById("openContact").onclick = () => popup.classList.remove("hidden");
document.getElementById("closePopup").onclick = () => popup.classList.add("hidden");

document.querySelector('a[href="#kontak"]').addEventListener("click", () => {
  setTimeout(() => popup.classList.remove("hidden"), 300);
});

document.querySelectorAll(".social-links a").forEach(link => {
  link.addEventListener("click", e => e.stopPropagation());
});
