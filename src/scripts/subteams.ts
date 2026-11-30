import { ScrollTrigger } from 'gsap/ScrollTrigger';

const desktop = window.matchMedia('(min-width: 1024px)');

const disclosures = Array.from(document.querySelectorAll<HTMLElement>('[data-subteam-copy]')).map((copy) => {
  const article = copy.closest('article')!;
  const inner = copy.querySelector<HTMLElement>('[data-subteam-copy-inner]')!;
  const photo = article.querySelector<HTMLElement>('[data-subteam-photo]')!;
  const heading = article.querySelector<HTMLElement>('h2')!;
  const button = article.querySelector<HTMLButtonElement>('[data-subteam-more]')!;
  const label = button.querySelector<HTMLElement>('[data-subteam-more-label]')!;
  let expanded = false;

  const render = () => {
    // Reserve room beside the image for the heading, controls and gaps.
    const previewHeight = desktop.matches
      ? Math.max(160, photo.offsetHeight - heading.offsetHeight - 76)
      : 320;
    const overflows = inner.scrollHeight > previewHeight + 1;
    copy.style.setProperty('--subteam-preview-height', `${previewHeight}px`);
    copy.dataset.collapsed = String(overflows && !expanded);
    button.hidden = !overflows;
    button.setAttribute('aria-expanded', String(expanded));
    button.setAttribute('aria-label', `Read ${expanded ? 'less' : 'more'} about ${button.dataset.subteamName}`);
    label.textContent = expanded ? 'Less' : 'More';
  };

  button.addEventListener('click', () => {
    expanded = !expanded;
    render();
    ScrollTrigger.refresh();
  });

  return { render };
});

let resizeFrame = 0;
const refresh = () => {
  disclosures.forEach(({ render }) => render());
  ScrollTrigger.refresh();
};

window.addEventListener('resize', () => {
  cancelAnimationFrame(resizeFrame);
  resizeFrame = requestAnimationFrame(refresh);
});

refresh();
void document.fonts.ready.then(refresh);
