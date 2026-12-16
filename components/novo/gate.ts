/**
 * Portão do preloader: as entradas da página (hero, header, reveals) esperam
 * o preloader sair de cena antes de animar, senão acontecem por trás dele.
 */
let done = false;
const subs = new Set<() => void>();

export function onPreloaderDone(fn: () => void) {
  if (done) {
    fn();
    return () => {};
  }
  subs.add(fn);
  return () => {
    subs.delete(fn);
  };
}

export function finishPreloader() {
  if (done) return;
  done = true;
  subs.forEach((fn) => fn());
  subs.clear();
}
