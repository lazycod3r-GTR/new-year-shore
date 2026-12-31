(() => {
  const scenes = [...document.querySelectorAll(".scene")];
  const audio = document.getElementById("oceanAudio");
  const soundToggle = document.getElementById("soundToggle");
  const soundLabel = document.getElementById("soundLabel");
  const shellButton = document.getElementById("shellButton");
  const wishCard = document.getElementById("wishCard");
  const prevButton = document.getElementById("prevPage");
  const nextButton = document.getElementById("nextPage");
  const pageCount = document.getElementById("pageCount");
  let current = 0;
  let wishTimer = null;

  function showWish() {
    clearTimeout(wishTimer);
    shellButton.hidden = true;
    wishCard.hidden = false;
  }

  function showPage(index) {
    if (index < 0 || index >= scenes.length) return;
    current = index;
    clearTimeout(wishTimer);

    scenes.forEach((scene, i) => {
      const active = i === index;
      scene.classList.toggle("active", active);
      scene.hidden = !active;
      const video = scene.querySelector("video");
      if (video) {
        if (active) {
          video.load();
          const attempt = video.play();
          if (attempt && typeof attempt.catch === "function") attempt.catch(() => {});
        } else {
          video.pause();
        }
      }
    });

    prevButton.disabled = index === 0;
    pageCount.textContent = `${index + 1} / ${scenes.length}`;
    nextButton.disabled = index === scenes.length - 1;
    nextButton.textContent = index === 0 ? "step into the dawn →" :
      index === scenes.length - 2 ? "just one more thing... →" : "Next →";

    if (index === 3) {
      wishCard.hidden = true;
      shellButton.hidden = false;
      wishTimer = setTimeout(showWish, 2000);
    } else {
      wishCard.hidden = true;
      shellButton.hidden = false;
    }
  }

  document.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", () => showPage(Number(button.dataset.next)));
  });

  prevButton.addEventListener("click", () => showPage(current - 1));
  nextButton.addEventListener("click", () => showPage(current + 1));

  document.addEventListener("keydown", event => {
    if (event.key === "ArrowRight" && current < scenes.length - 1) showPage(current + 1);
    if (event.key === "ArrowLeft" && current > 0) showPage(current - 1);
  });

  soundToggle.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
        soundToggle.setAttribute("aria-pressed", "true");
        soundLabel.textContent = "Sound on";
      } catch {
        soundLabel.textContent = "Audio unavailable";
      }
    } else {
      audio.pause();
      soundToggle.setAttribute("aria-pressed", "false");
      soundLabel.textContent = "Sound off";
    }
  });

  shellButton.addEventListener("click", showWish);

  document.getElementById("wishClose").addEventListener("click", () => {
    clearTimeout(wishTimer);
    wishCard.hidden = true;
    shellButton.hidden = false;
  });

  showPage(0);
})();
