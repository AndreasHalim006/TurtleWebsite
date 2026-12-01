// Keep each podium label on one line without truncating its content.
export function fitPodiumLine(line: HTMLElement) {
  line.style.fontSize = '';
  const width = line.clientWidth;
  if (width <= 0 || line.scrollWidth <= width) return;

  let low = 1;
  let high = Number.parseFloat(getComputedStyle(line).fontSize);
  for (let step = 0; step < 10; step++) {
    const size = (low + high) / 2;
    line.style.fontSize = `${size}px`;
    if (line.scrollWidth <= width) low = size;
    else high = size;
  }
  line.style.fontSize = `${Math.floor(low * 100) / 100}px`;
}

const containers = Array.from(document.querySelectorAll<HTMLElement>('.podiums__result'));
const fitAll = () => containers.forEach((container) => {
  container.querySelectorAll<HTMLElement>('[data-podium-line]').forEach(fitPodiumLine);
});
let frame = 0;
const scheduleFit = () => {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(fitAll);
};

// Height changes caused by fitting must not trigger another fitting cycle.
const widths = new WeakMap<Element, number>();
const observer = new ResizeObserver((entries) => {
  let changed = false;
  for (const entry of entries) {
    if (widths.get(entry.target) !== entry.contentRect.width) {
      widths.set(entry.target, entry.contentRect.width);
      changed = true;
    }
  }
  if (changed) scheduleFit();
});
containers.forEach((container) => observer.observe(container));
fitAll();
void document.fonts.ready.then(scheduleFit);
