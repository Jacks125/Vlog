const videoItems = document.querySelectorAll(".video-item");
const mainVideo = document.getElementById("mainVideo"); // <video id="mainVideo">
let currentIndex = 0;

// Changement de vidéo au clic
videoItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    const videoSrc = item.getAttribute("data-video");
    mainVideo.querySelector("source").src = videoSrc;
    mainVideo.load();
    mainVideo.play();
    resetProgress();
    currentIndex = index;
    setActiveProgress(item.querySelector(".progress"));
  });
});

// Synchroniser la barre avec la lecture réelle
mainVideo.addEventListener("timeupdate", () => {
  const progressBar = document.querySelector(".video-item.active .progress");
  if (progressBar) {
    const percent = (mainVideo.currentTime / mainVideo.duration) * 100;
    progressBar.style.width = percent + "%";
    if (percent >= 100) {
      nextVideo();
    }
  }
});

// Reset toutes les barres
function resetProgress() {
  document.querySelectorAll(".progress").forEach(bar => {
    bar.style.width = "0%";
  });
  document.querySelectorAll(".video-item").forEach(item => {
    item.classList.remove("active");
  });
}

// Activer la barre de progression pour l’élément courant
function setActiveProgress(bar) {
  resetProgress();
  bar.style.width = "0%";
  bar.parentElement.parentElement.classList.add("active");
}

// Passer automatiquement à la vidéo suivante
function nextVideo() {
  currentIndex = (currentIndex + 1) % videoItems.length;
  const nextItem = videoItems[currentIndex];
  const videoSrc = nextItem.getAttribute("data-video");
  mainVideo.querySelector("source").src = videoSrc;
  mainVideo.load();
  mainVideo.play();
  setActiveProgress(nextItem.querySelector(".progress"));
}

// Lancer la première vidéo avec progression
setActiveProgress(videoItems[0].querySelector(".progress"));
