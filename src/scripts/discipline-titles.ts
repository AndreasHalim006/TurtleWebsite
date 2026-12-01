// Scale font size only: each word keeps normal Sansation letter proportions.
export function fitDisciplineTitle(title: HTMLElement) {
  const text = title.querySelector('span')!;
  const style = getComputedStyle(title);
  const available = title.clientWidth - Number.parseFloat(style.paddingLeft) - Number.parseFloat(style.paddingRight) - 2;
  if (available <= 0) return;
  title.style.fontSize = '100px';
  const measured = text.getBoundingClientRect().width;
  if (measured <= 0) { title.style.fontSize = ''; return; }
  title.style.fontSize = `${Math.floor(100 * available / measured * 100) / 100}px`;
}

const titles = Array.from(document.querySelectorAll<HTMLElement>('[data-discipline-title]'));
const fitAll = () => {
  const mechanical = titles[0];
  if (!mechanical) return;
  fitDisciplineTitle(mechanical);
  titles.slice(1).forEach((title) => { title.style.fontSize = mechanical.style.fontSize; });
};
let frame = 0;
const schedule = () => {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(fitAll);
};
const widths = new WeakMap<Element, number>();
const observer = new ResizeObserver((entries) => {
  let changed = false;
  for (const entry of entries) {
    if (widths.get(entry.target) !== entry.contentRect.width) {
      widths.set(entry.target, entry.contentRect.width);
      changed = true;
    }
  }
  if (changed) schedule();
});
titles.forEach((title) => observer.observe(title));
fitAll();
void document.fonts.ready.then(schedule);
