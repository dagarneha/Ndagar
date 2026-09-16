(function () {
  "use strict";

  const TITLES = [
    { title: "Signal Red", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80" },
    { title: "After Credits", image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&q=80" },
    { title: "Cold Open", image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80" },
    { title: "Frame Rate", image: "https://images.unsplash.com/photo-1594908900066-3f47337549aa?w=800&q=80" },
    { title: "Binge Mode", image: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=800&q=80" },
    { title: "Night Circuit", image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800&q=80" },
    { title: "Soft Cut", image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&q=80" },
    { title: "Static Room", image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80" },
  ];

  function cardMarkup(item) {
    return `
      <article class="card">
        <img class="card-art" src="${item.image}" alt="" loading="lazy" width="800" height="450" />
        <span class="card-label">${item.title}</span>
      </article>
    `;
  }

  document.querySelectorAll("[data-row]").forEach((row, index) => {
    const track = row.querySelector("[data-track]");
    if (!track) return;

    const rotated = TITLES.slice(index).concat(TITLES.slice(0, index));
    track.innerHTML = rotated.map(cardMarkup).join("");

    const prev = row.querySelector("[data-prev]");
    const next = row.querySelector("[data-next]");
    const step = () => Math.max(track.clientWidth * 0.8, 240);

    prev?.addEventListener("click", () => {
      track.scrollBy({ left: -step(), behavior: "smooth" });
    });
    next?.addEventListener("click", () => {
      track.scrollBy({ left: step(), behavior: "smooth" });
    });
  });

  const topBar = document.querySelector("[data-top-bar]");
  function updateTopBar() {
    if (!topBar) return;
    topBar.classList.toggle("is-solid", window.scrollY > 40);
  }
  window.addEventListener("scroll", updateTopBar, { passive: true });
  updateTopBar();
})();
