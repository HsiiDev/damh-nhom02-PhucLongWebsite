import { renderNewsCard } from "./NewsCard.js";

export function mountNewsGrid(container, newsList) {
  container.innerHTML = `<div class="news-grid">${newsList.map(renderNewsCard).join("")}</div>`;
}
