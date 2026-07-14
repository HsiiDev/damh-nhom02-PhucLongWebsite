import { useCarousel } from "../hooks/useCarousel.js";
import { qs, qsa } from "../lib/dom.js";

function renderSlide(slide, index) {
  const img = `<img src="${slide.image}" alt="${slide.alt}" />`;
  return `
    <div class="hero__slide" data-index="${index}">
      ${slide.link ? `<a href="${slide.link}">${img}</a>` : img}
    </div>
  `;
}

export function mountHero(container, slides) {
  container.innerHTML = `
    <section class="hero">
      <div class="hero__slides">${slides.map(renderSlide).join("")}</div>
      <div class="hero__dots">
        ${slides.map((_, i) => `<button class="hero__dot" data-index="${i}" aria-label="Slide ${i + 1}"></button>`).join("")}
      </div>
    </section>
  `;

  const slideEls = qsa(".hero__slide", container);
  const dotEls = qsa(".hero__dot", container);

  function applyActive(index) {
    slideEls.forEach((slideEl, i) => slideEl.classList.toggle("is-active", i === index));
    dotEls.forEach((dotEl, i) => dotEl.classList.toggle("is-active", i === index));
  }

  const carousel = useCarousel(slides.length, { onChange: applyActive });

  dotEls.forEach((dotEl) => {
    dotEl.addEventListener("click", () => carousel.goTo(Number(dotEl.dataset.index)));
  });

  applyActive(0);
  carousel.start();
}
