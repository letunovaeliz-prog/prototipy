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
