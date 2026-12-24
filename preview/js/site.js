(() => {
'use strict';
const MIDNIGHT = 24 * 60;
const searchRow = (top) => ({ left: 10, top, width: 583, height: 74 });
const libraryRow = (top) => ({ left: 12, top, width: 579, height: 70 });
const PODCAST_GRID = { left: 14, top: 806, width: 575, height: 292, outlined: true };
const STOPS = [
  {
    name: 'Meet Next Up',
    minute: 9 * 60 + 41,
    strip: 'tue-0941',
    facing: 0,
    tabBar: 'moss-nu',
    dwell: 4500,
    heading: 'Meet Next Up,<br><span class="subheading">your new daily podcast player.</span>',
    line: 'A podcast player with a built-in alarm clock, sleep timer, and white noise, under a sky that follows your day.',
    spoken: 'Meet Next Up, your new daily podcast player.',
    phone:
      'On the phone: Next Up’s home screen at 9:41 AM, under a morning sky over Mt. Hood and the lake. A card shows tomorrow’s 7:15 AM alarm with History Daily, and Hidden Brain plays in the mini player.',
    screen: { picture: 's1-home.ui' },
  },
  {
    name: 'Search',
    minute: 11 * 60 + 20,
    strip: 'tue-1120',
    facing: 1,
    tabBar: 'coral-pod',
    dwell: 12700,
    heading: 'Find your daily dose of<br><span class="turning tinted">{ending}</span>',
    line: 'Search shows, episodes, and topics, or import your shows from Apple Podcasts and other podcast apps.',
    spoken: 'Find your daily dose of good news, sports updates, cozy mysteries, standup comedy, or science.',
    phone:
      'On the phone: Search, with recent searches for science, good news, sports updates, cozy mysteries, standup comedy, affirmations, Spanish lessons, and campfire stories. Then “science” is searched, and Apple’s podcast results for it appear.',
    screen: {
      picture: 's2-search',
      ending: 'good news.',
      highlight: searchRow(436),
      highlightLeads: true,
      turnsFrom: 1800,
      turnsEvery: 14710,
      turns: [
        [0, { ending: 'sports updates.', highlight: searchRow(515) }],
        [1800, { ending: 'cozy mysteries.', highlight: searchRow(592) }],
        [3600, { ending: 'standup comedy.', highlight: searchRow(668) }],
        [5400, { ending: 'science.', highlight: searchRow(357) }],
        [7900, { picture: 's2-results', highlight: null }],
        [12400, { picture: 's2-search', highlight: searchRow(357) }],
        [12910, { ending: 'good news.', highlight: searchRow(436) }],
      ],
    },
  },
  {
    name: 'Your shows',
    minute: 14 * 60 + 30,
    strip: 'tue-1430',
    facing: 2,
    tabBar: 'coral-pod',
    dwell: 12350,
    heading: '<span class="turning">{ending}</span>',
    line: 'Get new episodes as they come out, download them, and save your favorites.',
    spoken:
      'Subscribe to the shows you love. Line up what plays next in your Queue. See what’s new from every show. Download episodes to play offline. Save your favorite episodes.',
    phone:
      'On the phone: the Podcasts tab, with rows for the Queue, new episodes, downloads and favorites, and a grid of podcast covers.',
    screen: {
      picture: 's3-library',
      ending: '<span class="tinted">Subscribe</span> to<br>the shows you love.',
      highlight: PODCAST_GRID,
      turnsFrom: 2500,
      turnsEvery: 12500,
      turns: [
        [
          0,
          {
            ending: 'Line up what plays next<br>in your <span class="tinted">Queue</span>.',
            highlight: libraryRow(198),
          },
        ],
        [
          2500,
          { ending: 'See <span class="tinted">what’s new</span><br>from every show.', highlight: libraryRow(271) },
        ],
        [
          5000,
          { ending: '<span class="tinted">Download</span> episodes<br>to play offline.', highlight: libraryRow(343) },
        ],
        [7500, { ending: 'Save your<br><span class="tinted">favorite</span> episodes.', highlight: libraryRow(415) }],
        [10000, { ending: '<span class="tinted">Subscribe</span> to<br>the shows you love.', highlight: PODCAST_GRID }],
      ],
    },
  },
  {
    name: 'Now Playing',
    minute: 19 * 60 + 40,
    strip: 'tue-1940',
    facing: 3,
    tabBar: 'coral-nu4',
    dwell: 5000,
    heading: 'Control what’s playing,<br>see what’s next.',
    line: 'Change the speed, skip ahead, set a sleep timer, and choose what plays next.',
    spoken: 'Control what’s playing, see what’s next.',
    phone:
      'On the phone: Now Playing at 7:40 PM, with LeVar Burton Reads playing, playback controls, and the next episode listed below.',
    screen: { picture: 's4-now-playing.ui' },
  },
  {
    name: 'Set the alarm',
    minute: 21 * 60 + 30,
    strip: 'tue-2130',
    facing: 4,
    tabBar: 'peach-nu',
    dwell: 5000,
    heading: 'Set an alarm<br>that plays a podcast.',
    line: 'Pick a show, pick a time, and repeat on the days new episodes come out. The newest ones download while you sleep.',
    spoken: 'Set an alarm that plays a podcast.',
    phone:
      'On the phone: Edit Alarm, set for 7:15 AM on weekdays, to play the newest History Daily episode, with Early Bird as the alarm sound.',
    screen: { picture: 's5-editor' },
  },
  {
    name: 'Sleep',
    minute: 22 * 60 + 30,
    strip: 'tue-2230',
    facing: 5,
    tabBar: 'lav-sleep',
    dwell: 15800,
    heading: 'Drift off to<br><span class="turning tinted">{ending}</span>',
    line: 'Fall asleep to a podcast, rain, white noise, or other comforting sounds. Set a timer, or play to the end of the episode.',
    spoken:
      'Drift off to a bedtime story, white noise, your favorite podcast, the sound of rain, something boring, or a sleepy meditation.',
    phone:
      'On the phone: the Sleep tab at 10:30 PM, under the moon over Mt. Hood. A sleep timer plays each choice in turn: a podcast to the end of its episode, a sound until the 7:15 AM alarm, or a 30-minute timer.',
    screen: {
      picture: 's6-a',
      recording: 's6',
      ending: 'a bedtime story.',
      turnsFrom: 2700,
      turnsEvery: 15950,
      turns: [
        [0, { ending: 'white noise.', picture: 's6-b' }],
        [2650, { ending: 'your favorite podcast.', picture: 's6-f' }],
        [5300, { ending: 'the sound of rain.', picture: 's6-d' }],
        [7950, { ending: 'something boring.', picture: 's6-c' }],
        [10600, { ending: 'a sleepy meditation.', picture: 's6-e' }],
        [13250, { ending: 'a bedtime story.', picture: 's6-a' }],
      ],
    },
  },
  {
    name: 'Look Around',
    minute: MIDNIGHT + 1 * 60 + 15,
    strip: 'l0115',
    facing: 6,
    dwell: 13600,
    heading: 'See the night sky<br>where you are.',
    line: 'The sun, moon, and stars move as they do outside your window. Turn on Constellations to see their shapes.',
    spoken: 'See the night sky where you are.',
    phone:
      'On the phone: Look Around at 1:15 AM, stars over Mt. Hood and the lake. Beside it, the constellation lines of Lyra and the Northern Cross, and now and then a shooting star, reflected in the lake.',
    screen: {},
  },
  {
    name: 'Wake up',
    minute: MIDNIGHT + 7 * 60 + 15,
    strip: 'wed-0715',
    facing: 7,
    dwell: 17450,
    heading: 'Wake up to<br><span class="turning tinted">{ending}</span>',
    line: 'Choose a podcast or a classic alarm sound. When the alarm sound rings first, one tap starts your podcast.',
    spoken: 'Wake up to your morning podcast, a classic alarm sound, or a sound, then your podcast.',
    phone:
      'On the phone: the sky brightens to sunrise over Mt. Hood. Then three ways the 7:15 AM alarm can go, one after another: it plays History Daily; or it rings with an alarm sound; or the iPhone’s alert shows a Next Up button that starts the podcast.',
    screen: {
      picture: '',
      ending: 'your morning podcast.',
      restPicture: 's8-playing.ui',
      opening: [[6030, { picture: 's8-playing.ui' }]],
      turnsFrom: 9650,
      turnsEvery: 12600,
      turns: [
        [0, { ending: 'a classic alarm sound.', picture: 's8-ringing.ui' }],
        [4200, { ending: 'a sound, then your podcast.', picture: 's8-alert' }],
        [8400, { ending: 'your morning podcast.', picture: 's8-playing.ui' }],
      ],
    },
  },
  {
    name: 'Download',
    minute: MIDNIGHT + 7 * 60 + 40,
    strip: 'wed-0740',
    facing: 8,
    tabBar: 'moss-nu9',
    dwell: 5000,
    heading: 'Your new daily podcast player<br>is ready to download.',
    line: 'Free on the App Store. No account, no subscription, no ads from Next Up, no data collected.',
    spoken: 'Your new daily podcast player is ready to download.',
    phone:
      'On the phone: the Next Up app icon and Apple’s Download on the App Store badge, over the home screen at 7:40 AM, the sun just up beside Mt. Hood.',
    screen: { picture: 's9-home.ui', keepsTabBar: true, showsDownload: true },
  },
];
const LAST = STOPS.length - 1;
const LOOK_AROUND = 6;
const WAKE_UP = 7;
const CHAPTERS = [
  { name: 'Next Up', stops: [0], tint: 'var(--moss)' },
  { name: 'Podcasts', stops: [1, 2, 3], tint: 'var(--coral)' },
  { name: 'Alarms', stops: [4], tint: 'var(--peach)' },
  { name: 'Sleep', stops: [5], tint: 'var(--lavender)' },
  { name: 'Look Around', stops: [6], tint: 'var(--moonlight)' },
  { name: 'Wake Up', stops: [7], tint: 'var(--peach)' },
  { name: 'Download', stops: [8], tint: 'var(--moss)' },
];
const chapterIndex = (stop) => CHAPTERS.findIndex((chapter) => chapter.stops.includes(stop));
const chapterOf = (stop) => CHAPTERS[chapterIndex(stop)];
function timeOf(stop) {
  const { minute } = STOPS[stop];
  const day = minute >= MIDNIGHT ? 'Wed' : 'Tue';
  const hour = Math.floor((minute % MIDNIGHT) / 60);
  const minutes = String(minute % 60).padStart(2, '0');
  return `${day} ${hour % 12 || 12}:${minutes} ${hour < 12 ? 'AM' : 'PM'}`;
}
const byId = (id) => document.getElementById(id);
const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
const px = (number) => `${number}px`;
const mix = (from, to, share) => from + (to - from) * share;
const shareBetween = (from, to, value) => clamp((value - from) / (to - from), 0, 1);
const smooth = (share) => share * share * (3 - 2 * share);
const firstStop = clamp((Number(new URLSearchParams(location.search).get('stop')) || 1) - 1, 0, LAST);
const tour = {
  position: firstStop,
  current: firstStop,
  arrivedAt: null,
  lastSettled: firstStop,
  wordsShown: null,
  direction: 1,
  visit: 0,
  moved: false,
  sliderHeld: false,
  inView: true,
  layout: null,
};
const MEDIA_VERSION = '?v=de76d4c4';
const pictureURL = (name) => `tour/screens/${name}.webp${MEDIA_VERSION}`;
const interfaceURL = (name) => `tour/ui/${name}.webp${MEDIA_VERSION}`;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SLOWER = reduceMotion ? 1.5 : 1;
const STORAGE_KEY = 'swipe.still';
function savedChoice() {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false; 
  }
}
const motion = {
  paused: savedChoice(),
  outOfSight: false,
};
const isResting = () => motion.paused || motion.outOfSight;
const listeners = [];
const onPauseChange = (listener) => listeners.push(listener);
function savePause(paused) {
  motion.paused = paused;
  try {
    localStorage.setItem(STORAGE_KEY, paused ? '1' : '0');
  } catch {
  }
  listeners.forEach((listener) => listener(paused));
}
const STRIPS = ["l0115", "tue-0941", "tue-1030", "tue-1120", "tue-1230", "tue-1430", "tue-1530", "tue-1630", "tue-1730", "tue-1830", "tue-1905", "tue-1920", "tue-1940", "tue-1955", "tue-2015", "tue-2045", "tue-2130", "tue-2200", "tue-2230", "tue-2250", "wed-0015", "wed-0215", "wed-0315", "wed-0415", "wed-0515", "wed-0600", "wed-0620", "wed-0640", "wed-0650", "wed-0700", "wed-0715", "wed-0740"];
const CAMP_WIDTH = 8442;
const CAMP_HEIGHT = 2622;
const SKIPPED = new Set(['tue-1330', 'tue-2315']);
const SUNRISE = ['wed-0640', 'wed-0650', 'wed-0700', 'wed-0715'];
const SUNRISE_STEPS = [
  [0, 1000, 'wed-0640', 'wed-0650'],
  [1000, 2000, 'wed-0650', 'wed-0700'],
  [2000, 5000, 'wed-0700', 'wed-0715'],
];
const SUNRISE_LENGTH = 5000;
const stripURL = (name) => `tour/strips/${name}.webp`;
const minuteOf = (name) =>
  (name.startsWith('wed') ? 24 * 60 : 0) + Number(name.slice(4, 6)) * 60 + Number(name.slice(6, 8));
function stripsAlong(from, to, arrival) {
  const places = [];
  for (let stop = from; stop < to; stop++) {
    const start = STOPS[stop].minute;
    const end = stop + 1 === to ? arrival.minute : STOPS[stop + 1].minute;
    places.push({ at: stop, strip: STOPS[stop].strip, own: true });
    STRIPS.filter((name) => name !== STOPS[LOOK_AROUND].strip && !SKIPPED.has(name))
      .map((name) => ({ name, minute: minuteOf(name) }))
      .filter(({ minute }) => minute > start && minute < end)
      .sort((a, b) => a.minute - b.minute)
      .forEach(({ name, minute }) =>
        places.push({ at: stop + (minute - start) / (end - start), strip: name, own: false }),
      );
  }
  places.push({ at: to, strip: arrival.strip, own: true });
  return places;
}
const NIGHT_AND_DAY = stripsAlong(0, WAKE_UP, { strip: SUNRISE[0], minute: minuteOf(SUNRISE[0]) });
const MORNING = stripsAlong(WAKE_UP, LAST, STOPS[LAST]);
const stripElement = (name) => byId('camp-strips').querySelector(`[data-strip="${name}"]`);
const allStrips = () => byId('camp-strips').querySelectorAll('i');
const nightCamp = () => stripElement(STOPS[LOOK_AROUND].strip);
const nightCampURL = () => (ready.has(STOPS[LOOK_AROUND].strip) ? stripURL(STOPS[LOOK_AROUND].strip) : '');
function drawCamp() {
  byId('camp-strips').innerHTML = STRIPS.map((name) => `<i data-strip="${name}"></i>`).join('');
}
const wanted = new Set();
const ready = new Set();
function stripsWithin(stop, reach) {
  const names = new Set();
  for (let i = Math.max(0, stop - reach); i <= Math.min(LAST, stop + reach); i++) names.add(STOPS[i].strip);
  if (Math.abs(stop - WAKE_UP) <= reach) SUNRISE.forEach((name) => names.add(name));
  [...NIGHT_AND_DAY, ...MORNING].forEach(({ at, strip }) => {
    if (Math.abs(at - stop) <= reach - 0.95) names.add(strip);
  });
  return names;
}
function loadStripsNear(stop) {
  stripsWithin(stop, 2).forEach((name) => {
    const element = stripElement(name);
    if (!element || wanted.has(name)) return;
    wanted.add(name);
    const image = new Image();
    image.onload = () => {
      if (!wanted.has(name)) return;
      element.style.backgroundImage = `url(${stripURL(name)})`;
      ready.add(name);
      lastBlend = '';
      drawPosition();
    };
    image.src = stripURL(name);
  });
  const kept = stripsWithin(stop, 3);
  allStrips().forEach((element) => {
    const name = element.dataset.strip;
    if (!wanted.has(name) || kept.has(name) || element.style.visibility === 'visible') return;
    wanted.delete(name);
    ready.delete(name);
    element.style.backgroundImage = '';
  });
}
let lastBlend = '';
let sunrise = null;
function blend(under, over, amount) {
  const key = `${under}|${over}|${amount.toFixed(3)}`;
  if (key === lastBlend) return;
  lastBlend = key;
  allStrips().forEach(({ dataset: { strip }, style }) => {
    const isOver = strip === over && amount > 0;
    const isUnder = strip === under;
    style.visibility = isOver || isUnder ? 'visible' : 'hidden';
    style.zIndex = isOver ? 2 : isUnder ? 1 : 0;
    style.opacity = isOver ? amount : isUnder ? 1 : 0;
  });
}
function blendCamp() {
  if (tour.arrivedAt === WAKE_UP && sunrise) {
    blend(...sunrise);
    return;
  }
  const { position } = tour;
  const places = (position <= WAKE_UP ? NIGHT_AND_DAY : MORNING).filter(({ own, strip }) => own || ready.has(strip));
  let i = 0;
  while (i < places.length - 2 && position > places[i + 1].at) i++;
  const [from, to] = [places[i], places[i + 1]];
  blend(from.strip, to.strip, clamp((position - from.at) / (to.at - from.at), 0, 1));
}
function startSunrise() {
  const { visit } = tour;
  const startedAt = performance.now() + 80;
  const showSun = () => {
    sunrise = [SUNRISE.at(-1), '', 0];
    drawPosition();
  };
  if (isResting()) {
    showSun();
    return;
  }
  sunrise = [SUNRISE[0], '', 0];
  const step = () => {
    if (visit !== tour.visit || tour.arrivedAt !== WAKE_UP) return;
    const elapsed = performance.now() - startedAt;
    if (elapsed >= SUNRISE_LENGTH || isResting()) {
      showSun();
      return;
    }
    const [start, end, from, to] = SUNRISE_STEPS.find((part) => elapsed < part[1]);
    sunrise = [from, to, Math.max(0, (elapsed - start) / (end - start))];
    drawPosition();
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function endSunrise() {
  sunrise = null;
}
const FULL_TURN = STOPS[LAST].facing;
function facingAt(position) {
  const stop = clamp(Math.floor(position), 0, LAST - 1);
  return STOPS[stop].facing + (STOPS[stop + 1].facing - STOPS[stop].facing) * (position - stop);
}
function trackX(position) {
  const { trackReach } = tour.layout;
  return -trackReach + (2 * trackReach * facingAt(position)) / FULL_TURN;
}
function positionAt(x) {
  const { trackReach } = tour.layout;
  const facing = ((x + trackReach) * FULL_TURN) / (2 * trackReach);
  let stop = 0;
  while (stop < LAST - 1 && facing > STOPS[stop + 1].facing) stop++;
  return stop + (facing - STOPS[stop].facing) / (STOPS[stop + 1].facing - STOPS[stop].facing);
}
const phoneShare = () => Math.min(1, tour.layout.phoneReach / tour.layout.trackReach);
const phoneX = (position) => tour.layout.width / 2 + trackX(position) * phoneShare();
const headingHTML = (stop, ending) => STOPS[stop].heading.replace('{ending}', ending);
const hasEndings = (stop) => STOPS[stop].screen.ending !== undefined;
function endingsOf(stop) {
  const { ending = '', turns = [] } = STOPS[stop].screen;
  return [ending, ...turns.map(([, change]) => change.ending).filter(Boolean)];
}
const wordsStop = () => tour.wordsShown ?? tour.current;
let measuredFor = '';
let measured = null;
function measureWords(width, sizes) {
  const heading = byId('measure-heading');
  const line = byId('measure-line');
  const { letterSpacing, wordSpacing, lineHeight } = getComputedStyle(heading);
  const key = [width, sizes.heading, sizes.line, letterSpacing, wordSpacing, lineHeight].join('|');
  if (key === measuredFor) return measured;
  heading.style.cssText = `width:${width}px;font-size:${sizes.heading}px`;
  line.style.cssText = `width:${width}px;font-size:${sizes.line}px`;
  measuredFor = key;
  measured = { heading: 0, line: 0 };
  STOPS.forEach((stop, i) => {
    endingsOf(i).forEach((ending) => {
      heading.innerHTML = headingHTML(i, ending);
      measured.heading = Math.max(measured.heading, heading.offsetHeight);
    });
    line.textContent = stop.line;
    measured.line = Math.max(measured.line, line.offsetHeight);
  });
  return measured;
}
function placeBeside(stop) {
  const { layout } = tour;
  const { phoneWidth, screenTop, screenHeight } = layout;
  const fromPhone = 56;
  const fromEdge = 48;
  const { stops } = chapterOf(stop);
  const leftRoom = phoneX(stops[0]) - phoneWidth / 2 - fromPhone - (layout.campLeft + fromEdge);
  const rightRoom = layout.campRight - fromEdge - (phoneX(stops.at(-1)) + phoneWidth / 2 + fromPhone);
  const onRight = rightRoom >= leftRoom;
  const width = Math.min(680, onRight ? rightRoom : leftRoom);
  const left = phoneX(stop) + (onRight ? phoneWidth / 2 + fromPhone : -phoneWidth / 2 - fromPhone - width);
  const heading = byId('stop-heading').style;
  const line = byId('stop-line').style;
  heading.left = line.left = px(left);
  heading.textAlign = line.textAlign = 'left';
  heading.width = px(width);
  line.width = px(Math.min(width, Math.round(27 * (parseFloat(line.fontSize) || 22))));
  heading.top = px(screenTop + screenHeight * 0.07);
  heading.bottom = 'auto';
  line.top = 'auto';
  line.bottom = px(layout.height - (screenTop + screenHeight * 0.93));
  byId('stop-words').classList.add('is-beside-phone');
  byId('wash-right').classList.toggle('is-on', onRight);
  byId('wash-left').classList.toggle('is-on', !onRight);
  byId('wash').classList.add('is-on');
  drawWash();
}
const fittedSizes = {};
function fitHeading() {
  const heading = byId('stop-heading');
  const fullSize = Number(heading.dataset.size) || 0;
  if (!fullSize || tour.layout.mode === 'stacked') return;
  const stop = wordsStop();
  const key = `${stop}|${tour.layout.width}|${fullSize}`;
  let size = fittedSizes[key] || fullSize;
  heading.style.fontSize = px(size);
  const written = (heading.innerHTML.match(/<br/gi) || []).length + 1;
  const drawn = () =>
    Math.round(heading.offsetHeight / (parseFloat(getComputedStyle(heading).lineHeight) || fullSize * 1.1));
  while (size > fullSize * 0.8 && drawn() > written) {
    size--;
    heading.style.fontSize = px(size);
  }
  if (hasEndings(stop)) fittedSizes[key] = size;
}
function placeWords() {
  if (!tour.layout) return;
  if (tour.layout.mode === 'beside') {
    placeBeside(clamp(wordsStop(), 0, LAST));
  } else {
    ['wash-left', 'wash-right'].forEach((id) => byId(id).classList.remove('is-on'));
    byId('wash').classList.add('is-on');
    byId('stop-words').classList.remove('is-beside-phone');
  }
  fitHeading();
}
function drawWash() {
  const { layout } = tour;
  if (!layout) return;
  const { screenHeight: height, screenWidth } = layout;
  const campWidth = layout.campRight - layout.campLeft;
  const left = layout.screenLeft + layout.phoneShift - layout.campLeft;
  const right = left + screenWidth;
  const washLeft = byId('wash-left').style;
  const washRight = byId('wash-right').style;
  washLeft.width = px(Math.max(0, left + 1));
  washRight.left = px(right - 1);
  washRight.width = px(Math.max(0, campWidth - right + 1));
  const radius = Math.min(layout.screenRadius, screenWidth / 2);
  const corner = `A${radius} ${radius} 0 0 1`;
  const screenHole =
    `M${left + radius} 0H${right - radius}${corner} ${right} ${radius}V${height - radius}` +
    `${corner} ${right - radius} ${height}H${left + radius}${corner} ${left} ${height - radius}V${radius}` +
    `${corner} ${left + radius} 0Z`;
  const across = campWidth + 40;
  const feather = Math.round(height * 0.07);
  byId('camp').style.setProperty('--feather', px(feather));
  const band = (top, bottom) => `M-20 ${top}H${across}V${bottom}H-20Z ${screenHole}`;
  const wash = byId('wash');
  wash.querySelector('.wash-fill').setAttribute('d', band(0, height));
  wash.querySelector('.wash-top').setAttribute('d', band(-2, feather));
  wash.querySelector('.wash-foot').setAttribute('d', band(height - feather, height + 2));
  byId('wash-top-fade').setAttribute('y2', feather);
  byId('wash-foot-fade').setAttribute('y1', height);
  byId('wash-foot-fade').setAttribute('y2', height - feather);
}
function placeShades() {
  placeShade(byId('heading-shade').style, byId('stop-heading'), 0.32);
  placeShade(byId('line-shade').style, byId('stop-line'), 0.45);
}
function placeShade(shade, words, strength) {
  if (!tour.layout || tour.layout.mode === 'stacked' || !words.textContent.trim()) {
    shade.opacity = 0;
    return;
  }
  const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = words;
  shade.setProperty('--shade', strength);
  shade.left = px(offsetLeft - offsetWidth * 0.35);
  shade.top = px(offsetTop - offsetHeight * 0.6);
  shade.width = px(offsetWidth * 1.7);
  shade.height = px(offsetHeight * 2.2);
  shade.opacity = 1;
}
const SLIDE = 18; 
const LEAVE_TIME = 230; 
let wordsFor = null;
let changeTimer = 0;
function showWords(stop, fades) {
  const words = byId('stop-words');
  const put = () => {
    tour.wordsShown = stop;
    byId('stop-heading').innerHTML = headingHTML(stop, STOPS[stop].screen.ending || '');
    byId('stop-line').textContent = STOPS[stop].line;
    words.style.setProperty('--tint', chapterOf(stop).tint);
    placeWords();
    placeShades();
    words.classList.add('no-transition');
    words.style.setProperty('--slide', px(tour.direction * SLIDE));
    void words.offsetWidth; 
    words.classList.remove('no-transition');
  };
  clearTimeout(changeTimer);
  if (fades && !reduceMotion && (wordsFor !== stop || words.classList.contains('is-leaving'))) {
    wordsFor = stop;
    words.style.setProperty('--slide', px(-tour.direction * SLIDE));
    words.classList.add('is-leaving');
    byId('heading-shade').style.opacity = 0;
    byId('line-shade').style.opacity = 0;
    changeTimer = setTimeout(() => {
      if (wordsFor !== stop) return;
      put();
      requestAnimationFrame(() => words.classList.remove('is-leaving'));
    }, LEAVE_TIME);
  } else {
    wordsFor = stop;
    put();
    words.classList.remove('is-leaving');
  }
}
const turningPart = (stop) => (tour.wordsShown === stop ? byId('stop-heading').querySelector('.turning') : null);
function fadeEnding(stop) {
  const part = turningPart(stop);
  if (part) part.style.opacity = 0;
}
function showEnding(stop, ending) {
  const part = turningPart(stop);
  if (!part) return;
  part.innerHTML = ending;
  part.style.opacity = 1;
  placeWords();
  placeShades();
}
const FADE = 450; 
const ENDING_GAP = 600; 
const screen = byId('screen');
const pictures = [...screen.querySelectorAll('img')];
const rowHighlight = screen.querySelector('.row-highlight');
let front = 0;
let pictureShown = null;
let recording = null;
let visit = null;
function showPicture(name, instantly) {
  if (pictureShown === name) return;
  pictureShown = name;
  const next = pictures[1 - front];
  const previous = pictures[front];
  front = 1 - front;
  if (!name) {
    pictures.forEach(({ style }) => {
      style.transition = instantly ? 'none' : '';
      style.opacity = 0;
    });
    return;
  }
  const fade = instantly || reduceMotion ? 0 : FADE;
  next.style.zIndex = 2;
  previous.style.zIndex = 1;
  if (instantly) {
    previous.style.transition = 'none';
    previous.style.opacity = 0;
  }
  next.style.transition = 'none';
  next.style.opacity = 0;
  const reveal = () => {
    if (pictureShown !== name) return;
    void next.offsetWidth; 
    next.style.transition = fade ? '' : 'none';
    next.style.opacity = 1;
    setTimeout(() => {
      if (pictureShown !== name) return;
      previous.style.transition = 'none';
      previous.style.opacity = 0;
    }, fade);
  };
  next.src = pictureURL(name);
  next.decode().then(reveal, reveal);
}
function isPictureIn(stop) {
  const image = pictures[front];
  if (!STOPS[stop].screen.picture) return true;
  return image.complete && image.naturalWidth > 0 && Number(getComputedStyle(image).opacity) > 0.98;
}
function light(row) {
  if (!row || recording) {
    rowHighlight.style.opacity = 0;
    return;
  }
  Object.assign(rowHighlight.style, {
    left: `${(row.left / PICTURE_WIDTH) * 100}%`,
    top: `${(row.top / PICTURE_HEIGHT) * 100}%`,
    width: `${(row.width / PICTURE_WIDTH) * 100}%`,
    height: `${(row.height / PICTURE_HEIGHT) * 100}%`,
    opacity: 1,
  });
  rowHighlight.classList.toggle('is-outlined', Boolean(row.outlined));
}
function playRecording(name) {
  if (reduceMotion) return;
  const video = document.createElement('video');
  recording = video;
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.preload = 'auto';
  video.setAttribute('aria-hidden', 'true');
  video.addEventListener(
    'playing',
    () => {
      video.style.opacity = 1;
    },
    { once: true },
  );
  const type = video.canPlayType('video/mp4; codecs="avc1.42E01E"') ? 'mp4' : 'webm';
  video.src = `tour/rec/${name}.${type}${MEDIA_VERSION}`;
  screen.appendChild(video);
  if (!isResting()) resumeRecording();
}
function resumeRecording() {
  const video = recording;
  video.play().catch(() => fadeRecording(video));
}
function fadeRecording(video) {
  if (recording !== video) return;
  recording = null;
  video.classList.add('is-leaving');
  video.style.opacity = 0;
  setTimeout(() => video.remove(), 800);
  if (visit) light(visit.highlight);
}
function withFades(changes, highlightLeads) {
  const steps = [];
  changes.forEach(([time, { ending, picture, highlight }]) => {
    const at = time * SLOWER;
    if (ending === undefined) {
      steps.push([at, { picture, highlight }]);
      return;
    }
    steps.push([at, { fadesEnding: true, highlight: highlightLeads ? highlight : undefined }]);
    steps.push([at + ENDING_GAP * SLOWER, { ending, picture, highlight: highlightLeads ? undefined : highlight }]);
  });
  return steps.sort(([a], [b]) => a - b);
}
function apply({ fadesEnding, ending, picture, highlight }) {
  if (fadesEnding) fadeEnding(visit.stop);
  if (highlight !== undefined) {
    visit.highlight = highlight;
    light(highlight);
  }
  if (ending !== undefined) showEnding(visit.stop, ending);
  if (picture !== undefined) {
    if (recording) fadeRecording(recording);
    showPicture(picture);
  }
}
function stepAt({ opening, turns, turnsFrom, turnsEvery }, number) {
  if (number < opening.length) return opening[number];
  if (!turns.length) return null;
  const turn = number - opening.length;
  const [at, change] = turns[turn % turns.length];
  return [turnsFrom + Math.floor(turn / turns.length) * turnsEvery + at, change];
}
function scheduleStep() {
  const now = visit;
  if (!now) return;
  clearTimeout(now.timer);
  if (now.heldAt !== null) return;
  const step = stepAt(now, now.stepNumber);
  if (!step) return;
  const [at, change] = step;
  const elapsed = performance.now() - now.startedAt - now.heldFor;
  now.timer = setTimeout(
    () => {
      if (visit !== now) return;
      now.stepNumber++;
      apply(change);
      scheduleStep();
    },
    Math.max(0, at - elapsed),
  );
}
function openScreen(stop) {
  closeScreen();
  const script = STOPS[stop].screen;
  const { opening = [], turns = [], turnsFrom = 0, turnsEvery = 0, highlightLeads = false } = script;
  visit = {
    stop,
    startedAt: performance.now(),
    heldFor: 0,
    heldAt: null,
    stepNumber: 0,
    timer: 0,
    highlight: script.highlight ?? null,
    openedAtRest: isResting() && Boolean(script.restPicture),
    opening: withFades(opening, highlightLeads),
    turns: withFades(turns, highlightLeads),
    turnsFrom: turnsFrom * SLOWER,
    turnsEvery: turnsEvery * SLOWER,
  };
  showPicture(visit.openedAtRest ? script.restPicture : script.picture || '', true);
  if (script.ending) showEnding(stop, script.ending);
  if (script.recording) playRecording(script.recording);
  light(visit.highlight);
  [...opening, ...turns].forEach(([, { picture }]) => {
    if (picture) new Image().src = pictureURL(picture);
  });
  screen.classList.add('is-on');
  byId('download').classList.toggle('is-on', Boolean(script.showsDownload));
  if (isResting()) visit.heldAt = performance.now();
  else scheduleStep();
}
function closeScreen() {
  if (visit) clearTimeout(visit.timer);
  visit = null;
  recording = null;
  pictureShown = null;
  screen.querySelectorAll('video').forEach((video) => video.remove());
  rowHighlight.style.opacity = 0;
  screen.classList.remove('is-on');
  byId('download').classList.remove('is-on');
}
function holdScreen() {
  if (!visit || visit.heldAt !== null) return;
  visit.heldAt = performance.now();
  clearTimeout(visit.timer);
  recording?.pause();
}
function releaseScreen() {
  if (!visit || visit.heldAt === null) return;
  if (visit.openedAtRest) {
    const { stop } = visit;
    openScreen(stop);
    if (stop === WAKE_UP) startSunrise();
    return;
  }
  visit.heldFor += performance.now() - visit.heldAt;
  visit.heldAt = null;
  scheduleStep();
  if (recording && !recording.ended) resumeRecording();
}
const GLIMPSES = STOPS.map(({ screen }, stop) => {
  if (stop === LOOK_AROUND) return interfaceURL('s7-buttons');
  return screen.picture ? pictureURL(screen.picture) : '';
});
const TAB_BARS = [...new Set(STOPS.map(({ tabBar }) => tabBar).filter(Boolean))];
let ownScreen = null;
let takeOverTimer = 0;
let barTimer = 0;
function drawGlimpses() {
  const box = byId('glimpse');
  if (!box.children.length) box.innerHTML = GLIMPSES.map(() => '<img alt="">').join('');
  GLIMPSES.forEach((url, stop) => {
    const image = box.children[stop];
    const distance = Math.abs(tour.position - stop);
    const shows = url && stop !== ownScreen && distance < 0.42;
    if (url && distance < 1.3 && !image.src) image.src = url;
    image.style.opacity = shows ? (1 - (distance / 0.42) ** 2).toFixed(3) : 0;
  });
}
function drawTabBar() {
  if (!tour.layout) return;
  const box = byId('tab-bar');
  if (!box.children.length) {
    const image = (attributes, name) => `<img ${attributes} src="${interfaceURL(name)}" alt="">`;
    const bars = TAB_BARS.map((name) => image(`data-name="${name}"`, `tb-${name}`)).join('');
    box.innerHTML = `${image('class="veil"', 'tb-veil')}<div class="tabs">${bars}</div>`;
  }
  if (ownScreen !== null) box.classList.add('is-live');
  const stop = clamp(Math.floor(tour.position), 0, LAST - 1);
  const along = clamp(tour.position - stop, 0, 1);
  const amounts = {};
  const rests = ownScreen !== null && Math.abs(tour.position - ownScreen) < 0.004;
  if (!rests || STOPS[ownScreen].screen.keepsTabBar) {
    [
      [STOPS[stop].tabBar, 1 - along],
      [STOPS[stop + 1].tabBar, along],
    ].forEach(([name, amount]) => {
      if (name) amounts[name] = (amounts[name] || 0) + amount;
    });
  }
  const total = Object.values(amounts).reduce((sum, amount) => sum + amount, 0);
  box.querySelector('.veil').style.opacity = total.toFixed(3);
  box.querySelectorAll('.tabs img').forEach((image) => {
    image.style.opacity = (amounts[image.dataset.name] || 0).toFixed(3);
  });
}
function handOver(stop) {
  ownScreen = stop;
  drawGlimpses();
}
function handOverWhenIn(stop, isIn) {
  clearTimeout(takeOverTimer);
  const wait = (since) => {
    if (tour.arrivedAt !== stop) return;
    const done = isIn();
    if (!done && performance.now() - since < 8000) {
      takeOverTimer = setTimeout(() => wait(since), 80);
      return;
    }
    takeOverTimer = setTimeout(
      () => {
        if (tour.arrivedAt !== stop) return;
        byId('glimpse').classList.add('is-live');
        handOver(stop);
        drawTabBar();
      },
      done ? 120 : 0,
    );
  };
  takeOverTimer = setTimeout(() => wait(performance.now()), 60);
}
function takeBack() {
  clearTimeout(takeOverTimer);
  if (ownScreen === null) return;
  ownScreen = null;
  byId('glimpse').classList.remove('is-live');
  clearTimeout(barTimer);
  barTimer = setTimeout(() => byId('tab-bar').classList.remove('is-live'), 320);
}
const percent = (share) => `${(share * 100).toFixed(3)}%`;
const STRETCHES = CHAPTERS.map(({ stops, tint }, i) => {
  const between = (a, b) => (a / LAST + b / LAST) / 2;
  const start = i ? between(CHAPTERS[i - 1].stops.at(-1), stops[0]) : 0;
  const end = i < CHAPTERS.length - 1 ? between(stops.at(-1), CHAPTERS[i + 1].stops[0]) : 1;
  return { start, end, tint };
});
const GAP = 3; 
const LABEL_GAP = 10; 
let slider = null;
function segmentHTML({ start, end, tint }) {
  const before = start ? GAP : 0;
  const after = end < 1 ? GAP : 0;
  return `<i class="segment" style="left: calc(${percent(start)} + ${before}px); width: calc(${percent(end - start)} - ${before + after}px); --tint: ${tint}"><i></i></i>`;
}
const dotHTML = (stop) =>
  `<b class="stop-dot" aria-hidden="true" style="left: ${percent(stop / LAST)}; --tint: ${chapterOf(stop).tint}"><svg viewBox="-7 -7 14 14"><circle class="dot" r="4.4"/></svg></b>`;
function drawSlider() {
  byId('slider-box').innerHTML = `
    <div id="slider" role="slider" tabindex="0" aria-label="Through the day" aria-valuemin="1" aria-valuemax="${STOPS.length}">
      ${STRETCHES.map(segmentHTML).join('')}${STOPS.map((_, stop) => dotHTML(stop)).join('')}
      <span id="slider-knob"><svg viewBox="-18 -18 36 36" aria-hidden="true">
        <circle class="focus-ring" r="14.5"/><circle class="halo" r="10.5"/><circle id="slider-dot" r="6.2"/>
      </svg></span>
    </div>`;
  slider = byId('slider');
  moveKnob();
  markStop();
  const positionUnder = ({ clientX }) => {
    const { left, width } = slider.getBoundingClientRect();
    return clamp(((clientX - left) / width) * LAST, 0, LAST);
  };
  const release = () => {
    if (!tour.sliderHeld) return;
    tour.sliderHeld = false;
    goTo(Math.round(tour.position));
  };
  slider.addEventListener('pointerdown', (event) => {
    tour.sliderHeld = true;
    slider.setPointerCapture(event.pointerId);
    stopGliding();
    setPosition(positionUnder(event));
    event.preventDefault();
  });
  slider.addEventListener('pointermove', (event) => {
    if (tour.sliderHeld) setPosition(positionUnder(event));
  });
  slider.addEventListener('pointerup', release);
  slider.addEventListener('pointercancel', release);
  slider.addEventListener('keydown', (event) => {
    const { current } = tour;
    const stop = {
      ArrowRight: current + 1,
      ArrowUp: current + 1,
      PageUp: current + 1,
      ArrowLeft: current - 1,
      ArrowDown: current - 1,
      PageDown: current - 1,
      Home: 0,
      End: LAST,
    }[event.key];
    if (stop === undefined) return;
    event.preventDefault();
    event.stopPropagation();
    goTo(stop);
  });
}
function moveKnob() {
  if (!slider) return;
  const share = tour.position / LAST;
  byId('slider-knob').style.left = percent(share);
  slider.querySelectorAll('.segment').forEach((segment, i) => {
    const { start, end } = STRETCHES[i];
    segment.firstChild.style.width = `${clamp((share - start) / (end - start), 0, 1) * 100}%`;
  });
  slider.querySelectorAll('.stop-dot').forEach((dot, stop) => {
    dot.classList.toggle('is-past', stop <= tour.position + 0.02);
  });
  byId('slider-dot').style.fill = chapterOf(Math.round(tour.position)).tint;
}
function drawChapters() {
  const box = byId('chapters');
  box.innerHTML = CHAPTERS.map(({ name, stops }, i) => {
    const { start, end } = STRETCHES[i];
    return `<button type="button" data-stop="${stops[0]}" style="left: ${percent(start)}; width: ${percent(end - start)}"><span class="label">${name}</span></button>`;
  }).join('');
  box.addEventListener('click', ({ target }) => {
    const button = target.closest('button');
    if (button) goTo(Number(button.dataset.stop));
  });
}
function markChapters() {
  const current = chapterIndex(tour.current);
  byId('chapters')
    .querySelectorAll('button')
    .forEach((button, i) => {
      button.classList.toggle('is-on', i === current);
      if (i === current) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
}
function markStop() {
  markChapters();
  if (!slider) return;
  const { current } = tour;
  slider.setAttribute('aria-valuenow', current + 1);
  slider.setAttribute('aria-valuetext', `Stop ${current + 1}: ${STOPS[current].name}, ${timeOf(current)}`);
}
function placeSlider() {
  const stage = byId('stage').getBoundingClientRect();
  const box = byId('chapters');
  const { left, top, width } = slider.getBoundingClientRect();
  Object.assign(box.style, {
    left: px(left - stage.left),
    top: px(top - stage.top - 17),
    width: px(width),
  });
  box.hidden = false;
  const labels = [...box.querySelectorAll('.label')].map((label) => label.getBoundingClientRect());
  box.hidden = labels.some((label, i) => i > 0 && label.left < labels[i - 1].right + LABEL_GAP);
  return !box.hidden;
}
const STAR_TIME = 850;
const STAR_TRAVEL = 1.6;
function starTravel(angle, length) {
  const radians = (angle * Math.PI) / 180;
  return { across: Math.cos(radians) * length * STAR_TRAVEL, down: Math.sin(radians) * length * STAR_TRAVEL };
}
function drawStar(star, { x, y, angle, length, thickness }) {
  const { across, down } = starTravel(angle, length);
  Object.assign(star.style, {
    left: `${x - length}px`,
    top: `${y}px`,
    width: `${length}px`,
    height: `${thickness}px`,
    transform: `rotate(${angle}deg)`,
  });
  star.animate(
    [
      { opacity: 0, translate: '0 0' },
      { opacity: 1, offset: 0.25 },
      { opacity: 0, translate: `${across}px ${down}px` },
    ],
    { duration: STAR_TIME, easing: 'ease-out' },
  );
}
const BUTTONS_FADE = 1500;
const HEADING_FADES = 3500;
const LINE_FADES = 5500;
const SHADING_FADES = 7000;
const PHONE_LEAVES = 8500;
const FIRST_STAR = PHONE_LEAVES + 1300;
const RIPPLES_START = 2000;
const PHONE_RETURNS = FIRST_STAR + STAR_TIME + 700;
const HUSHES = ['hush-heading', 'hush-line', 'hush-wash'];
const isHere = () => tour.arrivedAt === LOOK_AROUND;
let buttonsTimer = 0;
let wordTimers = [];
let skyTimers = [];
let nextStarTimer = 0;
function loadButtonsNear(stop) {
  if (Math.abs(stop - LOOK_AROUND) > 2) return;
  const image = byId('look-around').querySelector('img');
  if (!image.getAttribute('src')) image.src = interfaceURL('s7-buttons');
}
function openLookAround() {
  const buttons = byId('look-around');
  const glimpse = byId('glimpse');
  buttons.style.transition = 'none';
  glimpse.classList.remove('is-live');
  buttons.classList.remove('is-quiet');
  buttons.classList.add('is-on');
  handOver(LOOK_AROUND);
  void buttons.offsetWidth;
  requestAnimationFrame(() => {
    buttons.style.transition = '';
    if (isHere()) glimpse.classList.add('is-live');
  });
  clearTimeout(buttonsTimer);
  buttonsTimer = setTimeout(() => buttons.classList.add('is-quiet'), BUTTONS_FADE);
  hushWords();
  openSky();
  setTimeout(() => {
    if (isHere()) startRipples();
  }, RIPPLES_START);
}
function closeLookAround() {
  clearTimeout(buttonsTimer);
  stopSky();
  byId('look-around').classList.remove('is-on', 'is-quiet');
}
const after = (delay, action) =>
  setTimeout(() => {
    if (isHere() && !isResting()) action();
  }, delay);
function hushWords() {
  wordTimers.forEach(clearTimeout);
  if (reduceMotion) return;
  wordTimers = [
    after(HEADING_FADES, () => document.body.classList.add('hush-heading')),
    after(LINE_FADES, () => document.body.classList.add('hush-line')),
  ];
}
function openSky() {
  clearSky();
  if (reduceMotion || isResting()) return;
  skyTimers = [
    after(SHADING_FADES, () => document.body.classList.add('hush-wash')),
    after(PHONE_LEAVES, () => byId('phone').classList.add('is-gone')),
    after(FIRST_STAR, () => crossSky(true)),
    after(PHONE_RETURNS, () => {
      byId('phone').classList.remove('is-gone');
      document.body.classList.remove(...HUSHES);
    }),
  ];
}
function clearSky() {
  skyTimers.forEach(clearTimeout);
  clearTimeout(nextStarTimer);
  byId('phone').classList.remove('is-gone');
}
function stopSky() {
  wordTimers.forEach(clearTimeout);
  clearSky();
  stopRipples();
  document.body.classList.remove(...HUSHES);
}
function resumeSky() {
  if (!isHere()) return;
  openSky();
  startRipples();
}
const SKYLINE = [
  1294, 1203, 1282, 1277, 1260, 1256, 1236, 1217, 1209, 1203, 1200, 1199, 1199, 1169, 1111, 1098, 1073, 1034, 978, 915,
  878, 731, 772, 920, 991, 1041, 1081, 1118, 1150, 1169, 1208, 1202, 1205, 1210, 1216, 1224, 1222, 1211, 1209, 1228,
  1234, 1247, 1221,
];
const SKYLINE_STEP = 200;
const CLEAR_OF_LAND = 70;
const FIRST_PATH = { x: 5900, y: 560, angle: 156 };
const COMPUTER_SCALE = 0.26;
let crossing = null;
const starNow = () => crossing;
function skylineAt(x) {
  const place = clamp(x / SKYLINE_STEP, 0, SKYLINE.length - 1.001);
  const i = Math.floor(place);
  return SKYLINE[i] + (SKYLINE[i + 1] - SKYLINE[i]) * (place - i);
}
function isClear({ x, y, angle }, length) {
  const radians = (angle * Math.PI) / 180;
  const [across, down] = [Math.cos(radians) * length, Math.sin(radians) * length];
  return [0, 0.25, 0.5, 0.75, 1].every((share) => {
    const headX = x + across * STAR_TRAVEL * share;
    const headY = y + down * STAR_TRAVEL * share;
    return headY <= skylineAt(headX) - CLEAR_OF_LAND && headY - down <= skylineAt(headX - across) - CLEAR_OF_LAND;
  });
}
function randomPath(from, to, length) {
  for (let tries = 0; tries < 16; tries++) {
    const slope = 18 + Math.random() * 14;
    const path = {
      x: from + Math.random() * (to - from),
      y: 260 + Math.random() * 820,
      angle: Math.random() < 0.5 ? 180 - slope : slope,
    };
    if (isClear(path, length)) return path;
  }
  return FIRST_PATH;
}
function crossSky(isFirst) {
  if (!isHere() || !tour.layout || isResting()) return;
  const strip = nightCamp().getBoundingClientRect();
  const camp = byId('camp').getBoundingClientRect();
  const scale = strip.width / CAMP_WIDTH;
  const size = clamp(scale / COMPUTER_SCALE, 0.3, 1);
  const length = (isFirst ? 150 : 90 + Math.random() * 80) * size;
  const inCamp = (share) => (camp.width * share - (strip.left - camp.left)) / scale;
  const path = isFirst
    ? FIRST_PATH
    : randomPath(Math.max(300, inCamp(0.08)), Math.min(CAMP_WIDTH - 300, inCamp(0.92)), length / scale);
  const headX = strip.left - camp.left + path.x * scale;
  const headY = strip.top - camp.top + path.y * scale;
  drawStar(byId('shooting-star'), { x: headX, y: headY, angle: path.angle, length, thickness: size < 0.7 ? 1.5 : 2 });
  crossing = {
    startedAt: performance.now(),
    headX,
    headY: headY + 1,
    ...starTravel(path.angle, length),
    length,
    angle: (path.angle * Math.PI) / 180,
  };
  nextStarTimer = setTimeout(() => crossSky(false), 4500 + Math.random() * 5000);
}
const LAKE = {
  x: 4280,
  y: 1870,
  halfWidth: 1580,
  halfHeight: 352,
  top: 1515,
  shore: [
    [3840, 1954],
    [5360, 2050],
    [8442, 1930],
  ],
};
const WATERLINE = 1365;
const FRAME_TIME = 33; 
let rippling = false;
let frame = 0;
let reflection = null;
let mask = null;
let maskFor = '';
function startRipples() {
  if (reduceMotion || rippling || isResting()) return;
  const url = nightCampURL();
  if (!url) return;
  if (!reflection) {
    reflection = new Image();
    reflection.src = url;
  }
  rippling = true;
  byId('ripples').classList.add('is-on');
  let last = 0;
  const draw = (now) => {
    if (!rippling) return;
    frame = requestAnimationFrame(draw);
    if (now - last < FRAME_TIME) return;
    last = now;
    if (reflection.complete && reflection.naturalWidth) drawRipples(now / 1000);
  };
  frame = requestAnimationFrame(draw);
}
function stopRipples() {
  rippling = false;
  cancelAnimationFrame(frame);
  const canvas = byId('ripples');
  canvas.classList.remove('is-on');
  setTimeout(() => {
    if (!rippling) canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
  }, 1500);
}
function forgetLake() {
  maskFor = '';
}
function measureCanvas() {
  const canvas = byId('ripples');
  const box = canvas.getBoundingClientRect();
  const density = Math.min(2, devicePixelRatio || 1);
  const width = Math.round(box.width * density);
  const height = Math.round(box.height * density);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  const strip = nightCamp().getBoundingClientRect();
  return {
    context: canvas.getContext('2d'),
    box,
    density,
    width,
    height,
    scale: (strip.width / CAMP_WIDTH) * density,
    left: (strip.left - box.left) * density,
    top: (strip.top - box.top) * density,
  };
}
function drawRipples(time) {
  const view = measureCanvas();
  const { context, width, height, scale, left, top } = view;
  const lakeLeft = left + (LAKE.x - LAKE.halfWidth) * scale;
  const lakeTop = top + LAKE.top * scale;
  const lakeWidth = 2 * LAKE.halfWidth * scale;
  const lakeHeight = (LAKE.y + LAKE.halfHeight - LAKE.top) * scale;
  const pictureScale = reflection.naturalWidth / CAMP_WIDTH;
  context.clearRect(0, 0, width, height);
  context.save();
  context.beginPath();
  context.rect(lakeLeft, lakeTop, lakeWidth, lakeHeight);
  context.clip();
  for (let row = 0; row < Math.ceil(lakeHeight); row++) {
    const y = (lakeTop + row - top) / scale;
    const nearness = clamp((y - LAKE.top) / (LAKE.y + LAKE.halfHeight - LAKE.top), 0, 1);
    const strength = (2 + 9 * nearness * nearness) * (0.75 + 0.25 * Math.sin(time * 0.7 + y * 0.01));
    const wavelength = 14 + 46 * nearness;
    const sway =
      strength *
      (Math.sin((y / wavelength) * 6.283 - time * 1.6) * 0.7 +
        Math.sin((y / (wavelength * 0.53)) * 6.283 + time * 1.1 + 1.3) * 0.3);
    context.drawImage(
      reflection,
      (LAKE.x - LAKE.halfWidth - sway) * pictureScale,
      y * pictureScale,
      2 * LAKE.halfWidth * pictureScale,
      Math.max(1, pictureScale / scale),
      lakeLeft,
      lakeTop + row,
      lakeWidth,
      1,
    );
  }
  context.restore();
  mirrorStar(view);
  context.globalCompositeOperation = 'destination-in';
  context.drawImage(lakeMask(view), 0, 0);
  context.globalCompositeOperation = 'source-over';
}
function lakeMask({ box, density, width, height, scale, left, top }) {
  const key = [width, height, Math.round(left), Math.round(top), scale.toFixed(4)].join();
  if (key === maskFor) return mask;
  maskFor = key;
  mask = document.createElement('canvas');
  mask.width = width;
  mask.height = height;
  const context = mask.getContext('2d');
  const lineTo = (x, y) => context.lineTo(left + x * scale, top + y * scale);
  context.filter = `blur(${Math.max(1, 6 * scale).toFixed(1)}px)`;
  context.fillStyle = '#fff';
  context.beginPath();
  for (let i = 0; i <= 160; i++) {
    const angle = Math.PI + (i / 160) * Math.PI;
    lineTo(
      LAKE.x + Math.cos(angle) * (LAKE.halfWidth - 30),
      Math.max(LAKE.top + 10, LAKE.y + Math.sin(angle) * (LAKE.halfHeight - 12)),
    );
  }
  for (let i = 0; i <= 120; i++) {
    const x = LAKE.x + (LAKE.halfWidth - 30) * (1 - i / 60);
    const [, shore] = LAKE.shore.find(([end]) => x < end);
    const ellipse = LAKE.y + Math.sqrt(Math.max(0, 1 - ((x - LAKE.x) / LAKE.halfWidth) ** 2)) * LAKE.halfHeight;
    lineTo(x, Math.min(shore, ellipse));
  }
  context.closePath();
  context.fill();
  const phone = byId('phone-body').getBoundingClientRect();
  const screen = byId('look-around').getBoundingClientRect();
  if (phone.width && screen.width) {
    const addRectangle = (rectangle, radius) =>
      context.roundRect(
        (rectangle.left - box.left) * density,
        (rectangle.top - box.top) * density,
        rectangle.width * density,
        rectangle.height * density,
        radius * density,
      );
    context.filter = 'none';
    context.globalCompositeOperation = 'destination-out';
    context.beginPath();
    addRectangle(phone, 56);
    addRectangle(screen, 44);
    context.fill('evenodd');
  }
  return mask;
}
function mirrorStar({ context, box, density }) {
  const star = starNow();
  if (!star) return;
  const share = (performance.now() - star.startedAt) / STAR_TIME;
  if (share >= 1) return;
  const strip = nightCamp().getBoundingClientRect();
  const camp = byId('camp').getBoundingClientRect();
  const waterline = strip.top - camp.top + WATERLINE * (strip.width / CAMP_WIDTH);
  const eased = 1 - (1 - share) ** 2;
  const light = eased < 0.25 ? eased / 0.25 : (1 - eased) / 0.75;
  const headX = star.headX + star.across * eased;
  const headY = star.headY + star.down * eased;
  const sway = Math.sin(performance.now() / 90) * 1.2;
  const mirrored = (x, y) => [
    (camp.left - box.left + x + sway) * density,
    (camp.top - box.top + 2 * waterline - y) * density,
  ];
  const head = mirrored(headX, headY);
  const tail = mirrored(headX - star.length * Math.cos(star.angle), headY - star.length * Math.sin(star.angle));
  const glow = context.createLinearGradient(...tail, ...head);
  glow.addColorStop(0, 'rgba(255,255,255,0)');
  glow.addColorStop(0.7, `rgba(220,230,250,${(0.3 * light).toFixed(3)})`);
  glow.addColorStop(1, `rgba(240,245,255,${(0.65 * light).toFixed(3)})`);
  context.save();
  context.strokeStyle = glow;
  context.lineWidth = 2 * density;
  context.lineCap = 'round';
  context.shadowColor = `rgba(220,232,255,${(0.4 * light).toFixed(3)})`;
  context.shadowBlur = 5 * density;
  context.beginPath();
  context.moveTo(...tail);
  context.lineTo(...head);
  context.stroke();
  context.restore();
}
const PHONE = { width: 260, height: 544.13, radius: 44 };
const SCREEN = { inset: 9, width: 242, height: 526.13 };
const PICTURE_WIDTH = 603;
const PICTURE_HEIGHT = 1311;
const SCREEN_POINTS = 402;
const ISLAND = { width: 126, height: 37.33, top: 11 };
const FACING_STEP = 402;
function layoutMode() {
  const wide = innerWidth >= 1000 && innerHeight >= 560;
  const onItsSide = innerHeight < 560 && innerWidth >= innerHeight * 1.3 && innerWidth >= 560;
  return wide || onItsSide ? 'beside' : 'stacked';
}
function sizeHeader({ width, height, narrow, short }) {
  let name = Math.round(clamp(width / 45, 28, 38));
  if (narrow) name = height < 700 ? 19 : width < 400 ? 21 : 23;
  else if (short) name = 20;
  const icon = name * ((narrow || short) && height < 700 ? 1.3 : 1.42);
  const header = byId('site-header');
  header.style.setProperty('--name-size', px(name));
  header.style.setProperty('--icon-size', px(Math.round(icon)));
  header.classList.toggle('has-rule', narrow);
  return header.getBoundingClientRect().bottom - byId('stage').getBoundingClientRect().top;
}
function textSizes(mode, width, phoneHeight) {
  if (mode === 'stacked') {
    return {
      heading: width < 400 ? 24 : width < 820 ? 26 : 34,
      line: width < 400 ? 15 : width < 820 ? 15.5 : 17,
    };
  }
  const screenHeight = (phoneHeight * SCREEN.height) / PHONE.height;
  return {
    heading: Math.round(Math.min(clamp(width / 30.5, 34, 44), Math.max(18, screenHeight * 0.1))),
    line: Math.round(Math.min(clamp(width / 58, 19, 25), Math.max(13, screenHeight * 0.06))),
  };
}
function stackWords({ width, height, narrow, top, bottom }, sizes, wordsWidth) {
  const needed = measureWords(wordsWidth, sizes);
  const headingRoom = needed.heading + Math.round(sizes.heading * 0.36) + 12;
  const lineRoom = needed.line + 10;
  const free = bottom - top - headingRoom - lineRoom;
  const phoneHeight = Math.max(150, Math.min(free - 12, narrow ? 660 : 680));
  const phoneTop = top + Math.max(headingRoom + 8, (free - phoneHeight) / 2 + headingRoom);
  const heading = byId('stop-heading').style;
  const line = byId('stop-line').style;
  heading.left = line.left = px(width / 2 - wordsWidth / 2);
  heading.width = line.width = px(wordsWidth);
  heading.textAlign = line.textAlign = 'center';
  heading.top = 'auto';
  heading.bottom = px(height - phoneTop + 14);
  line.top = px(phoneTop + phoneHeight + 12);
  line.bottom = 'auto';
  return { phoneHeight, phoneTop };
}
function placeCamp(layout) {
  const { mode, width } = layout;
  const beside = mode === 'beside';
  const inset = beside ? Math.max(28, width * 0.025) : 0;
  const scale = layout.screenHeight / CAMP_HEIGHT;
  const campWidth = CAMP_WIDTH * scale;
  layout.campLeft = inset;
  layout.campRight = width - inset;
  layout.phoneReach = Math.max(
    0,
    beside ? (width - 2 * inset) * 0.38 - layout.screenWidth / 2 - 6 : width / 2 - layout.phoneWidth / 2 - 70,
  );
  layout.trackReach = ((FACING_STEP * STOPS[LAST].facing) / 2) * scale;
  layout.stopWidth = (2 * layout.trackReach) / LAST;
  layout.dragDirection = layout.phoneReach >= layout.trackReach * 0.5 ? 1 : -1;
  const camp = byId('camp');
  camp.classList.toggle('is-beside', beside);
  Object.assign(camp.style, {
    top: px(layout.screenTop),
    height: px(layout.screenHeight),
    left: px(inset),
    right: px(inset),
  });
  const left = width / 2 - campWidth / 2 - inset + trackX(LOOK_AROUND);
  allStrips().forEach(({ style }) => {
    style.left = px(left);
    style.width = px(campWidth);
  });
}
function placePhone(layout) {
  const { centerX, phoneTop, scale, screenHeight, screenLeft, screenRadius, screenTop, screenWidth } = layout;
  const screenPixel = px(screenWidth / PICTURE_WIDTH);
  const screenMiddle = screenTop + screenHeight / 2;
  ['look-around', 'glimpse', 'tab-bar', 'screen'].forEach((id) =>
    Object.assign(byId(id).style, {
      left: px(screenLeft),
      top: px(screenTop),
      width: px(screenWidth),
      height: px(screenHeight),
      borderRadius: px(screenRadius),
    }),
  );
  byId('screen').style.setProperty('--screen-px', screenPixel);
  const download = byId('download').style;
  download.setProperty('--screen-px', screenPixel);
  download.left = px(screenLeft);
  download.width = px(screenWidth);
  download.top = px(screenMiddle - (135 * screenWidth) / PICTURE_WIDTH);
  ['previous-stop', 'next-stop'].forEach((id) => {
    const arrow = byId(id);
    arrow.style.top = px(screenMiddle - (arrow.offsetHeight || 96) / 2);
  });
  Object.assign(byId('phone-body').style, {
    left: px(centerX - layout.phoneWidth / 2),
    top: px(phoneTop),
    width: px(layout.phoneWidth),
    height: px(layout.phoneHeight),
    borderRadius: px(PHONE.radius * scale),
    borderWidth: px(SCREEN.inset * scale + 1),
  });
  const point = screenWidth / SCREEN_POINTS;
  Object.assign(byId('island').style, {
    width: px(ISLAND.width * point),
    height: px(ISLAND.height * point),
    left: px(screenLeft + screenWidth / 2 - (ISLAND.width / 2) * point),
    top: px(screenTop + ISLAND.top * point),
  });
}
function layOut() {
  const width = innerWidth;
  const height = byId('stage').clientHeight || innerHeight;
  const narrow = width <= 820;
  const mode = layoutMode();
  const headerBottom = sizeHeader({ width, height, narrow, short: height < 560 });
  const top = headerBottom + (narrow ? 20 : 16);
  const chaptersShow = placeSlider();
  const bottom = height - byId('slider-box').offsetHeight - (chaptersShow ? 38 : 18);
  const besideHeight = Math.min(bottom - top - 20, 760);
  const sizes = textSizes(mode, width, besideHeight);
  const heading = byId('stop-heading');
  heading.style.fontSize = px(sizes.heading);
  heading.dataset.size = sizes.heading;
  byId('stop-line').style.fontSize = px(sizes.line);
  let wordsWidth = 0;
  let phoneHeight = besideHeight;
  let phoneTop = top + Math.max(6, (bottom - top - phoneHeight) / 2);
  if (mode === 'stacked') {
    wordsWidth = narrow ? width - 32 : Math.min(width - 32, 600);
    ({ phoneHeight, phoneTop } = stackWords({ width, height, narrow, top, bottom }, sizes, wordsWidth));
  }
  const scale = phoneHeight / PHONE.height;
  const centerX = width / 2;
  const phoneWidth = PHONE.width * scale;
  tour.layout = {
    mode,
    width,
    height,
    narrow,
    scale,
    centerX,
    wordsWidth,
    phoneWidth,
    phoneHeight,
    phoneTop,
    screenLeft: centerX - phoneWidth / 2 + SCREEN.inset * scale,
    screenTop: phoneTop + SCREEN.inset * scale,
    screenWidth: SCREEN.width * scale,
    screenHeight: SCREEN.height * scale,
    screenRadius: (PHONE.radius - SCREEN.inset) * scale,
    phoneShift: 0,
  };
  placeCamp(tour.layout);
  placePhone(tour.layout);
  drawTabBar();
  placeWords();
  placeShades();
  drawPosition();
  placePlay();
}
const SETTLED = 0.004; 
const shift = (pixels) => `translateX(${pixels.toFixed(2)}px)`;
function drawPosition() {
  const { layout, position } = tour;
  if (!layout) return;
  const along = trackX(position);
  const phoneShift = along * phoneShare();
  layout.phoneShift = phoneShift;
  byId('phone').style.transform = shift(phoneShift);
  byId('download').style.transform = shift(phoneShift);
  byId('camp-strips').style.transform = shift(phoneShift - along);
  drawWash();
  const words = byId('stop-words').style;
  const mover = byId('words-mover').style;
  if (layout.mode === 'beside') {
    const stop = tour.wordsShown ?? tour.current;
    words.transform = 'none';
    mover.transform = shift(layout.width / 2 + phoneShift - phoneX(stop));
    mover.opacity = Math.max(0, 1 - (Math.abs(position - stop) / 0.42) ** 2).toFixed(3);
  } else {
    const room = Math.max(0, (layout.width - layout.wordsWidth) / 2 - 16);
    words.transform = shift(clamp(phoneShift, -room, room));
    mover.transform = '';
    mover.opacity = '';
  }
  blendCamp();
}
let lastPosition = -1;
function render() {
  const { position } = tour;
  drawPosition();
  const nearest = Math.round(position);
  const settled = Math.abs(position - nearest) < SETTLED;
  if (Math.abs(position - lastPosition) > 1e-4) {
    tour.direction = position > lastPosition ? 1 : -1;
    lastPosition = position;
  }
  if (nearest !== tour.current) {
    tour.current = nearest;
    showStop();
    showWords(nearest, true);
  }
  moveKnob();
  if (tour.arrivedAt !== null && (!settled || tour.arrivedAt !== nearest)) leave();
  if (settled && tour.arrivedAt === null) arrive(nearest);
  drawGlimpses();
  drawTabBar();
}
function setPosition(position) {
  tour.position = clamp(position, 0, LAST);
  render();
}
function showStop() {
  const { current } = tour;
  const stop = STOPS[current];
  loadStripsNear(current);
  loadButtonsNear(current);
  byId('previous-stop').disabled = current === 0;
  const next = byId('next-stop');
  next.classList.toggle('is-again', current === LAST);
  next.setAttribute('aria-label', current === LAST ? 'Start over from the first stop' : 'Next stop');
  byId('announcer').textContent = `Stop ${current + 1} of ${STOPS.length}, ${timeOf(current)}: ${stop.spoken}`;
  byId('stop-heading-spoken').textContent = stop.spoken;
  byId('screen-description').textContent = stop.phone;
  markStop();
}
function arrive(stop) {
  tour.arrivedAt = stop;
  tour.lastSettled = stop;
  tour.visit++;
  openScreen(stop);
  restAt(stop);
  if (stop === WAKE_UP) startSunrise();
  if (stop === LOOK_AROUND) openLookAround();
  handOverWhenIn(stop, () => isPictureIn(stop));
}
function leave() {
  takeBack();
  if (tour.arrivedAt === LOOK_AROUND) closeLookAround();
  tour.arrivedAt = null;
  tour.visit++;
  endSunrise();
  closeScreen();
}
let glideFrame = 0;
const isGliding = () => glideFrame !== 0;
function stopGliding() {
  cancelAnimationFrame(glideFrame);
  glideFrame = 0;
}
const easeGlide = (t) => 1 - (1 - t) ** 3 * (1 + 0.6 * t);
function glideTo(position) {
  stopGliding();
  if (reduceMotion) {
    setPosition(position);
    return;
  }
  const from = tour.position;
  const distance = Math.abs(position - from);
  const duration = distance < 0.6 ? 320 + 520 * distance : Math.min(1500, 560 + 330 * distance ** 0.8);
  const startedAt = performance.now();
  const step = (now) => {
    const t = Math.min(1, (now - startedAt) / duration);
    if (t >= 1) glideFrame = 0;
    setPosition(from + (position - from) * easeGlide(t));
    if (t < 1) glideFrame = requestAnimationFrame(step);
  };
  glideFrame = requestAnimationFrame(step);
}
function goTo(stop) {
  const target = clamp(stop, 0, LAST);
  tour.moved = true;
  if (Math.abs(tour.position - target) > 0.003) glideTo(target);
}
const area = byId('drag-area');
const DEAD_ZONE = 6; 
const TRAIL = 6; 
let drag = null;
let hintFrom = null;
const grabsPhone = () => tour.layout.mode === 'beside';
const swipeWidth = () => clamp(tour.layout.width * 0.42, 120, 220);
function isOnPhone({ clientX, clientY }) {
  const phone = byId('phone-body').getBoundingClientRect();
  return clientX >= phone.left && clientX <= phone.right && clientY >= phone.top && clientY <= phone.bottom;
}
function draggedTo(from, distance) {
  const { dragDirection, trackReach } = tour.layout;
  const share = phoneShare();
  const along = dragDirection > 0 ? distance / Math.max(share, 0.05) : -distance / Math.max(1 - share, 0.05);
  return clamp(positionAt(clamp(trackX(from) + along, -trackReach, trackReach)), 0, LAST);
}
function startDrag(event) {
  const beside = grabsPhone() && !isOnPhone(event);
  drag = {
    startX: event.clientX,
    from: tour.position,
    beside,
    moved: false,
    trail: [{ x: event.clientX, time: performance.now() }],
  };
  if (beside) return;
  stopGliding();
  drag.from = hintFrom ?? tour.position;
  area.setPointerCapture(event.pointerId);
  area.classList.add('is-dragging');
}
function moveDrag(event) {
  if (!drag) {
    area.style.cursor = grabsPhone() ? (isOnPhone(event) ? 'grab' : 'pointer') : '';
    return;
  }
  if (drag.beside) return;
  const distance = event.clientX - drag.startX;
  if (Math.abs(distance) > DEAD_ZONE) drag.moved = true;
  if (!drag.moved) return;
  tour.moved = true;
  setPosition(grabsPhone() ? draggedTo(drag.from, distance) : drag.from + distance / swipeWidth());
  drag.trail.push({ x: event.clientX, time: performance.now() });
  if (drag.trail.length > TRAIL) drag.trail.shift();
}
function endDrag(event) {
  if (!drag) return;
  const { startX, beside, moved, trail } = drag;
  drag = null;
  area.classList.remove('is-dragging');
  if (beside && Math.abs(event.clientX - startX) > DEAD_ZONE) return;
  if (moved) {
    const first = trail[0];
    const last = trail.at(-1);
    landDrag((last.x - first.x) / Math.max(16, last.time - first.time));
    return;
  }
  const { phoneShift, screenLeft, screenWidth } = tour.layout;
  const left = screenLeft + phoneShift;
  if (event.clientX < left - 8) goTo(tour.current - 1);
  else if (event.clientX > left + screenWidth + 8) goTo(tour.current + 1);
}
function landDrag(speed) {
  const { lastSettled, position } = tour;
  const { dragDirection } = tour.layout;
  const fast = Math.abs(speed) >= 0.15;
  let stop = Math.round(position);
  if (grabsPhone()) {
    stop = Math.round(clamp(draggedTo(position, speed * 130), position - 1.5, position + 1.5));
  } else if (fast) {
    stop = speed > 0 ? Math.ceil(position - 0.15) : Math.floor(position + 0.15);
  }
  const nudged = Math.abs(position - lastSettled) >= 0.08;
  if (stop === lastSettled && (nudged || Math.abs(speed) > 0.3)) {
    const direction = grabsPhone() ? dragDirection : 1;
    stop += nudged ? Math.sign(position - lastSettled) : direction * Math.sign(speed);
  }
  goTo(stop);
}
let scrolledAt = 0;
let settleTimer = 0;
function scrollSideways(event) {
  if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
  event.preventDefault();
  scrolledAt = performance.now();
  stopGliding();
  tour.moved = true;
  setPosition(tour.position + event.deltaX / tour.layout.stopWidth);
  clearTimeout(settleTimer);
  settleTimer = setTimeout(settle, 240);
}
function settle() {
  if (tour.sliderHeld || drag || isGliding() || performance.now() - scrolledAt < 200) return;
  const { lastSettled, position } = tour;
  let stop = Math.round(position);
  if (stop === lastSettled && Math.abs(position - lastSettled) >= 0.12) stop += Math.sign(position - lastSettled);
  stop = clamp(stop, 0, LAST);
  if (Math.abs(position - stop) > 0.003) glideTo(stop);
}
const OTHER_CONTROLS = 'input, textarea, select, [contenteditable], summary, details';
function pressKey(event) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented || !tour.inView)
    return;
  const { target } = event;
  const inTour = target.closest?.('#tour');
  if (target.closest?.(OTHER_CONTROLS) || (target !== document.body && !inTour)) return;
  const stop = {
    ArrowRight: tour.current + 1,
    ArrowLeft: tour.current - 1,
    ...(inTour ? { Home: 0, End: LAST } : {}),
  }[event.key];
  if (stop === undefined) return;
  event.preventDefault();
  goTo(stop);
}
function listenForGestures() {
  area.addEventListener('pointerdown', startDrag);
  area.addEventListener('pointermove', moveDrag);
  area.addEventListener('pointerup', endDrag);
  area.addEventListener('pointercancel', () => {
    drag = null;
    area.classList.remove('is-dragging');
  });
  byId('stage').addEventListener('wheel', scrollSideways, { passive: false });
  byId('previous-stop').addEventListener('click', () => goTo(tour.current - 1));
  byId('next-stop').addEventListener('click', () => goTo(tour.current === LAST ? 0 : tour.current + 1));
  addEventListener('keydown', pressKey);
}
const HINT_WAIT = 900; 
const LEAN = 0.35; 
const LEAN_TIME = 900;
const RETURN_TIME = 2000;
const easeLean = (t) => (1 - Math.cos(Math.PI * t)) / 2;
const easeReturn = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
function hintOnce() {
  if (reduceMotion) return;
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setTimeout(lean, HINT_WAIT);
    },
    { threshold: 0.6 },
  );
  observer.observe(byId('tour'));
}
function lean() {
  const isTaken = () => isGliding() || drag || tour.sliderHeld;
  if (motion.paused || tour.moved || isTaken() || tour.arrivedAt === null) return;
  const from = tour.position;
  const distance = from >= LAST ? -LEAN : LEAN;
  const startedAt = performance.now();
  hintFrom = from;
  const step = (now) => {
    const elapsed = now - startedAt;
    const done = isTaken() || elapsed >= LEAN_TIME + RETURN_TIME;
    const share =
      elapsed < LEAN_TIME ? easeLean(elapsed / LEAN_TIME) : 1 - easeReturn((elapsed - LEAN_TIME) / RETURN_TIME);
    tour.position = done ? from : from + distance * share;
    drawPosition();
    if (done) hintFrom = null;
    else requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const TRAVEL = reduceMotion ? 0 : 890; 
const RETURN_TRAVEL = 1500; 
const RING_LENGTH = 113.1; 
const LABELS = { play: 'Play the day', pause: 'Pause the day', again: 'Play the day again' };
let playing = false;
let nextTimer = 0;
let ring = null;
const restTime = (stop) => STOPS[stop].dwell * SLOWER;
const stopHere = () => Math.round(tour.position);
function playLength() {
  const total = STOPS.slice(1).reduce((sum, _, i) => sum + TRAVEL + restTime(i + 1), 0);
  const seconds = Math.round(total / 5000) * 5;
  if (seconds < 90) return `${seconds} s`;
  return `${Math.floor(seconds / 60)} min${seconds % 60 ? ` ${seconds % 60} s` : ''}`;
}
function showState(state) {
  const button = byId('play');
  button.dataset.state = state;
  button.setAttribute('aria-label', `${LABELS[state]}, ${playLength()}`);
}
function fillRing(duration) {
  ring?.cancel();
  ring = byId('play-ring').animate([{ strokeDashoffset: RING_LENGTH }, { strokeDashoffset: 0 }], {
    duration,
    easing: 'linear',
    fill: 'forwards',
  });
}
function emptyRing() {
  ring?.cancel();
  ring = null;
}
function playNext() {
  if (!playing) return;
  const stop = stopHere();
  if (stop >= LAST) {
    playing = false;
    emptyRing();
    showState('again');
    return;
  }
  fillRing(TRAVEL + restTime(stop + 1));
  goTo(stop + 1);
}
function restAt(stop) {
  if (!playing) return;
  clearTimeout(nextTimer);
  nextTimer = setTimeout(playNext, restTime(stop));
}
function startPlaying() {
  playing = true;
  showState('pause');
  tour.moved = true;
  if (stopHere() < LAST) {
    playNext();
    return;
  }
  fillRing(RETURN_TRAVEL + restTime(0));
  goTo(0);
}
function stopPlaying() {
  if (!playing) return;
  playing = false;
  clearTimeout(nextTimer);
  emptyRing();
  showState('play');
}
const togglePlaying = () => (playing ? stopPlaying() : startPlaying());
function listenForPlay() {
  byId('play').addEventListener('click', () => {
    if (!playing && motion.paused) pauseMotion(false);
    togglePlaying();
  });
  const stopUnlessPlay = ({ target }) => {
    if (!target.closest('#play')) stopPlaying();
  };
  const stage = byId('stage');
  stage.addEventListener('pointerdown', stopUnlessPlay, { capture: true, passive: true });
  stage.addEventListener('touchstart', stopUnlessPlay, { capture: true, passive: true });
  stage.addEventListener('wheel', stopPlaying, { capture: true, passive: true });
  addEventListener(
    'keydown',
    (event) => {
      const { target, key } = event;
      if (!target.closest?.('#tour') || target.id === 'play') return;
      if (key === ' ' && !target.closest('button, a')) {
        event.preventDefault();
        togglePlaying();
      } else {
        stopPlaying();
      }
    },
    true,
  );
}
function placePlay() {
  const stage = byId('stage').getBoundingClientRect();
  const slider = byId('slider-box').getBoundingClientRect();
  const middle = slider.top - stage.top + slider.height / 2;
  const left = Math.max(6, slider.left - stage.left - 64);
  const top = middle - 20;
  const button = byId('play');
  button.style.left = px(left);
  button.style.top = px(top);
  showState(button.dataset.state);
  const pause = byId('pause-motion');
  pause.style.left = px(Math.min(stage.width - pause.offsetWidth - 6, slider.right - stage.left + 12));
  pause.style.top = px(middle - pause.offsetHeight / 2);
  const length = byId('play-length');
  length.textContent = playLength();
  const width = length.offsetWidth;
  const fitsBeside = left - width - 10 >= 8;
  length.style.left = px(fitsBeside ? left - width - 10 : left + 20 - width / 2);
  length.style.top = px(fitsBeside ? top + 14 : top - 17);
}
function restOrResume() {
  if (isResting()) {
    stopPlaying();
    holdScreen();
    stopSky();
  } else {
    releaseScreen();
    resumeSky();
  }
}
function pauseMotion(paused) {
  savePause(paused);
  const button = byId('pause-motion');
  button.setAttribute('aria-pressed', paused);
  button.querySelector('span').textContent = paused ? 'Motion paused' : 'Pause motion';
  restOrResume();
}
function setOutOfSight(outOfSight) {
  if (motion.outOfSight === outOfSight) return;
  motion.outOfSight = outOfSight;
  restOrResume();
}
function listenForPause() {
  byId('pause-motion').addEventListener('click', () => pauseMotion(!motion.paused));
  document.addEventListener('visibilitychange', () => setOutOfSight(document.hidden || !tour.inView));
  new IntersectionObserver(
    ([entry]) => {
      tour.inView = entry.isIntersecting;
      setOutOfSight(document.hidden || !tour.inView);
    },
    { threshold: 0.15 },
  ).observe(byId('tour'));
}
const HOOD = [
  639, 639, 639, 639, 639, 639, 639, 639, 639, 639, 639, 638, 635, 633, 630, 627, 622, 614, 608, 604, 601, 597, 595,
  588, 584, 583, 582, 583, 586, 586, 585, 584, 582, 581, 578, 575, 571, 569, 565, 562, 560, 556, 553, 550, 547, 543,
  539, 534, 528, 522, 516, 511, 506, 501, 496, 491, 487, 487, 487, 483, 478, 473, 470, 464, 456, 448, 436, 424, 408,
  391, 378, 376, 377, 380, 398, 402, 418, 435, 445, 452, 464, 475, 486, 497, 505, 512, 517, 521, 524, 529, 534, 538,
  542, 546, 551, 555, 555, 559, 563, 570, 572, 574, 576, 579, 583, 588, 588, 590, 593, 596, 599, 601, 603, 606, 608,
  611, 614, 617, 618, 618, 620, 622, 623, 625, 629, 633, 635, 637, 640,
];
const GROUND = 640;
function ridgePath(width) {
  const isNarrow = width < 700;
  const hood = Math.min(400, width * 0.64);
  const middle = width * (isNarrow ? 0.33 : 0.2);
  const left = Math.max(0, Math.min(middle - hood / 2, 24));
  const step = hood / (HOOD.length - 1);
  const points = HOOD.map((y, i) => `L${(left + i * step).toFixed(1)} ${(((y - GROUND) * step) / 16).toFixed(1)}`);
  return `M0 0${points.join('')}L${width} 0`;
}
function ridgeStencil({ path, windowWidth, left, foot, climb }) {
  const soft = climb * 0.72;
  const above = Math.round(climb + soft);
  const canvas = Object.assign(document.createElement('canvas'), { width: windowWidth, height: above + foot });
  const pen = canvas.getContext('2d');
  pen.translate(left, above);
  const land = new Path2D(`${path}L${windowWidth} 0V${foot + 4}H${-left - 4}V0Z`);
  pen.lineJoin = 'round';
  const layers = 24;
  for (let i = 0; i < layers; i++) {
    pen.strokeStyle = 'rgb(0 0 0 / 0.14)';
    pen.lineWidth = mix(2 * soft, 0, i / layers);
    pen.stroke(land);
  }
  pen.fill(land);
  return { image: `url(${canvas.toDataURL()})`, height: px(above + foot) };
}
const SUNRISE_HOUR = 5.4;
const SUNSET_HOUR = 19.4;
const MOONRISE_HOUR = 20.3;
const MOONSET_HOUR = 28.4;
const SKY_COLORS = [
  { hour: 4, name: 'dawn' },
  { hour: 6.2, name: 'morning' },
  { hour: 9, name: 'day' },
  { hour: 15.5, name: 'day' },
  { hour: 19.2, name: 'dusk' },
  { hour: 21.4, name: 'evening' },
  { hour: 25, name: 'night' },
  { hour: 28.5, name: 'late' },
  { hour: 99, name: 'late' },
];
const TIMES_OF_DAY = [
  { until: 7, words: 'First light' },
  { until: 16.6, words: 'By day' },
  { until: 20.2, words: 'In the evening' },
  { until: 28.6, words: 'At night' },
  { until: 99, words: '' },
];
const STILL_HOURS = [
  { until: 14, hour: 10 },
  { until: 20, hour: 17.6 },
  { until: 28.4, hour: 23 },
  { until: 99, hour: 30 },
];
const FOLLOWS = 2.6;
const FASTEST = 4;
const TOO_FAR = 10;
const AWAY_TIME = 400;
const SUN_RADIUS = 7;
const MOON_RADIUS = 8;
const SKY_ROOM = 150;
function moonlitPath(age) {
  const isWaxing = age < 0.5;
  const r = MOON_RADIUS;
  const bulge = Math.cos(age * 2 * Math.PI) * r;
  const side = isWaxing ? 1 : 0;
  const inner = bulge > 0 === isWaxing ? 0 : 1;
  return `M0 ${-r}A${r} ${r} 0 0 ${side} 0 ${r}A${Math.abs(bulge).toFixed(2)} ${r} 0 0 ${inner} 0 ${-r}Z`;
}
function withPaces(places) {
  const paces = places.slice(1).map(({ y, hour }, i) => (hour - places[i].hour) / (y - places[i].y));
  return places.map((place, i) => {
    const [before = 0, after = 0] = [paces[i - 1], paces[i]];
    return { ...place, pace: before && after ? (2 * before * after) / (before + after) : 0 };
  });
}
const topOf = (element) => element.getBoundingClientRect().top + scrollY;
function startDay() {
  const day = document.querySelector('.day');
  const find = (selector) => day.querySelector(selector);
  const findAll = (selector) => [...day.querySelectorAll(selector)];
  const heading = find('.intro h2');
  const intro = find('.intro');
  const nav = find('.section-nav');
  const links = findAll('.section-links li:not(.phones-only) a');
  const linked = links.map((link) => find(link.getAttribute('href')));
  const features = linked.filter((section) => section.id !== 'price');
  const skyAtFoot = find('.day-sky.is-foot');
  const skyAtTop = find('.sky-at-top');
  const edgeAtTop = find('.sky-edge.is-top');
  const edgeAtFoot = find('.sky-edge.is-foot');
  const caption = find('.time-of-day');
  const steps = find('.section-steps');
  const ending = byId('closing');
  const footer = document.querySelector('.ending footer');
  let sizes = null;
  let featureHours = [];
  let drawnFor = '';
  const drawRidge = ({ windowWidth, left, across, foot, climb }) => {
    const wanted = [windowWidth, left, across, foot].join();
    if (wanted === drawnFor) return;
    drawnFor = wanted;
    const path = ridgePath(across);
    day.style.setProperty('--left', px(left));
    findAll('.ridge-line, .sun-and-moon').forEach((drawing) => {
      drawing.setAttribute('viewBox', `0 ${-SKY_ROOM} ${across} ${SKY_ROOM + 2}`);
      drawing.setAttribute('width', across);
      drawing.setAttribute('height', SKY_ROOM + 2);
    });
    find('#over-ridge path').setAttribute('d', `${path}V${-SKY_ROOM}H0Z`);
    find('.ridge-line > path').setAttribute('d', path);
    const { image, height } = ridgeStencil({ path, windowWidth, left, foot, climb });
    skyAtFoot.style.setProperty('--stencil', image);
    skyAtFoot.style.setProperty('--stencil-height', height);
  };
  const measure = () => {
    const windowWidth = document.documentElement.clientWidth;
    const height = innerHeight;
    const { left, width: across } = heading.getBoundingClientRect();
    const style = getComputedStyle(day);
    const [foot, climb] = ['--foot', '--climb'].map((name) => parseFloat(style.getPropertyValue(name)));
    drawRidge({ windowWidth, left, across, foot, climb });
    const start = topOf(day);
    const rest = topOf(ending);
    const [behind, over] = findAll('.day-sky-track');
    behind.style.height = px(topOf(footer) - start);
    over.style.height = px(topOf(footer) + footer.offsetHeight - start);
    find('.ridge-track').style.height = px(rest + foot - start);
    const row = topOf(intro) + intro.offsetHeight + parseFloat(getComputedStyle(nav).marginTop);
    day.style.setProperty('--sky-starts', px(Math.round(row - start)));
    const hasLinksOnTop = getComputedStyle(nav).position === 'sticky';
    const places = [intro, ...linked, find('#good-to-know'), ending].map(topOf);
    const [atIntro, atPodcasts, atAlarms, atSleep, atSky, atPrice, atFacts, atEnding] = places;
    const hours = withPaces([
      { y: atIntro - height * 0.35, hour: 4.6 },
      { y: mix(atIntro, atPodcasts, 0.6), hour: 6.2 },
      { y: atPodcasts, hour: 7.4 },
      { y: mix(atPodcasts, atAlarms, 0.5), hour: 12 },
      { y: atAlarms, hour: 16.4 },
      { y: mix(atAlarms, atSleep, 0.72), hour: 19.4 },
      { y: atSleep, hour: 20.6 },
      { y: atSky, hour: 24 },
      { y: mix(atSky, atPrice, 0.85), hour: 28.4 },
      { y: atFacts, hour: 30 },
      { y: atEnding, hour: 31 },
    ]);
    const right = windowWidth - left - across;
    sizes = {
      height,
      across,
      climb,
      left,
      right,
      hours,
      atIntro,
      atEnding,
      row,
      hasLinksOnTop,
      coversFrom: hasLinksOnTop ? row : start,
      restsAt: rest + foot - height,
      start,
    };
    featureHours = features.map((section) => hourAt(topOf(section)));
    turn();
  };
  const hourAt = (y) => {
    const { hours } = sizes;
    const next = hours.findIndex((place) => y < place.y);
    if (next === 0) return hours[0].hour;
    if (next < 0) return hours.at(-1).hour;
    const [from, to] = [hours[next - 1], hours[next]];
    const share = shareBetween(from.y, to.y, y);
    const swing = from.pace * share * (1 - share) ** 2 - to.pace * share ** 2 * (1 - share);
    return mix(from.hour, to.hour, smooth(share)) + swing * (to.y - from.y);
  };
  const colorSky = (hour) => {
    const next = Math.max(
      1,
      SKY_COLORS.findIndex((color) => color.hour > hour),
    );
    const [from, to] = [SKY_COLORS[next - 1], SKY_COLORS[next]];
    day.style.setProperty('--sky-from', `var(--${from.name})`);
    day.style.setProperty('--sky-to', `var(--${to.name})`);
    day.style.setProperty('--sky-from-low', `var(--${from.name}-low)`);
    day.style.setProperty('--sky-to-low', `var(--${to.name}-low)`);
    day.style.setProperty('--sky-share', `${(shareBetween(from.hour, to.hour, hour) * 100).toFixed(1)}%`);
  };
  const putInSky = (selector, share) => {
    const { across, climb } = sizes;
    const isUp = share > 0 && share < 1;
    const x = across * mix(across < 700 ? 0.4 : 0.235, 0.95, share);
    const y = mix(SUN_RADIUS * 1.6, SUN_RADIUS * 1.2, share) - climb * Math.sin(Math.PI * share);
    findAll(selector).forEach((body) => {
      body.style.display = isUp ? '' : 'none';
      body.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
    });
  };
  const moveSunAndMoon = (hour) => {
    putInSky('.sun', (hour - SUNRISE_HOUR) / (SUNSET_HOUR - SUNRISE_HOUR));
    const night = (hour - MOONRISE_HOUR) / (MOONSET_HOUR - MOONRISE_HOUR);
    putInSky('.moon', night);
    const lit = moonlitPath(mix(0.08, 0.92, shareBetween(0, 1, night)));
    findAll('.moon-lit').forEach((path) => path.setAttribute('d', lit));
  };
  const tintSunAndMoon = (hour) => {
    const at = Math.max(
      0,
      featureHours.findLastIndex((from) => from - 1 < hour),
    );
    const tintOf = (section) => section.style.getPropertyValue('--tint');
    day.style.setProperty('--orb-from', tintOf(features[Math.max(0, at - 1)]));
    day.style.setProperty('--orb-to', tintOf(features[at]));
    day.style.setProperty('--orb-share', `${(100 * smooth(shareBetween(-1, 1, hour - featureHours[at]))).toFixed(1)}%`);
  };
  const moveRidge = (shown) => {
    const { height, atIntro, across, left, right, restsAt } = sizes;
    const covers = smooth(shareBetween(atIntro - height * 0.7, atIntro - height * 0.42, scrollY));
    day.style.setProperty('--shown', shown);
    steps.classList.toggle('is-shown', shown > 0.5);
    const opened = smooth(shareBetween(restsAt - 300, restsAt, scrollY));
    find('.ridge-reach').setAttribute(
      'd',
      `M0 0H${(-left * opened).toFixed(1)}M${across} 0H${(across + right * opened).toFixed(1)}`,
    );
    const stays = 1 - smooth(shareBetween(restsAt + 60, restsAt + 170, scrollY));
    skyAtFoot.style.opacity = covers * stays;
    day.style.setProperty('--in-sky', shown * stays);
    edgeAtFoot.hidden = covers < 1 || scrollY > restsAt;
  };
  const moveLinks = () => {
    const { height, row, atEnding, hasLinksOnTop, coversFrom } = sizes;
    const stays = 1 - smooth(shareBetween(atEnding - height * 0.98, atEnding - height * 0.8, scrollY));
    const clears = smooth(shareBetween(atEnding - height * 0.78, atEnding - height * 0.56, scrollY));
    nav.style.setProperty('--pinned', hasLinksOnTop ? smooth(shareBetween(row - 110, row, scrollY)).toFixed(3) : 0);
    nav.style.opacity = stays;
    nav.style.visibility = stays > 0.02 ? '' : 'hidden';
    const covers = shareBetween(coversFrom, coversFrom + 50, scrollY) * (hasLinksOnTop ? 1 - clears : 1);
    skyAtTop.style.opacity = covers;
    edgeAtTop.hidden = covers < 0.1;
    const current = linked.findLast((section) => section.getBoundingClientRect().top < height * 0.5);
    links.forEach((link, i) => {
      if (linked[i] === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  const paintSky = (hour) => {
    colorSky(hour);
    const { words } = TIMES_OF_DAY.find(({ until }) => hour < until);
    if (words) caption.textContent = words;
    caption.classList.toggle('is-out', !words);
  };
  const orbs = findAll('.sun-and-moon');
  let pageHour = 0;
  let hour = null;
  let speed = 0;
  let paintedAt = 0;
  let awaySince = 0;
  let isFollowing = false;
  const showOrbs = (isShown) => orbs.forEach((orb) => orb.classList.toggle('is-away', !isShown));
  const paintOrbs = () => {
    moveSunAndMoon(reduceMotion ? STILL_HOURS.find(({ until }) => hour < until).hour : hour);
    tintSunAndMoon(hour);
  };
  const jump = () => {
    hour = pageHour;
    speed = 0;
    paintOrbs();
  };
  const follow = (now) => {
    const seconds = clamp((now - paintedAt) / 1000, 0, 1 / 30);
    paintedAt = now;
    const ahead = pageHour - hour;
    if (awaySince) {
      if (now - awaySince > AWAY_TIME) {
        jump();
        if (Math.abs(ahead) < 0.05) awaySince = 0;
        showOrbs(!awaySince);
      }
    } else if (Math.abs(ahead) > TOO_FAR) {
      awaySince = now;
      showOrbs(false);
    } else {
      speed = clamp(speed + FOLLOWS * (FOLLOWS * ahead - 2 * speed) * seconds, -FASTEST, FASTEST);
      hour += speed * seconds;
      paintOrbs();
    }
    isFollowing = Boolean(awaySince) || Math.abs(pageHour - hour) > 0.01 || Math.abs(speed) > 0.02;
    if (isFollowing) requestAnimationFrame(follow);
  };
  const followPage = (isOverDay) => {
    pageHour = hourAt(scrollY + sizes.height * 0.55);
    paintSky(pageHour);
    if (hour === null || !isOverDay || reduceMotion) jump();
    else if (!isFollowing) {
      isFollowing = true;
      paintedAt = performance.now();
      requestAnimationFrame(follow);
    }
  };
  const turn = () => {
    const { height, atIntro, atEnding, start } = sizes;
    const shown = smooth(shareBetween(atIntro - height * 0.4, atIntro - height * 0.1, scrollY));
    followPage(shown > 0);
    moveRidge(shown);
    moveLinks();
    day.style.setProperty('--middle', px(Math.max(0, scrollY + height / 2 - start)));
    document.documentElement.classList.toggle('is-at-ending', scrollY > atEnding - height / 2);
  };
  let frame = 0;
  addEventListener(
    'scroll',
    () => {
      if (frame || !sizes) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        turn();
      });
    },
    { passive: true },
  );
  addEventListener('resize', measure);
  new ResizeObserver(measure).observe(day);
  document.fonts.ready.then(measure);
}
const GLIDE_TIME = 1200;
const NEXT_UP_TINT = 'var(--moss)';
function startSectionSteps() {
  const [up, down] = document.querySelectorAll('.section-steps button');
  const ending = byId('closing');
  const sections = [...document.querySelectorAll('.day .intro, .day .section'), ending];
  const findStops = () => {
    const room = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const end = document.documentElement.scrollHeight - innerHeight;
    return sections.reduce((found, section) => {
      const { top, bottom } = section.getBoundingClientRect();
      if (section.id === 'good-to-know' && bottom + scrollY <= found.at(-1).y + innerHeight) return found;
      const y = Math.min(end, Math.round(top + scrollY - (section === ending ? 0 : room)));
      return [...found, { y, tint: section.style.getPropertyValue('--tint') || NEXT_UP_TINT }];
    }, []);
  };
  let stops = [];
  let headedFor = null;
  let glideTimer = 0;
  const place = () => headedFor ?? scrollY;
  const stopAbove = () => stops.findLast(({ y }) => y < place() - 8);
  const stopBelow = () => stops.find(({ y }) => y > place() + 8);
  const paint = () => {
    [
      [up, stopAbove()],
      [down, stopBelow()],
    ].forEach(([button, stop]) => {
      button.setAttribute('aria-disabled', !stop);
      button.style.setProperty('--goes-to', stop?.tint ?? NEXT_UP_TINT);
    });
  };
  const measure = () => {
    stops = findStops();
    paint();
  };
  const arrive = () => (headedFor = null);
  const step = (findStop) => () => {
    stops = findStops();
    const stop = findStop();
    if (!stop) return;
    headedFor = stop.y;
    paint();
    clearTimeout(glideTimer);
    glideTimer = setTimeout(arrive, GLIDE_TIME);
    scrollTo({ top: stop.y, behavior: reduceMotion ? 'instant' : 'smooth' });
  };
  up.addEventListener('click', step(stopAbove));
  down.addEventListener('click', step(stopBelow));
  addEventListener('scrollend', arrive);
  addEventListener('wheel', arrive, { passive: true });
  addEventListener('touchmove', arrive, { passive: true });
  addEventListener('scroll', () => requestAnimationFrame(paint), { passive: true });
  addEventListener('resize', measure);
  new ResizeObserver(measure).observe(document.querySelector('.day'));
}
function listenForMore() {
  document.querySelectorAll('.show-more').forEach((button) => {
    const [word] = button.childNodes;
    const section = button.closest('.section');
    const more = `${section.querySelectorAll('.is-extra').length} more`;
    word.data = more;
    button.addEventListener('click', () => {
      const place = button.getBoundingClientRect().top;
      const isOpen = section.classList.toggle('is-open');
      word.data = isOpen ? 'Less' : more;
      if (isOpen) {
        const first = section.querySelector('.is-extra');
        first.tabIndex = -1;
        first.focus({ preventScroll: true });
      } else {
        scrollBy({ top: button.getBoundingClientRect().top - place, behavior: 'instant' });
      }
    });
  });
}
const TURN_TIME = 6000; 
let showsPaused = reduceMotion || motion.paused;
const refreshers = [];
function pauseShows(paused) {
  showsPaused = paused;
  refreshers.forEach((refresh) => refresh());
}
function listenForShows(section) {
  const shows = [...section.querySelectorAll('.shows-list li')];
  const [pause, previous, next] = section.querySelectorAll('.shows-controls button');
  const groups = Math.ceil(shows.length / 3);
  let current = 0;
  let timer = 0;
  let onScreen = false;
  let held = false;
  const turnTo = (group) => {
    current = (group + groups) % groups;
    shows.forEach((show) => show.classList.toggle('is-showing', Number(show.dataset.group) === current));
  };
  const schedule = () => {
    clearTimeout(timer);
    if (showsPaused || !onScreen || held || document.hidden) return;
    timer = setTimeout(() => {
      turnTo(current + 1);
      schedule();
    }, TURN_TIME);
  };
  const turnBy = (step) => () => {
    turnTo(current + step);
    schedule();
  };
  const hold = (holds) => {
    held = holds;
    schedule();
  };
  const refresh = () => {
    pause.classList.toggle('is-paused', showsPaused);
    pause.setAttribute('aria-label', showsPaused ? 'Play the shows' : 'Pause the shows');
    schedule();
  };
  pause.addEventListener('click', () => pauseShows(!showsPaused));
  previous.addEventListener('click', turnBy(-1));
  next.addEventListener('click', turnBy(1));
  section.addEventListener('pointerenter', ({ pointerType }) => {
    if (pointerType === 'mouse') hold(true);
  });
  section.addEventListener('pointerleave', () => hold(false));
  section.addEventListener('focusin', () => {
    if (!showsPaused && section.querySelector(':focus-visible')) pauseShows(true);
  });
  document.addEventListener('visibilitychange', schedule);
  new IntersectionObserver(
    (entries) => {
      onScreen = entries.at(-1).isIntersecting;
      schedule();
    },
    { threshold: 0.6 },
  ).observe(section);
  refreshers.push(refresh);
  refresh();
}
function startShows() {
  document.querySelectorAll('.shows').forEach(listenForShows);
  onPauseChange((paused) => pauseShows(paused || reduceMotion));
}
const FIRST_WAIT = 900;
const nextWait = () => 7000 + Math.random() * 7000;
const NIGHT_WIDTH = 2240;
const SUMMIT = 375;
const CLOUDS = [
  { left: 0, right: 780, top: 262, bottom: 316 },
  { left: 1525, right: 2192, top: 298, bottom: 342 },
];
function startEnding() {
  const ending = document.getElementById('closing');
  const star = ending.querySelector('.shooting-star');
  const words = ending.querySelector('h2');
  const badge = ending.querySelector('.app-store');
  let timer = 0;
  let onScreen = false;
  let seen = false;
  const findSky = (isRight) => {
    const box = ending.getBoundingClientRect();
    const button = badge.querySelector('a').getBoundingClientRect();
    const middle = { left: box.left + box.width / 2, right: box.left + box.width / 2 };
    const { left: untilX, right: fromX } = button.width ? button : middle;
    const picture = ending.querySelector(':scope > img').getBoundingClientRect();
    const scale = picture.width / NIGHT_WIDTH;
    const inEnding = (x, y) => [picture.left - box.left + x * scale, picture.top - box.top + y * scale];
    return {
      left: isRight ? fromX - box.left : 0,
      right: isRight ? box.width : untilX - box.left,
      top: words.getBoundingClientRect().bottom - box.top,
      bottom: inEnding(0, SUMMIT)[1],
      clouds: CLOUDS.map((cloud) => {
        const [left, top] = inEnding(cloud.left, cloud.top);
        const [right, bottom] = inEnding(cloud.right, cloud.bottom);
        return { left, top, right, bottom };
      }),
    };
  };
  const choosePath = (isFirst) => {
    const isRight = isFirst || Math.random() < 0.5;
    const sky = findSky(isRight);
    const room = sky.right - sky.left;
    const length = clamp(room * 0.5, 40, 130) * (isFirst ? 1 : 0.6 + Math.random() * 0.4);
    const slope = isFirst ? 17 : 12 + Math.random() * 10;
    const angle = isFirst || Math.random() < 0.5 ? 180 - slope : slope;
    const { across, down } = starTravel(angle, length);
    const tail = down / STAR_TRAVEL;
    const spare = Math.max(0, room - Math.abs(across));
    const start = sky.left + spare * (isFirst ? 0.12 : Math.random()) + (across < 0 ? -across : 0);
    const spareHeight = Math.max(0, sky.bottom - sky.top - tail - down);
    const y = sky.top + tail + spareHeight * (isFirst ? 0.3 : Math.random());
    const isClear = Array.from({ length: 11 }, (_, i) => i / 10).every((share) => {
      const [headX, headY] = [start + across * share, y + down * share];
      return !sky.clouds.some(
        ({ left, top, right, bottom }) => headX > left && headX < right && headY > top - 6 && headY < bottom + 6,
      );
    });
    return { x: start, y, angle, length, thickness: room < 300 ? 1.5 : 2, isClear };
  };
  const cross = () => {
    let path = choosePath(!seen);
    for (let tries = 0; tries < 12 && !path.isClear; tries++) path = choosePath(false);
    if (path.isClear) drawStar(star, path);
    seen = true;
    timer = setTimeout(cross, nextWait());
  };
  const schedule = () => {
    clearTimeout(timer);
    if (onScreen && !reduceMotion && !motion.paused && !document.hidden) timer = setTimeout(cross, FIRST_WAIT);
  };
  new IntersectionObserver(
    (entries) => {
      onScreen = entries.at(-1).isIntersecting;
      schedule();
    },
    { rootMargin: '0px 0px -15% 0px', threshold: 1 },
  ).observe(words);
  document.addEventListener('visibilitychange', schedule);
  onPauseChange(schedule);
}
function listenForSizes() {
  addEventListener('resize', () => {
    forgetLake();
    layOut();
  });
  let frame = 0;
  const layOutSoon = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      layOut();
    });
  };
  const observer = new ResizeObserver(layOutSoon);
  ['site-header', 'chapters', 'slider-box', 'stage'].forEach((id) => observer.observe(byId(id)));
  document.fonts.ready.then(layOutSoon);
  byId('site-header').querySelector('img').addEventListener('load', layOutSoon);
}
function startTour() {
  drawCamp();
  listenForGestures();
  listenForSizes();
  listenForPlay();
  listenForPause();
  drawChapters();
  drawSlider();
  layOut();
  showStop();
  showWords(tour.current, false);
  render();
  pauseMotion(motion.paused);
  tour.moved = tour.current > 0;
  document.documentElement.classList.add('tour-ready');
  hintOnce();
}
startTour();
startDay();
startSectionSteps();
listenForMore();
startShows();
startEnding();
})();
