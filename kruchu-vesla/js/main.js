const mobileMenu = document.querySelector(".mobile-nav");
const menuSummary = mobileMenu?.querySelector("summary");

mobileMenu?.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu.open) {
    mobileMenu.open = false;
    menuSummary.focus();
  }
});

mobileMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.open = false;
  });
});

const programStatus = document.querySelector(".selected-program");
const programEmail = document.querySelector("[data-program-email]");
const programName = new URLSearchParams(window.location.search).get("program");
const programLinks = [...document.querySelectorAll("[data-program]")];

if (programStatus && programEmail && programLinks.some((link) => link.dataset.program === programName)) {
  programStatus.textContent = "Вы выбрали: " + programName;
  programStatus.hidden = false;
  programEmail.search = "?subject=" + encodeURIComponent(programName);
}

const schoolSteps = document.querySelectorAll("[data-reveal-steps] > li");

if (schoolSteps.length && "IntersectionObserver" in window && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (isIntersecting) {
        target.classList.remove("reveal-step-pending");
        reveal.unobserve(target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.18 });

  const offscreenSteps = Array.from(schoolSteps).filter((step) => step.getBoundingClientRect().top >= innerHeight);
  offscreenSteps.forEach((step) => {
    step.classList.add("reveal-step", "reveal-step-pending");
    reveal.observe(step);
  });
}

const bookingTrigger = document.querySelector("[data-booking-trigger]");
const bookingDialog = document.querySelector("#first-stroke-booking");

if (bookingTrigger && bookingDialog && typeof bookingDialog.showModal === "function") {
  bookingTrigger.addEventListener("click", (event) => {
    event.preventDefault();
    bookingDialog.showModal();
  });

  bookingDialog.querySelector("[data-booking-close]").addEventListener("click", () => bookingDialog.close());

  bookingDialog.querySelector("form").addEventListener("submit", (event) => {
    event.preventDefault();
    bookingDialog.querySelector("[data-booking-status]").textContent =
      "Поля заполнены. Отправка заявки будет доступна после подключения формы.";
  });

  bookingDialog.addEventListener("close", () => bookingTrigger.focus());
}

document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const track = carousel.querySelector("[data-carousel-track]");
  const controls = carousel.querySelector("[data-carousel-controls]");
  const prev = carousel.querySelector("[data-carousel-prev]");
  const next = carousel.querySelector("[data-carousel-next]");
  const count = carousel.querySelector("[data-carousel-count]");
  const slides = [...track.children];

  function updateCarousel() {
    const trackBounds = track.getBoundingClientRect();
    const visible = slides.map((slide, index) => {
      const bounds = slide.getBoundingClientRect();
      const overlap = Math.min(bounds.right, trackBounds.right) - Math.max(bounds.left, trackBounds.left);
      return overlap >= bounds.width * 0.5 ? index + 1 : null;
    }).filter(Boolean);

    controls.hidden = track.scrollWidth <= track.clientWidth + 1;
    prev.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
    if (visible.length) {
      count.textContent = (visible.length > 1 ? visible[0] + "–" + visible.at(-1) : visible[0]) + " / " + slides.length;
    }
  }

  function move(direction) {
    if (slides.length < 2) return;
    const distance = slides[1].offsetLeft - slides[0].offsetLeft;
    const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    track.scrollBy({ left: direction * distance, behavior });
  }

  prev.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  track.addEventListener("scroll", updateCarousel, { passive: true });
  if ("ResizeObserver" in window) {
    new ResizeObserver(updateCarousel).observe(track);
  }
  updateCarousel();
});

const activityVideos = document.querySelectorAll("[data-activity-video]");
if (activityVideos.length && "IntersectionObserver" in window &&
    matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const videoObserver = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) {
        target.play().catch(() => {});
      } else {
        target.pause();
      }
    }
  }, { threshold: 0.5 });

  activityVideos.forEach((video) => videoObserver.observe(video));
}
