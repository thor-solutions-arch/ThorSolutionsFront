// ===== PARALLAX BLOBS =====

if (typeof window !== "undefined") {
  const blobs = document.querySelectorAll(".blob");

  document.addEventListener("mousemove", (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    blobs.forEach((blob, index) => {
      const speed = (index + 1) * 35;

      const moveX = (x - 0.5) * speed;
      const moveY = (y - 0.5) * speed;

      blob.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
  });

  // REVEAL ON SCROLL

  const cards = document.querySelectorAll(".card");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.animate(
            [
              {
                opacity: 0,
                transform: "translateY(40px)",
              },
              {
                opacity: 1,
                transform: "translateY(0)",
              },
            ],
            {
              duration: 800,
              easing: "ease-out",
              fill: "forwards",
            },
          );
        }
      });
    },
    {
      threshold: 0.15,
    },
  );

  cards.forEach((card) => observer.observe(card));
}

// ===== CLOUDFLARE WORKER =====

export default {
  async fetch(request, env) {
    return await env.ASSETS.fetch(request);
  },
};
