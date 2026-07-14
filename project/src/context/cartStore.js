/**
 * Store gio hang dang pub-sub don gian, dong vai tro nhu mot "context"
 * chia se trang thai gio hang cho nhieu component (floating cart, product card...).
 */

let count = 0;
const listeners = new Set();

function notify() {
  listeners.forEach((listener) => listener(count));
}

export function addItem() {
  count += 1;
  notify();
}

export function getCount() {
  return count;
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
