const PIN_ICON = '<svg viewBox="0 0 24 24"><path d="M12 2 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5z"/></svg>';
const DIRECTION_ICON =
  '<svg viewBox="0 0 24 24"><path d="M21.71 11.29l-9-9a1 1 0 0 0-1.42 0l-9 9a1 1 0 0 0 0 1.42l9 9a1 1 0 0 0 1.42 0l9-9a1 1 0 0 0 0-1.42M14 14.5V12h-4v3H8v-4a1 1 0 0 1 1-1h5V7.5l3.5 3.5z"/></svg>';

export function renderStoreItem(store) {
  return `
    <div class="store-item">
      <div class="store-item__avatar">${PIN_ICON}</div>
      <div class="store-item__body">
        <span class="store-item__status">Đang cập nhật</span>
        <h4 class="store-item__name">${store.code}</h4>
        <p><span class="label">Địa chỉ:</span> ${store.address}</p>
        <p><span class="label">Số điện thoại:</span> ${store.phone}</p>
        <p><span class="label">Giờ hoạt động:</span> ${store.hours}</p>
        <p><span class="label">Trạng thái hoạt động:</span> ${store.status}</p>
        <button class="btn-direction">${DIRECTION_ICON}Chỉ đường</button>
      </div>
    </div>
  `;
}
