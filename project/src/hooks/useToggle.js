/**
 * Hook thuan JS quan ly mot gia tri boolean bat/tat, kem callback khi doi.
 * @param {boolean} initial
 * @param {(value: boolean) => void} onChange
 */
export function useToggle(initial = false, onChange) {
  let value = initial;

  function toggle() {
    value = !value;
    onChange(value);
    return value;
  }

  return {
    get value() {
      return value;
    },
    toggle,
  };
}
