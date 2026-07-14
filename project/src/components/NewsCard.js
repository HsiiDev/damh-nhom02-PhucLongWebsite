import { formatViews } from "../utils/format.js";

const EYE_ICON =
  '<svg viewBox="0 0 24 24"><path d="M12 5c-7 0-11 7-11 7s4 7 11 7 11-7 11-7-4-7-11-7m0 12a5 5 0 1 1 5-5 5 5 0 0 1-5 5m0-8a3 3 0 1 0 3 3 3 3 0 0 0-3-3"/></svg>';

export function renderNewsCard(newsItem) {
  return `
    <article class="news-card">
      <div class="news-card__image" style="background-image: url('${newsItem.image}')"></div>
      <div class="news-card__body">
        <span class="news-card__views">${EYE_ICON}${formatViews(newsItem.views)}</span>
        <h3 class="news-card__title">${newsItem.title}</h3>
      </div>
    </article>
  `;
}
