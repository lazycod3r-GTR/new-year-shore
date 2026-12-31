(() => {
  const scenes = [...document.querySelectorAll(".scene")];
  const dots = [...document.querySelectorAll(".dot")];
  const audio = document.getElementById("oceanAudio");
  const soundToggle = document.getElementById("soundToggle");
  const soundLabel = document.getElementById("soundLabel");
  const shellButton = document.getElementById("shellButton");
  const wishCard = document.getElementById("wishCard");
  let current = 0;

  function showPage(index) {
    if (index < 0 || index >= scenes.length) return;
    current = index;
    scenes.forEach((scene, i) => {
      const active = i === index;
      scene.classList.toggle("active", active);
      scene.hidden = !active;
      const video = scene.querySelector("video");
      if (video) {
        if (active) {
          video.load();
          const playAttempt = video.play();
          if (playAttempt && typeof playAttempt.catch === "function") playAttempt.catch(() => {});
        } else {
          video.pause();
        }
      }
    });
    dots.forEach((dot, i) => dot.classList.toggle("current", i === index));
    if (index !== 3) {
      wishCard.hidden = true;
      shellButton.hidden = false;
    }
  }

  document.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", () => showPage(Number(button.dataset.next)));
  });
  dots.forEach(dot => dot.addEventListener("click", () => showPage(Number(dot.dataset.page))));

  soundToggle.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
        soundToggle.setAttribute("aria-pressed", "true");
        soundLabel.textContent = "Sound on";
      } catch {
        soundLabel.textContent = "Add ocean.mp3";
      }
    } else {
      audio.pause();
      soundToggle.setAttribute("aria-pressed", "false");
      soundLabel.textContent = "Sound off";
    }
  });

  shellButton.addEventListener("click", () => {
    shellButton.hidden = true;
    wishCard.hidden = false;
  });
  document.getElementById("wishClose").addEventListener("click", () => {
    wishCard.hidden = true;
    shellButton.hidden = false;
  });
  document.getElementById("restartButton").addEventListener("click", () => {
    wishCard.hidden = true;
    shellButton.hidden = false;
    showPage(0);
  });

  showPage(0);
})();
