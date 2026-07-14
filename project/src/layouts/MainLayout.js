import { renderHeader, initHeaderDropdowns } from "../components/Header.js";
import { renderFooter } from "../components/Footer.js";
import { qs } from "../lib/dom.js";

/**
 * Dung khung sườn chung cua trang: header + vung noi dung + footer + floating buttons.
 * Tra ve cac container rong de tung page/component tu do vao noi dung dong.
 */
export function renderShell(rootEl) {
  rootEl.innerHTML = `
    ${renderHeader()}
    <main>
      <div id="heroSection"></div>

      <section class="section" id="menu">
        <h2 class="section__title">BEST SELLERS - TRÀ SỮA ĐẬM VỊ</h2>
        <div id="productGridSection"></div>
      </section>

      <section class="section section--tint" id="news">
        <h2 class="section__title">Tin tức &amp; Khuyến mãi</h2>
        <p class="section__subtitle">Tin tức &amp; Khuyến mãi của Phúc Long</p>
        <div id="newsGridSection"></div>
      </section>

      <section class="section" id="stores">
        <h2 class="section__title">Danh sách cửa hàng</h2>
        <p class="section__subtitle">Danh sách cửa hàng Phúc Long</p>
        <div id="storeSection"></div>
      </section>
    </main>
    ${renderFooter()}
    <div id="floatingSection"></div>
  `;

  initHeaderDropdowns(rootEl);

  return {
    heroContainer: qs("#heroSection", rootEl),
    productGridContainer: qs("#productGridSection", rootEl),
    newsGridContainer: qs("#newsGridSection", rootEl),
    storeContainer: qs("#storeSection", rootEl),
    floatingContainer: qs("#floatingSection", rootEl),
  };
}
