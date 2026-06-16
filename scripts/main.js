const futureLinks = document.querySelectorAll("[data-future-link]");

futureLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    link.classList.add("is-pending");
    link.textContent = "Proximamente";

    window.setTimeout(() => {
      link.classList.remove("is-pending");
      link.textContent = "Ver proyectos";
    }, 1800);
  });
});

const revealItems = document.querySelectorAll(".process-list li, .card");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 },
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const plansCarousel = document.querySelector("[data-plans-carousel]");
const planCards = plansCarousel ? Array.from(plansCarousel.querySelectorAll(".card")) : [];
const planDots = Array.from(document.querySelectorAll("[data-plan-dot]"));
const planPrevious = document.querySelector("[data-plan-prev]");
const planNext = document.querySelector("[data-plan-next]");
let activePlanIndex = 0;

const setActivePlan = (index) => {
  if (!planCards.length) return;

  activePlanIndex = Math.max(0, Math.min(index, planCards.length - 1));
  planDots.forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === activePlanIndex);
  });
};

const scrollToPlan = (index) => {
  if (!plansCarousel || !planCards.length) return;

  setActivePlan(index);
  const card = planCards[activePlanIndex];
  const offset = card.offsetLeft - (plansCarousel.clientWidth - card.clientWidth) / 2;

  plansCarousel.scrollTo({
    left: offset,
    behavior: "smooth",
  });
};

if (plansCarousel && planCards.length) {
  planDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      scrollToPlan(Number(dot.dataset.planDot));
    });
  });

  planPrevious?.addEventListener("click", () => {
    scrollToPlan(activePlanIndex - 1);
  });

  planNext?.addEventListener("click", () => {
    scrollToPlan(activePlanIndex + 1);
  });

  plansCarousel.addEventListener(
    "scroll",
    () => {
      const carouselCenter = plansCarousel.scrollLeft + plansCarousel.clientWidth / 2;
      const closestIndex = planCards.reduce((closest, card, index) => {
        const cardCenter = card.offsetLeft + card.clientWidth / 2;
        const closestCenter = planCards[closest].offsetLeft + planCards[closest].clientWidth / 2;

        return Math.abs(cardCenter - carouselCenter) < Math.abs(closestCenter - carouselCenter)
          ? index
          : closest;
      }, 0);

      setActivePlan(closestIndex);
    },
    { passive: true },
  );
}
