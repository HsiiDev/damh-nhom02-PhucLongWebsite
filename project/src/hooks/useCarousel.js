/**
 * Hook thuan JS quan ly trang thai + vong lap tu dong cua mot carousel.
 * @param {number} slideCount
 * @param {{interval?: number, onChange: (index: number) => void}} options
 */
export function useCarousel(slideCount, { interval = 4500, onChange }) {
  let index = 0;
  let timer = null;

  function goTo(nextIndex) {
    index = ((nextIndex % slideCount) + slideCount) % slideCount;
    onChange(index);
  }

  function next() {
    goTo(index + 1);
  }

  function start() {
    stop();
    timer = setInterval(next, interval);
  }

  function stop() {
    clearInterval(timer);
  }

  return {
    get index() {
      return index;
    },
    goTo(i) {
      goTo(i);
      start();
    },
    start,
    stop,
  };
}
