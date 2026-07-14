import { renderStoreMap } from "./StoreMap.js";
import { renderStoreItem } from "./StoreItem.js";

const SEARCH_ICON =
  '<svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 1 0-.7.7l.27.28v.79l5 4.99L20.49 19zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14z"/></svg>';
const LOCATE_ICON =
  '<svg viewBox="0 0 24 24"><path d="M12 8a4 4 0 1 0 4 4 4 4 0 0 0-4-4m8.94 3a9 9 0 0 0-7.94-7.94V1h-2v2.06A9 9 0 0 0 3.06 11H1v2h2.06A9 9 0 0 0 11 20.94V23h2v-2.06A9 9 0 0 0 20.94 13H23v-2zm-8.94 7a7 7 0 1 1 7-7 7 7 0 0 1-7 7"/></svg>';

export function mountStoreSection(container, stores) {
  container.innerHTML = `
    <div class="store-layout">
      ${renderStoreMap()}
      <div class="store-panel">
        <div class="store-search">
          ${SEARCH_ICON}
          <input type="text" placeholder="Tìm kiếm cửa hàng Phúc Long" />
        </div>

        <p class="store-panel__label">Tìm kiếm theo khu vực</p>
        <div class="store-filters">
          <select><option>Tỉnh thành</option></select>
          <select><option>Quận huyện</option></select>
          <select><option>Phường xã</option></select>
        </div>

        <button class="locate-btn">${LOCATE_ICON}Vị trí hiện tại của quý khách</button>

        <h3 class="store-panel__heading">Danh sách cửa hàng</h3>
        <div class="store-list">${stores.map(renderStoreItem).join("")}</div>
      </div>
    </div>
  `;
}
