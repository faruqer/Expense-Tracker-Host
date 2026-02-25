function scrollToVideo() {
  document.getElementById("video")
  .scrollIntoView({ behavior: "smooth" });
}

function openModal(img) {
  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("modalImg");
  modalImg.src = img.src;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal(event) {
  const modal = document.getElementById("modal");
  if (!event || event.target === modal || event.target.id === "closeBtn") {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeModal();
  }
});

const demoVideo = document.getElementById("demoVideo");

if (demoVideo && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.65) {
        demoVideo.play().catch(function () {
          demoVideo.muted = true;
          demoVideo.play().catch(function () {});
        });
      } else if (!entry.isIntersecting) {
        demoVideo.pause();
      }
    });
  }, {
    threshold: [0.4, 0.65]
  });

  observer.observe(demoVideo);
}