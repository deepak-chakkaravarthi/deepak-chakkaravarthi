import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let scrollMotion: gsap.Context | undefined;

const filterGroup = document.querySelector<HTMLElement>('.filters')!;
const filterButtons = [...filterGroup.querySelectorAll<HTMLButtonElement>('[data-filter]')];
const cards = [...document.querySelectorAll<HTMLElement>('[data-project]')];
const status = document.querySelector<HTMLElement>('#project-status')!;

function selectFilter(key: string, announce = true) {
  let visible = 0;
  for (const card of cards) {
    const groups = card.dataset.groups?.split(' ') ?? [];
    const matches = key === 'all' || groups.includes(key) || (key === 'featured' && card.dataset.featured === 'true');
    card.hidden = !matches;
    if (matches) visible += 1;
  }
  for (const button of filterButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === key));
  }
  if (announce) status.textContent = `${visible} ${visible === 1 ? 'project' : 'projects'} shown.`;
  if (scrollMotion) ScrollTrigger.refresh();
}

filterGroup.hidden = false;
selectFilter('featured', false);
for (const button of filterButtons) {
  button.addEventListener('click', () => selectFilter(button.dataset.filter ?? 'all'));
}
for (const details of document.querySelectorAll('.project-details')) {
  details.addEventListener('toggle', () => {
    if (scrollMotion) ScrollTrigger.refresh();
  });
}

const navigation = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav]')];
const sections = navigation.flatMap((link) => {
  const element = document.getElementById(link.dataset.nav ?? '');
  return element ? [{ link, element }] : [];
});
let updatePending = false;
function setActiveSection() {
  if (updatePending) return;
  updatePending = true;
  window.requestAnimationFrame(() => {
    const readingLine = Math.min(window.innerHeight * 0.34, 280);
    const active = sections.findLast(({ element }) => element.getBoundingClientRect().top <= readingLine);
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
    for (const { link } of sections) {
      if (link === (atBottom ? sections.at(-1)?.link : active?.link)) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    updatePending = false;
  });
}
window.addEventListener('scroll', setActiveSection, { passive: true });
window.addEventListener('resize', setActiveSection);
setActiveSection();

const systemMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const motionToggle = document.querySelector<HTMLButtonElement>('#motion-toggle')!;
const motionLabel = document.querySelector<HTMLElement>('#motion-label')!;
const preferenceKey = 'deepak-motion';
let preference: string | null = null;
try {
  preference = localStorage.getItem(preferenceKey);
} catch {
  // The control remains usable when storage is unavailable.
}

const root = document.documentElement;
const hero = document.querySelector<HTMLElement>('.hero')!;
const intro = document.querySelector<HTMLElement>('.haki-intro')!;
const introControls = new AbortController();
let entrance: gsap.core.Timeline | undefined;

function dismissIntro() {
  const wasCharging = root.dataset.intro === 'charging';
  delete root.dataset.intro;
  introControls.abort();
  if (wasCharging) showHero();
}

function showHero() {
  if (root.dataset.motion !== 'on') return;
  entrance?.play();
  figures.forEach(syncFigure);
}

function startIntro() {
  if (root.dataset.intro !== 'charging') return;

  const delay = (milliseconds: number) => new Promise((resolve) => window.setTimeout(resolve, milliseconds));
  const images = hero.querySelectorAll<HTMLImageElement>('.hero-art img, .portrait img');
  const imageLoad = Promise.allSettled([...images].map((image) => image.decode()));
  const options = { once: true, signal: introControls.signal };
  window.addEventListener('pointerdown', dismissIntro, options);
  window.addEventListener('keydown', dismissIntro, options);
  window.addEventListener('wheel', dismissIntro, { ...options, passive: true });
  intro.addEventListener('animationend', (event) => {
    if (event.target === intro && event.animationName === 'haki-exit') dismissIntro();
  }, { signal: introControls.signal });

  void Promise.race([Promise.all([delay(2200), imageLoad]), delay(2550)]).then(() => {
    if (root.dataset.intro === 'charging') root.dataset.intro = 'leaving';
    showHero();
  });
}

let heroEntered = false;
function startScrollMotion() {
  return gsap.context(() => {
    if (!heroEntered && hero.getBoundingClientRect().top >= -110) {
      heroEntered = true;
      entrance = gsap.timeline({ paused: root.dataset.intro === 'charging' });
      entrance.fromTo(hero.querySelectorAll('.hero-copy > *'), { opacity: 0.3, y: 25 }, {
        opacity: 1, y: 0, duration: 0.78, stagger: 0.095, ease: 'power3.out', clearProps: 'opacity,transform',
      }, 0);
      entrance.fromTo(hero.querySelector('.hero-aside'), { opacity: 0.24, y: 22, scale: 0.96 }, {
        opacity: 1, y: 0, scale: 1, duration: 0.98, ease: 'power3.out', clearProps: 'opacity,transform',
      }, 0.06);
    }

    gsap.to(hero.querySelector('.hero-art'), {
      yPercent: 13, ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.8 },
    });

    const route = document.querySelector('.timeline');
    gsap.fromTo(route, { '--route-progress': 0 }, {
      '--route-progress': 1, ease: 'none',
      scrollTrigger: { trigger: route, start: 'top 88%', end: 'bottom 52%', scrub: 0.6 },
    });

    for (const anchor of document.querySelectorAll<HTMLElement>('[data-scroll-reveal], [data-scroll-group]')) {
      if (anchor.getBoundingClientRect().top < window.innerHeight * 0.87) continue;
      const group = anchor.hasAttribute('data-scroll-group');
      const targets = group ? [...anchor.children].filter((element) => !(element as HTMLElement).hidden) : [anchor];
      gsap.fromTo(targets, { opacity: 0.32, y: group ? 24 : 17 }, {
        opacity: 1, y: 0, duration: group ? 0.72 : 0.58, stagger: group ? 0.085 : 0, ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: { trigger: anchor, start: 'top 92%', once: true },
      });
    }

    const weather = hero.querySelector('.hero-weather');
    const driftX = gsap.quickTo(weather, 'x', { duration: 0.9, ease: 'power3.out' });
    const driftY = gsap.quickTo(weather, 'y', { duration: 0.9, ease: 'power3.out' });
    function steerWeather(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return;
      const bounds = hero.getBoundingClientRect();
      driftX(((event.clientX - bounds.left) / bounds.width - 0.5) * 44);
      driftY(((event.clientY - bounds.top) / bounds.height - 0.5) * 29);
    }
    function settleWeather() {
      driftX(0);
      driftY(0);
    }
    hero.addEventListener('pointermove', steerWeather, { passive: true });
    hero.addEventListener('pointerleave', settleWeather);
    return () => {
      hero.removeEventListener('pointermove', steerWeather);
      hero.removeEventListener('pointerleave', settleWeather);
    };
  });
}

type Pose = {
  hold: number;
  x?: number;
  y?: number;
  tilt?: number;
};

const choreography: Record<string, Pose[]> = {
  luffy: [
    { hold: 0.38 }, { hold: 0.24, tilt: 6, x: -7 }, { hold: 0.23, x: -14, tilt: -3 },
    { hold: 0.46, x: -16, tilt: -5 }, { hold: 0.23, x: -7, y: -12, tilt: 8 }, { hold: 0.49 },
  ],
  chopper: [
    { hold: 0.39, x: 27, y: 12 }, { hold: 0.29, x: 5, y: 11, tilt: -5 }, { hold: 0.3, x: -20, y: -2, tilt: -8 },
    { hold: 0.69, x: -27, y: -8, tilt: -10 }, { hold: 0.19, x: -8, y: 4, tilt: 4 }, { hold: 0.25, x: 27, y: 12 },
  ],
  naruto: [
    { hold: 0.42 }, { hold: 0.22, y: 3 }, { hold: 1.46 },
    { hold: 0.32, x: -6 }, { hold: 0.32, x: 11, y: -7, tilt: -4 }, { hold: 0.47 },
  ],
  deku: [
    { hold: 0.38 }, { hold: 0.26, y: 3, tilt: -3 }, { hold: 0.53, y: -3 },
    { hold: 0.51, y: -9 }, { hold: 0.27, x: -9, y: -12, tilt: -6 }, { hold: 0.43, x: -4 },
  ],
};

function makeLeviSwing(stage: HTMLElement, actor: HTMLElement, strip: HTMLImageElement, timeline: gsap.core.Timeline) {
  const track = stage.closest<HTMLElement>('.levi-track')!;
  const cable = track.querySelector<HTMLElement>('.levi-track__cable')!;
  const crossing = { progress: 0 };
  const moveX = gsap.quickSetter(stage, 'x', 'px');
  const moveY = gsap.quickSetter(stage, 'y', 'px');
  let trackWidth = track.clientWidth;
  let trackHeight = track.clientHeight;
  let riderSize = stage.offsetWidth;

  function paintSwing() {
    const x = trackWidth * (0.09 + 0.82 * crossing.progress);
    const y = trackHeight * (0.08 + 0.29 * Math.sin(Math.PI * crossing.progress));
    const facing = timeline.time() >= 1.99 && timeline.time() < 3.64 ? -1 : 1;
    const dx = x + facing * 0.28 * riderSize - trackWidth / 2;
    const dy = y + 0.09 * riderSize - 10;
    moveX(x - riderSize / 2);
    moveY(y);
    cable.style.transform = `rotate(${Math.atan2(dy, dx)}rad) scaleX(${Math.hypot(dx, dy)})`;
  }

  const sizing = new ResizeObserver(() => {
    trackWidth = track.clientWidth;
    trackHeight = track.clientHeight;
    riderSize = stage.offsetWidth;
    paintSwing();
  });
  sizing.observe(track);
  sizing.observe(stage);
  paintSwing();
  timeline.eventCallback('onUpdate', paintSwing);

  const poses = [
    { time: 0, frame: 0 }, { time: 0.27, frame: 1 }, { time: 0.54, frame: 2 },
    { time: 0.87, frame: 3 }, { time: 1.21, frame: 4 }, { time: 1.69, frame: 5 },
    { time: 1.99, frame: 1 }, { time: 2.25, frame: 2 }, { time: 2.52, frame: 3 },
    { time: 2.86, frame: 4 }, { time: 3.27, frame: 5 }, { time: 3.64, frame: 0 },
  ];
  for (const { time, frame } of poses) timeline.set(strip, { xPercent: -frame * 100 / 6 }, time);

  timeline
    .set(crossing, { progress: 0 }, 0)
    .set(actor, { scaleX: 1, rotation: 0 }, 0)
    .set(cable, { opacity: 0 }, 0)
    .to(cable, { opacity: 0.84, duration: 0.24 }, 0.27)
    .to(crossing, { progress: 1, duration: 1.42, ease: 'sine.inOut' }, 0.36)
    .to(actor, { rotation: -12, duration: 0.53, ease: 'sine.out' }, 0.4)
    .to(actor, { rotation: 8, duration: 0.79, ease: 'sine.inOut' }, 0.93)
    .set(actor, { scaleX: -1, rotation: 9 }, 1.99)
    .to(crossing, { progress: 0, duration: 1.36, ease: 'sine.inOut' }, 2.05)
    .to(actor, { rotation: -9, duration: 0.64, ease: 'sine.inOut' }, 2.67)
    .to(cable, { opacity: 0, duration: 0.26 }, 3.29)
    .set(actor, { scaleX: 1, rotation: 0 }, 3.64);
}

function addDekuCharge(stage: HTMLElement, timeline: gsap.core.Timeline) {
  const charge = stage.querySelector('.figure__charge');
  const bolts = stage.querySelectorAll('.figure__charge i');

  timeline
    .set(charge, { autoAlpha: 0, scale: 0.63 }, 0)
    .set(bolts, { opacity: 0, scale: 0.65, xPercent: 0, yPercent: 0 }, 0)
    .to(charge, { autoAlpha: 1, scale: 0.96, duration: 0.52, ease: 'power2.inOut' }, 0.44)
    .to(bolts, { opacity: 1, scale: 1, duration: 0.36, stagger: 0.085, ease: 'power2.out' }, 0.56)
    .to(charge, { scale: 1.19, duration: 0.42, ease: 'power3.out' }, 1.13)
    .to(bolts, { xPercent: (index) => index % 2 === 0 ? -9 : 9, yPercent: -7, duration: 0.42, ease: 'sine.out' }, 1.14)
    .to(charge, { autoAlpha: 0, scale: 1.38, duration: 0.58, ease: 'power2.out' }, 1.65);
}

function addShadowClones(stage: HTMLElement, timeline: gsap.core.Timeline) {
  const clones = stage.querySelectorAll<HTMLElement>('.figure__clone');
  const frames = stage.querySelectorAll('.figure__clone img');
  const smoke = stage.querySelectorAll('.figure__smoke');
  const side = (index: number) => index === 0 ? -1 : 1;

  timeline.set([...clones, ...smoke], { autoAlpha: 0 }, 0);
  timeline.set(frames, { xPercent: -100 / 3 }, 0.79);
  timeline.fromTo(smoke, { autoAlpha: 0, scale: 0.32, yPercent: 17 }, {
    autoAlpha: 0.96, scale: 1.05, yPercent: -4, duration: 0.23, stagger: 0.065, ease: 'power3.out', immediateRender: false,
  }, 0.8);
  timeline.fromTo(clones, { autoAlpha: 0, xPercent: (index: number) => side(index) * 28, scale: 0.61, yPercent: 8 }, {
    autoAlpha: 0.94, xPercent: (index: number) => side(index) * 58, scale: 0.88, yPercent: 2, duration: 0.45, stagger: 0.065, ease: 'back.out(1.32)', immediateRender: false,
  }, 0.94);
  timeline.to(smoke, { autoAlpha: 0, scale: 1.42, yPercent: -19, duration: 0.44, stagger: 0.06, ease: 'power2.out' }, 1.13);
  timeline.set(frames, { xPercent: 0 }, 1.58);
  timeline.set(frames, { xPercent: -200 / 3 }, 2.43);
  timeline.to(clones, { xPercent: (index: number) => side(index) * 64, yPercent: -4, duration: 0.33, stagger: 0.055, ease: 'power2.out' }, 2.38);
  timeline.fromTo(smoke, { autoAlpha: 0, scale: 0.56, yPercent: 6 }, {
    autoAlpha: 0.71, scale: 0.99, yPercent: -5, duration: 0.15, stagger: 0.065, immediateRender: false,
  }, 2.59);
  timeline.to(clones, { autoAlpha: 0, scale: 0.71, duration: 0.24, stagger: 0.065, ease: 'power2.in' }, 2.64);
  timeline.to(smoke, { autoAlpha: 0, scale: 1.36, yPercent: -25, duration: 0.36, stagger: 0.06, ease: 'power2.out' }, 2.78);
}

const figures = [...document.querySelectorAll<HTMLElement>('[data-figure]')].map((element) => {
  const actor = element.querySelector<HTMLElement>('.figure__pose')!;
  const strip = element.querySelector<HTMLImageElement>('.figure__strip')!;
  const name = element.dataset.figure ?? '';
  const timeline = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1.8 });

  if (name === 'levi') {
    makeLeviSwing(element, actor, strip, timeline);
    return { element, strip, timeline, inView: false };
  }

  const poses = choreography[name];
  let start = 0;

  poses.forEach(({ hold, x = 0, y = 0, tilt = 0 }, index) => {
    timeline.set(strip, { xPercent: -(index / poses.length) * 100 }, start);
    timeline.to(actor, {
      xPercent: x,
      yPercent: y,
      rotation: tilt,
      duration: Math.min(hold, 0.25),
      ease: 'sine.inOut',
    }, start);
    start += hold;
  });
  timeline.set(strip, { xPercent: 0 }, start);
  timeline.to(actor, { xPercent: poses[0].x ?? 0, yPercent: poses[0].y ?? 0, rotation: 0, duration: 0.25, ease: 'sine.out' }, start);
  if (name === 'naruto') addShadowClones(element, timeline);
  if (name === 'deku') addDekuCharge(element, timeline);

  return { element, strip, timeline, inView: false };
});

type Figure = (typeof figures)[number];

function syncFigure(figure: Figure) {
  if (root.dataset.motion === 'off') figure.timeline.pause(0, false);
  else if (root.dataset.intro !== 'charging' && figure.inView && figure.strip.naturalWidth > 0 && !document.hidden) figure.timeline.play();
  else figure.timeline.pause();
}

const figureByElement = new Map(figures.map((figure) => [figure.element, figure]));
const viewportObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    const figure = figureByElement.get(entry.target as HTMLElement);
    if (figure) {
      figure.inView = entry.isIntersecting;
      syncFigure(figure);
    }
  }
}, { threshold: 0.2 });

for (const figure of figures) {
  viewportObserver.observe(figure.element);
  figure.strip.addEventListener('load', () => syncFigure(figure), { once: true });
}

function syncMotion() {
  const off = preference === 'off' || (preference !== 'on' && systemMotion.matches);
  root.dataset.motion = off ? 'off' : 'on';
  motionToggle.setAttribute('aria-pressed', String(off));
  motionLabel.textContent = off ? 'Motion off' : 'Motion on';
  if (off) {
    dismissIntro();
    scrollMotion?.revert();
    scrollMotion = undefined;
    entrance = undefined;
  } else {
    scrollMotion ??= startScrollMotion();
  }
  figures.forEach(syncFigure);
}

motionToggle.addEventListener('click', () => {
  preference = document.documentElement.dataset.motion === 'off' ? 'on' : 'off';
  try {
    localStorage.setItem(preferenceKey, preference);
  } catch {
    // The new setting still applies to this page.
  }
  syncMotion();
});
systemMotion.addEventListener('change', syncMotion);
document.addEventListener('visibilitychange', () => figures.forEach(syncFigure));
motionToggle.hidden = false;
startIntro();
syncMotion();
