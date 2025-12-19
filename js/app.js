const audio = document.getElementById("audio");
const bgAudio = document.getElementById("bgAudio");
const playBtn = document.getElementById("playBtn");
const progress = document.getElementById("progress");

// Ana ses başlat / durdur
playBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    playBtn.textContent = "⏸ Durdur";
  } else {
    audio.pause();
    playBtn.textContent = "▶ Başlat";
  }
});

// Progress güncelle
audio.addEventListener("timeupdate", () => {
  if (!isNaN(audio.duration)) {
    progress.value = (audio.currentTime / audio.duration) * 100;
  }
});

// Progress ile sarma
progress.addEventListener("input", () => {
  if (!isNaN(audio.duration)) {
    audio.currentTime = (progress.value / 100) * audio.duration;
  }
});

// Bittiğinde sıfırla
audio.addEventListener("ended", () => {
  playBtn.textContent = "▶ Başlat";
  progress.value = 0;
});

// Arka plan sesi (ilk etkileşimde aç)
function enableBgAudio() {
  bgAudio.muted = false;
  bgAudio.volume = 0.2;
  bgAudio.play().catch(() => {});
  document.removeEventListener("click", enableBgAudio);
  document.removeEventListener("touchstart", enableBgAudio);
}

document.addEventListener("click", enableBgAudio);
document.addEventListener("touchstart", enableBgAudio);