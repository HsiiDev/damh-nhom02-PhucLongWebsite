import { renderProductCard } from "./ProductCard.js";
import { useToggle } from "../hooks/useToggle.js";
import { qs, qsa } from "../lib/dom.js";

const INITIAL_COUNT = 5;

export function mountProductGrid(container, products, { onOrder }) {
  container.innerHTML = `
    <div class="product-grid" id="productGrid"></div>
    <div class="section__more" id="productGridMore"></div>
  `;

  const gridEl = qs("#productGrid", container);
  const moreWrapEl = qs("#productGridMore", container);
  const remaining = products.length - INITIAL_COUNT;

  function renderGrid(showAll) {
    const list = showAll ? products : products.slice(0, INITIAL_COUNT);
    gridEl.innerHTML = list.map(renderProductCard).join("");
    qsa(".btn-order", gridEl).forEach((btn) => {
      btn.addEventListener("click", () => onOrder(Number(btn.dataset.id)));
    });
  }

  function renderMoreButton(showAll) {
    if (remaining <= 0) {
      moreWrapEl.innerHTML = "";
      return;
    }
    moreWrapEl.innerHTML = `
      <button class="link-btn" id="toggleProductsBtn">
        <span>
          ${showAll ? "Thu gọn" : `Xem thêm <strong>${remaining}</strong> sản phẩm BEST SELLERS - TRÀ SỮA ĐẬM VỊ`}
        </span>
        <svg viewBox="0 0 24 24" class="chevron ${showAll ? "is-open" : ""}"><path d="M7 10l5 5 5-5z"/></svg>
      </button>
    `;
    qs("#toggleProductsBtn", moreWrapEl).addEventListener("click", () => toggle.toggle());
  }

  const toggle = useToggle(false, (showAll) => {
    renderGrid(showAll);
    renderMoreButton(showAll);
  });

  renderGrid(false);
  renderMoreButton(false);
}
