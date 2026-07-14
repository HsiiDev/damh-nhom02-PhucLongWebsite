export function formatVND(amount) {
  return amount.toLocaleString("vi-VN") + " ₫";
}

export function formatViews(count) {
  if (count > 999) {
    const rounded = count % 1000 === 0 ? (count / 1000).toFixed(0) : (count / 1000).toFixed(1);
    return `${rounded}k`;
  }
  return String(count);
}
