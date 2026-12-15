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
