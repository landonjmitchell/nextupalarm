(() => {
'use strict';
const MIDNIGHT = 24 * 60;
const searchRow = (top) => ({ left: 10, top, width: 583, height: 74 });
const libraryRow = (row) => {
  const [top, height] = LIBRARY[row];
  return { left: 12, top, width: 579, height };
};
const LIBRARY =
  document.documentElement.lang === 'es'
    ? { queue: [198, 70], latest: [270, 88], downloaded: [361, 69], favorites: [433, 70] }
    : { queue: [198, 70], latest: [271, 70], downloaded: [343, 70], favorites: [415, 70] };
const STOPS = [
  {
    name: 'Conoce Next Up',
    minute: 9 * 60 + 41,
    strip: 'tue-0941',
    facing: 0,
    tabBar: 'moss-nu',
    dwell: 4500,
    heading: 'Conoce Next Up, <span class="tinted">tu reproductor<br>de podcasts para cada día.</span>',
    line: ['Con despertador, temporizador para dormir / y ruido blanco incluidos, / bajo un cielo que sigue el ritmo de tu día.', 'Con despertador, temporizador para dormir / y ruido blanco incluidos, bajo un cielo / que sigue el ritmo de tu día.', 'Con despertador, temporizador / para dormir y ruido blanco incluidos, / bajo un cielo que sigue el ritmo de tu día.'],
    spoken: 'Conoce Next Up, tu reproductor de podcasts para cada día.',
    phone:
      'En el teléfono: la pantalla principal de Next Up a las 9:41 a.m., con el monte Hood bajo un cielo de mañana. Psicología al Desnudo suena en Reproduciendo ahora, con los controles, el temporizador para dormir y el volumen, y arriba la alarma de mañana a las 7:15 a.m. con Efemérides.',
    screen: { picture: 's1-opening-view' },
  },
  {
    name: 'Buscar',
    minute: 11 * 60 + 20,
    strip: 'tue-1120',
    facing: 1,
    tabBar: 'coral-pod',
    dwell: 13200,
    heading: 'Encuentra tu dosis diaria de<br><span class="turning tinted">{ending}</span>',
    line: ['Busca programas, episodios y temas, / o importa tus programas desde Apple Podcasts / y otras apps de podcasts.', 'Busca programas, episodios y temas, / o importa tus programas / desde Apple Podcasts / y otras apps de podcasts.'],
    stackedLine: ['Busca programas, episodios y temas, / o importa tus programas de Apple Podcasts / y otras apps de podcasts.', 'Busca programas, episodios y temas, / o importa tus programas / de Apple Podcasts y otras apps de podcasts.'],
    spoken: 'Encuentra tu dosis diaria de cuentos, deportes, misterios, comedia o ciencia.',
    phone:
      'En el teléfono: Buscar, con búsquedas recientes de ciencia, cuentos, deportes, misterios, comedia, afirmaciones, clases de inglés e historias de fogata. Luego se busca “ciencia” y aparecen los resultados de podcasts de Apple.',
    screen: {
      picture: 's2-search',
      ending: 'cuentos.',
      highlight: searchRow(436),
      highlightLeads: true,
      turnsFrom: 2300,
      turnsEvery: 14710,
      turns: [
        [0, { ending: 'deportes.', highlight: searchRow(515) }],
        [1800, { ending: 'misterios.', highlight: searchRow(592) }],
        [3600, { ending: 'comedia.', highlight: searchRow(668) }],
        [5400, { ending: 'ciencia.', highlight: searchRow(357) }],
        [7900, { picture: 's2-results', highlight: null }],
        [12400, { picture: 's2-search', highlight: searchRow(357) }],
        [12910, { ending: 'cuentos.', highlight: searchRow(436) }],
      ],
    },
  },
  {
    name: 'Tus programas',
    minute: 14 * 60 + 30,
    strip: 'tue-1430',
    facing: 2,
    tabBar: 'coral-pod',
    dwell: 12850,
    heading: '<span class="turning">{ending}</span>',
    line: ['Recibe los episodios nuevos en cuanto salen, / descárgalos y guarda tus favoritos.', 'Recibe los episodios nuevos / en cuanto salen, / descárgalos y guarda tus favoritos.', 'Recibe los episodios nuevos / en cuanto salen, descárgalos / y guarda tus favoritos.'],
    spoken:
      'Suscríbete a los programas que te encantan. Organiza lo que sigue en tu Cola. Mira lo nuevo de cada programa. Descarga episodios para escucharlos sin conexión. Guarda tus episodios favoritos.',
    phone:
      'En el teléfono: la pestaña Podcasts, con filas para la Cola, los episodios nuevos, las descargas y los favoritos, y una cuadrícula de portadas.',
    screen: {
      picture: 's3-library',
      ending: '<span class="tinted">Suscríbete</span> a los programas<br>que te encantan.',
      turnsFrom: 3000,
      turnsEvery: 12500,
      turns: [
        [
          0,
          {
            ending: 'Organiza lo que sigue<br>en tu <span class="tinted">Cola</span>.',
            highlight: libraryRow('queue'),
          },
        ],
        [
          2500,
          { ending: 'Mira <span class="tinted">lo nuevo</span><br>de cada programa.', highlight: libraryRow('latest') },
        ],
        [
          5000,
          {
            ending: '<span class="tinted">Descarga</span> episodios para<br>escucharlos sin conexión.',
            highlight: libraryRow('downloaded'),
          },
        ],
        [
          7500,
          { ending: 'Guarda tus episodios<br><span class="tinted">favoritos</span>.', highlight: libraryRow('favorites') },
        ],
        [10000, { ending: '<span class="tinted">Suscríbete</span> a los programas<br>que te encantan.', highlight: null }],
      ],
    },
  },
  {
    name: 'Reproduciendo ahora',
    minute: 19 * 60 + 40,
    strip: 'tue-1940',
    facing: 3,
    tabBar: 'coral-nu4',
    dwell: 7000,
    heading: 'Elige qué escuchar,<br>mira <span class="tinted">qué sigue</span>.',
    line: ['Cambia la velocidad / o lee la transcripción mientras escuchas. // Elige el siguiente episodio / del programa o de tu Cola.', 'Cambia la velocidad / o lee la transcripción / mientras escuchas. // Elige el siguiente episodio / del programa o de tu Cola.'],
    stackedLine: ['Cambia la velocidad o lee la transcripción. // Elige el siguiente episodio / del programa o de tu Cola.', 'Cambia la velocidad / o lee la transcripción. // Elige el siguiente episodio / del programa o de tu Cola.'],
    spoken: 'Elige qué escuchar, mira qué sigue.',
    phone:
      'En el teléfono: Reproduciendo ahora a las 7:40 p.m., con el episodio “María Antonieta y el pollo Mike” de La Ciencia Pop y sus capítulos marcados en la barra. Debajo, los controles, los botones de la transcripción y los capítulos, y el siguiente episodio.',
    screen: { picture: 's4-now-playing.ui' },
  },
  {
    name: 'Programar la alarma',
    minute: 21 * 60 + 30,
    strip: 'tue-2130',
    facing: 4,
    tabBar: 'peach-nu',
    dwell: 9700,
    heading: 'Programa una alarma que<br><span class="turning">{ending}</span>',
    line: ['Elige un programa, una hora y los ajustes de la alarma. // Los episodios nuevos se descargan mientras duermes.', 'Elige un programa, una hora / y los ajustes de la alarma. // Los episodios nuevos se descargan / mientras duermes.', 'Elige un programa, una hora / y los ajustes de la alarma. // Los episodios nuevos / se descargan mientras duermes.'],
    stackedLine: ['Elige un programa, una hora y los ajustes. // Los episodios nuevos se descargan / mientras duermes.'],
    spoken:
      'Programa una alarma que reproduzca un podcast, que suene con un sonido de alarma, o que suene primero y luego, con un toque, reproduzca un podcast.',
    phone:
      'En el teléfono: Editar alarma, a las 7:15 a.m. entre semana, con el episodio más reciente de Efemérides y Madrugador como sonido de la alarma. Luego la misma alarma sin podcast, solo con Madrugador. Luego con los dos otra vez.',
    screen: {
      picture: 's5-editor',
      ending: 'reproduzca un <span class="tinted">podcast</span>.',
      turnsFrom: 2800,
      turnsEvery: 9700,
      turns: [
        [0, { ending: 'suene con un <span class="tinted">sonido de alarma</span>.', picture: 's5-editor-sound' }],
        [
          2700,
          {
            ending:
              'suene con un <span class="tinted">sonido de alarma</span>,<br><span class="joins">y luego, con un toque,<br>reproduzca un <span class="tinted">podcast</span>.</span>',
            picture: 's5-editor',
            joins: true,
          },
        ],
        [7000, { ending: 'reproduzca un <span class="tinted">podcast</span>.', picture: 's5-editor' }],
      ],
    },
  },
  {
    name: 'Dormir',
    minute: 22 * 60 + 30,
    strip: 'tue-2230',
    facing: 5,
    tabBar: 'lav-sleep',
    dwell: 11000,
    heading: 'Que te arrulle<br><span class="turning tinted">{ending}</span>',
    line: ['Escucha un podcast o sonidos para dormir. // Pon un temporizador o escucha hasta el final del episodio.', 'Escucha un podcast o sonidos para dormir. // Pon un temporizador o escucha / hasta el final del episodio.', 'Escucha un podcast / o sonidos para dormir. // Pon un temporizador o escucha / hasta el final del episodio.'],
    stackedLine: ['Escucha un podcast o sonidos para dormir. // Pon un temporizador o escucha hasta el final del episodio.', 'Escucha un podcast o sonidos para dormir. // Pon un temporizador o escucha / hasta el final del episodio.', 'Escucha un podcast / o sonidos para dormir. // Pon un temporizador o escucha / hasta el final del episodio.'],
    spoken: 'Que te arrulle un cuento, el ruido blanco, tu podcast favorito o algo aburrido.',
    phone:
      'En el teléfono: la pestaña Dormir a las 10:30 p.m., bajo la luna sobre el monte Hood. El temporizador muestra cada opción: un podcast hasta el final del episodio, un sonido hasta la alarma de las 7:15 a.m., o 30 minutos.',
    screen: {
      picture: 's6-a',
      recording: 's6',
      ending: 'un cuento.',
      turnsFrom: 3200,
      turnsEvery: 10650,
      turns: [
        [0, { ending: 'el ruido blanco.', picture: 's6-b' }],
        [2650, { ending: 'tu podcast favorito.', picture: 's6-f' }],
        [5300, { ending: 'algo aburrido.', picture: 's6-c' }],
        [7950, { ending: 'un cuento.', picture: 's6-a' }],
      ],
    },
  },
  {
    name: 'Mira alrededor',
    minute: MIDNIGHT + 1 * 60 + 15,
    strip: 'l0115',
    facing: 6,
    dwell: 13600,
    heading: 'Mira el <span class="tinted">cielo de noche</span><br>desde donde estás.',
    line: ['El sol, la luna y las estrellas se mueven / tal como los ves desde tu ventana. // Activa Constelaciones / para ver sus figuras.', 'El sol, la luna y las estrellas se mueven / tal como los ves desde tu ventana. // Activa Constelaciones para ver sus figuras.', 'El sol, la luna y las estrellas / se mueven tal como los ves / desde tu ventana. // Activa Constelaciones / para ver sus figuras.'],
    spoken: 'Mira el cielo de noche desde donde estás.',
    phone:
      'En el teléfono: Mira alrededor a la 1:15 a.m., estrellas sobre el monte Hood y el lago. Al lado, las líneas de Lira y la Cruz del Norte, y de vez en cuando una estrella fugaz que se refleja en el lago.',
    screen: {},
  },
  {
    name: 'Despertar',
    minute: MIDNIGHT + 7 * 60 + 15,
    strip: 'wed-0715',
    facing: 7,
    dwell: 17450,
    heading: 'Despierta con<br><span class="turning tinted">{ending}</span>',
    line: ['Elige un podcast o un sonido de alarma. // O deja que suene primero la alarma / y luego pon tu podcast con un toque.', 'Elige un podcast / o un sonido de alarma. // O deja que suene primero la alarma / y luego pon tu podcast / con un toque.'],
    spoken: 'Despierta con tu podcast de la mañana, un sonido de alarma clásico, o un sonido y luego tu podcast.',
    phone:
      'En el teléfono: el cielo se aclara hasta el amanecer sobre el monte Hood, y la alarma de las 7:15 a.m. reproduce Efemérides. Luego otras dos formas: suena con un sonido de alarma; o el aviso del iPhone muestra un botón de Next Up que empieza el podcast.',
    screen: {
      picture: '',
      ending: 'tu podcast de la mañana.',
      restPicture: 's8-playing.ui',
      opening: [[6030, { picture: 's8-playing.ui' }]],
      turnsFrom: 9650,
      turnsEvery: 12600,
      turns: [
        [0, { ending: 'un sonido de alarma clásico.', picture: 's8-ringing.ui' }],
        [4200, { ending: 'un sonido y luego tu podcast.', picture: 's8-alert' }],
        [8400, { ending: 'tu podcast de la mañana.', picture: 's8-playing.ui' }],
      ],
    },
  },
  {
    name: 'Descargar',
    minute: MIDNIGHT + 7 * 60 + 40,
    strip: 'wed-0740',
    facing: 8,
    tabBar: 'moss-nu9',
    dwell: 5000,
    heading: 'Descarga tu nuevo <span class="tinted">reproductor<br>de podcasts para cada día</span>.',
    line: ['Gratis en el App Store. / Sin cuenta ni suscripción. / Sin anuncios de Next Up ni recopilación de datos.', 'Gratis en el App Store. / Sin cuenta ni suscripción. / Sin anuncios de Next Up / ni recopilación de datos.'],
    stackedLine: ['Gratis en el App Store, sin suscripción. / Sin anuncios de Next Up. / Sin cuenta ni recopilación de datos.'],
    spoken: 'Descarga tu nuevo reproductor de podcasts para cada día.',
    phone:
      'En el teléfono: el ícono de Next Up y la insignia de Apple “Descárgalo en el App Store”, sobre la pantalla principal a las 7:40 a.m., con el sol recién salido junto al monte Hood.',
    screen: { picture: 's9-home.ui', keepsTabBar: true, showsDownload: true },
  },
];
const LAST = STOPS.length - 1;
const LOOK_AROUND = 6;
const WAKE_UP = 7;
const CHAPTERS = [
  { name: 'Next Up', stops: [0], tint: 'var(--moss)' },
  { name: 'Podcasts', stops: [1, 2, 3], tint: 'var(--coral)' },
  { name: 'Alarmas', stops: [4], tint: 'var(--peach)' },
  { name: 'Dormir', stops: [5], tint: 'var(--lavender)' },
  { name: 'Mira alrededor', stops: [6], tint: 'var(--moonlight)' },
  { name: 'Despierta', stops: [7], tint: 'var(--peach)' },
  { name: 'Descargar', stops: [8], tint: 'var(--moss)' },
];
const chapterIndex = (stop) => CHAPTERS.findIndex((chapter) => chapter.stops.includes(stop));
const chapterOf = (stop) => CHAPTERS[chapterIndex(stop)];
function timeOf(stop) {
  const { minute } = STOPS[stop];
  const day = minute >= MIDNIGHT ? 'mié' : 'mar';
  const hour = Math.floor((minute % MIDNIGHT) / 60);
  const minutes = String(minute % 60).padStart(2, '0');
  return `${day} ${hour % 12 || 12}:${minutes} ${hour < 12 ? 'a.m.' : 'p.m.'}`;
}
const byId = (id) => document.getElementById(id);
const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
const px = (number) => `${number}px`;
const shift = (pixels) => `translateX(${pixels.toFixed(2)}px)`;
const mix = (from, to, share) => from + (to - from) * share;
const shareBetween = (from, to, value) => clamp((value - from) / (to - from), 0, 1);
const smooth = (share) => share * share * (3 - 2 * share);
const firstStop = clamp((Number(new URLSearchParams(location.search).get('stop')) || 1) - 1, 0, LAST);
const tour = {
  position: firstStop,
  current: firstStop,
  arrivedAt: null,
  headedFor: null,
  lastSettled: firstStop,
  wordsShown: null,
  direction: 1,
  visit: 0,
  moved: false,
  leaning: false,
  sliderHeld: false,
  inView: true,
  layout: null,
  hasRoomForRows: true,
  isStacked: false,
};
const MEDIA_VERSION = '?v=45872e2c';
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
const STRIPS = ["l0115", "tue-0941", "tue-1030", "tue-1120", "tue-1230", "tue-1430", "tue-1530", "tue-1630", "tue-1730", "tue-1830", "tue-1905", "tue-1920", "tue-1940", "tue-1955", "tue-2130", "tue-2230", "wed-0640", "wed-0650", "wed-0700", "wed-0715", "wed-0740"];
const CAMP_WIDTH = 8442;
const CAMP_HEIGHT = 2622;
const SKIPPED = new Set([
  'tue-1330',
  'tue-2015',
  'tue-2045',
  'tue-2200',
  'tue-2250',
  'tue-2315',
  'wed-0015',
  'wed-0215',
  'wed-0315',
  'wed-0415',
  'wed-0515',
  'wed-0600',
  'wed-0620',
]);
const SUNRISE = ['wed-0640', 'wed-0650', 'wed-0700', 'wed-0715'];
const SUNRISE_STEPS = [
  [0, 1000, 'wed-0640', 'wed-0650'],
  [1000, 2000, 'wed-0650', 'wed-0700'],
  [2000, 5000, 'wed-0700', 'wed-0715'],
];
const SUNRISE_LENGTH = 5000;
const stripURL = (name) => `../tour/strips/${name}.webp?v=f8af0ecc`;
const minuteOf = (name) =>
  (name.startsWith('wed') ? 24 * 60 : 0) + Number(name.slice(4, 6)) * 60 + Number(name.slice(6, 8));
function stripsAlong(from, to, arrival) {
  const places = [];
  for (let stop = from; stop < to; stop++) {
    const start = STOPS[stop].minute;
    const end = stop + 1 === to ? arrival.minute : STOPS[stop + 1].minute;
    places.push({ at: stop, strip: STOPS[stop].strip });
    STRIPS.filter((name) => name !== STOPS[LOOK_AROUND].strip && !SKIPPED.has(name))
      .map((name) => ({ name, minute: minuteOf(name) }))
      .filter(({ minute }) => minute > start && minute < end)
      .sort((a, b) => a.minute - b.minute)
      .forEach(({ name, minute }) => places.push({ at: stop + (minute - start) / (end - start), strip: name }));
  }
  places.push({ at: to, strip: arrival.strip });
  return places;
}
const NIGHT_AND_DAY = stripsAlong(0, WAKE_UP, { strip: SUNRISE[0], minute: minuteOf(SUNRISE[0]) });
const MORNING = stripsAlong(WAKE_UP, LAST, STOPS[LAST]);
const stripElement = (name) => byId('camp-strips').querySelector(`[data-strip="${name}"]`);
const allStrips = () => byId('camp-strips').querySelectorAll('[data-strip]');
const campLayers = () => [...byId('camp-strips').children];
const nightCamp = () => stripElement(STOPS[LOOK_AROUND].strip);
const nightCampURL = () => (ready.has(STOPS[LOOK_AROUND].strip) ? stripURL(STOPS[LOOK_AROUND].strip) : '');
function drawCamp() {
  const soft = tour.current === 0 ? '<i class="soft-camp"></i>' : '';
  byId('camp-strips').innerHTML = soft + STRIPS.map((name) => `<i data-strip="${name}"></i>`).join('');
  drawnAt = performance.now();
}
const SHARPENING = 700; 
let drawnAt = 0;
function sharpen(camp) {
  const soft = byId('camp-strips').querySelector('.soft-camp');
  if (!soft) return;
  if (isResting() || performance.now() - drawnAt < 200) {
    soft.remove();
    return;
  }
  camp.animate([{ opacity: 0, offset: 0 }], { duration: SHARPENING, easing: 'ease-in-out' }).onfinish = () =>
    soft.remove();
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
const stripsNear = (stop, reach) =>
  new Set([stop, tour.headedFor ?? stop].flatMap((place) => [...stripsWithin(place, reach)]));
function loadStripsNear(stop) {
  const isFirst = !wanted.size;
  (isFirst ? [STOPS[stop].strip] : stripsNear(stop, 2)).forEach((name) => {
    const element = stripElement(name);
    if (!element || wanted.has(name)) return;
    wanted.add(name);
    const image = new Image();
    image.src = stripURL(name);
    image.decode().then(
      () => {
        if (!wanted.has(name)) return;
        element.style.backgroundImage = `url(${stripURL(name)})`;
        ready.add(name);
        lastBlend = '';
        drawPosition();
        if (!isFirst) return;
        sharpen(element);
        loadStripsNear(tour.current);
      },
      () => wanted.delete(name),
    );
  });
  const kept = stripsNear(stop, 3);
  allStrips().forEach((element) => {
    const name = element.dataset.strip;
    if (!wanted.has(name) || kept.has(name) || element.style.visibility === 'visible') return;
    wanted.delete(name);
    ready.delete(name);
    element.style.backgroundImage = '';
  });
}
const CAMP_WAIT = 1200; 
function whenCampIsIn(from, to) {
  const [start, end] = [Math.min(from, to), Math.max(from, to)];
  const onTheWay = [...NIGHT_AND_DAY, ...MORNING].filter(({ at }) => at >= start && at <= end && end - start < 1.1);
  const needed = new Set([STOPS[to].strip, ...onTheWay.map(({ strip }) => strip)]);
  const isIn = () => [...needed].every((name) => ready.has(name) || !wanted.has(name));
  const since = performance.now();
  return new Promise((resolve) => {
    const look = () => {
      if (isIn() || performance.now() - since > CAMP_WAIT) resolve();
      else setTimeout(look, 40);
    };
    look();
  });
}
let lastBlend = '';
let sunrise = null;
function blend(under, over, amount, upcoming = '') {
  const key = `${under}|${over}|${amount.toFixed(3)}|${upcoming}`;
  if (key === lastBlend) return;
  lastBlend = key;
  allStrips().forEach(({ dataset: { strip }, style }) => {
    const isOver = strip === over && amount > 0;
    const isUnder = strip === under;
    const isUpcoming = strip === upcoming && !isUnder && !isOver;
    style.visibility = isOver || isUnder || isUpcoming ? 'visible' : 'hidden';
    style.zIndex = isOver ? 2 : isUnder ? 1 : 0;
    style.opacity = isOver ? amount : isUnder || isUpcoming ? 1 : 0;
  });
}
function blendCamp() {
  if (tour.arrivedAt === WAKE_UP && sunrise) {
    blend(...sunrise);
    return;
  }
  const { position } = tour;
  const places = (position <= WAKE_UP ? NIGHT_AND_DAY : MORNING).filter(({ strip }) => ready.has(strip));
  if (!places.length) return;
  const next = places.findIndex(({ at }) => at > position);
  const to = next < 0 ? places.length - 1 : next;
  const from = Math.max(0, to - 1);
  const amount = to === from ? 1 : shareBetween(places[from].at, places[to].at, position);
  const ahead = tour.direction < 0 && amount ? from - 1 : amount ? to + 1 : to;
  blend(places[from].strip, places[to].strip, amount, places[ahead]?.strip);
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
const hasRoomFor = ([, { joins }]) => !joins || tour.hasRoomForRows;
function endingsOf(stop) {
  const { ending = '', opening = [], turns = [] } = STOPS[stop].screen;
  return [
    ending,
    ...[...opening, ...turns]
      .filter(hasRoomFor)
      .map(([, change]) => change.ending)
      .filter(Boolean),
  ];
}
const wordsStop = () => tour.wordsShown ?? tour.current;
let measuredFor = '';
let measured = null;
function rowsOf(stop, width, size) {
  const measure = byId('measure-line');
  measure.style.cssText = `width:max-content;font-size:${size}px`;
  const fits = (row) => {
    measure.textContent = row;
    return measure.getBoundingClientRect().width <= width;
  };
  const { line, stackedLine } = STOPS[stop];
  const versions = (tour.isStacked && stackedLine) || line;
  const rowsIn = (version) => version.split(/ \/\/? /);
  const fitting = versions.filter((version) => rowsIn(version).every(fits));
  if (!tour.hasRoomForRows) fitting.sort((one, other) => rowsIn(one).length - rowsIn(other).length);
  const [written] = fitting;
  if (!written) return [(stackedLine || line)[0].replaceAll(/ \/\/? /g, ' ')];
  return written.split(' // ').map((sentence) => sentence.replaceAll(' / ', '\n'));
}
function writeLine(line, stop, width, size) {
  const sentences = rowsOf(stop, width, size).map((rows) => {
    const sentence = document.createElement('span');
    sentence.textContent = rows;
    return sentence;
  });
  line.replaceChildren(...sentences);
}
function headingSizeFor(stop, width, fullSize) {
  const measure = byId('measure-heading');
  const fits = (size) => {
    measure.style.cssText = `width:${width}px;font-size:${size}px`;
    const lineHeight = parseFloat(getComputedStyle(measure).lineHeight) || size * 1.1;
    return endingsOf(stop).every((ending) => {
      measure.innerHTML = headingHTML(stop, ending);
      const written = measure.querySelectorAll('br').length + 1;
      return Math.round(measure.offsetHeight / lineHeight) <= written;
    });
  };
  let size = fullSize;
  while (size > fullSize * 0.7 && !fits(size)) size--;
  return size;
}
function measureWords(width, sizes) {
  const heading = byId('measure-heading');
  const line = byId('measure-line');
  const { letterSpacing, wordSpacing, lineHeight } = getComputedStyle(heading);
  const key = [width, sizes.heading, sizes.line, letterSpacing, wordSpacing, lineHeight].join('|');
  if (key === measuredFor) return measured;
  measuredFor = key;
  measured = { heading: 0, line: 0 };
  STOPS.forEach((_, i) => {
    const size = tour.isStacked ? headingSizeFor(i, width, sizes.heading) : sizes.heading;
    heading.style.cssText = `width:${width}px;font-size:${size}px`;
    endingsOf(i).forEach((ending) => {
      heading.innerHTML = headingHTML(i, ending);
      measured.heading = Math.max(measured.heading, heading.offsetHeight);
    });
    writeLine(line, i, width, sizes.line);
    line.style.width = px(width);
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
  const onRight = rightRoom > leftRoom - 1;
  const width = Math.min(680, onRight ? rightRoom : leftRoom);
  const left = phoneX(stop) + (onRight ? phoneWidth / 2 + fromPhone : -phoneWidth / 2 - fromPhone - width);
  const heading = byId('stop-heading').style;
  const line = byId('stop-line').style;
  heading.left = line.left = px(left);
  heading.width = px(width);
  const size = Number(byId('stop-line').dataset.size) || 24;
  line.fontSize = px(size);
  const column = Math.min(onRight ? rightRoom : width, Math.round(27 * size));
  writeLine(byId('stop-line'), stop, column, size);
  line.width = 'max-content'; 
  line.maxWidth = px(column);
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
function fitHeading() {
  const heading = byId('stop-heading');
  const fullSize = Number(heading.dataset.size) || 0;
  if (!fullSize) return;
  const stop = wordsStop();
  const size = headingSizeFor(stop, heading.offsetWidth, fullSize);
  heading.style.fontSize = px(size);
  if (tour.isStacked) return;
  const line = byId('stop-line');
  const measure = byId('measure-heading');
  const heights = endingsOf(stop).map((ending) => {
    measure.style.cssText = `width:${heading.offsetWidth}px;font-size:${size}px`;
    measure.innerHTML = headingHTML(stop, ending);
    return measure.offsetHeight;
  });
  const foot = heading.offsetTop + Math.max(...heights) + 6;
  let lineSize = parseFloat(line.style.fontSize);
  while (lineSize > 14 && line.offsetTop < foot) line.style.fontSize = px(--lineSize);
}
function placeWords() {
  if (!tour.layout) return;
  const stop = clamp(wordsStop(), 0, LAST);
  if (tour.layout.mode === 'beside') {
    placeBeside(stop);
  } else {
    const line = byId('stop-line');
    writeLine(line, stop, tour.layout.wordsWidth, parseFloat(line.style.fontSize));
    line.style.maxWidth = 'none';
    ['wash-left', 'wash-right'].forEach((id) => byId(id).classList.remove('is-on'));
    byId('wash').classList.add('is-on');
    byId('stop-words').classList.remove('is-beside-phone');
  }
  fitHeading();
}
function drawWords() {
  const { layout, position } = tour;
  const words = byId('stop-words').style;
  const mover = byId('words-mover').style;
  if (layout.mode === 'beside') {
    const stop = wordsStop();
    words.transform = 'none';
    mover.transform = shift(layout.width / 2 + layout.phoneShift - phoneX(stop));
    const distance = tour.leaning ? 0 : Math.abs(position - stop);
    mover.opacity = Math.max(0, 1 - (distance / 0.42) ** 2).toFixed(3);
  } else {
    words.transform = shift(layout.onPhone ? 0 : Math.min(layout.phoneShift, layout.wordsReach));
    mover.transform = '';
    mover.opacity = '';
  }
}
const FIRST_SHADE_ENDS = 0.35;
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
  const feather = Math.round(height * 0.05);
  byId('camp').style.setProperty('--feather', px(feather));
  byId('camp').style.setProperty('--first-stop', clamp((1 - tour.position) / (1 - FIRST_SHADE_ENDS), 0, 1).toFixed(3));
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
  placeShade(byId('line-shade').style, byId('stop-line'), tour.layout?.mode === 'beside' ? 0.7 : 0.45);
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
    const heading = byId('stop-heading');
    heading.innerHTML = headingHTML(stop, STOPS[stop].screen.ending || '');
    heading.classList.toggle('is-arriving', !isResting());
    words.style.setProperty('--tint', chapterOf(stop).tint);
    placeWords();
    placeShades();
    if (tour.layout) drawWords();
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
  if (!part) return;
  byId('stop-heading').classList.remove('is-arriving');
  part.style.opacity = 0;
}
function showEnding(stop, ending) {
  const part = turningPart(stop);
  if (!part) return;
  const heading = byId('stop-heading');
  const before = heading.offsetTop;
  if (part.innerHTML !== ending) part.innerHTML = ending; 
  part.style.opacity = 1;
  placeWords();
  placeShades();
  const moved = before - heading.offsetTop;
  if (moved && before && !reduceMotion) {
    heading.animate({ translate: [`0 ${moved}px`, '0 0'] }, { duration: 600, easing: 'ease-in-out' });
  }
}
const CIRCLE_LENGTH = 66; 
const CIRCLE_FADE = 300; 
let circleFills = [];
const knob = () => byId('slider-knob');
const isRoundOn = () => knob().classList.contains('is-on-round');
function fillCircle(seenAt, length = seenAt, options = {}) {
  const full = { strokeDashoffset: 0, opacity: 1 };
  const start = { strokeDashoffset: CIRCLE_LENGTH, opacity: 1 };
  const frames =
    length > seenAt
      ? [
          start,
          { ...full, offset: seenAt / length },
          { ...full, offset: 1 - CIRCLE_FADE / length },
          { ...full, opacity: 0 },
        ]
      : [start, full];
  return byId('round-circle').animate(frames, { duration: length, fill: 'forwards', ...options });
}
function startRound({ seenAt, backAt, every }) {
  circleFills.forEach((animation) => animation.cancel());
  const [seen, back, round] = [seenAt, backAt, every].map((time) => time * SLOWER);
  circleFills = every
    ? [
        fillCircle(seen, back),
        fillCircle(round - (back - seen), round, { delay: back, fill: 'none', iterations: Infinity }),
      ]
    : [fillCircle(seen)];
  knob().classList.add('is-on-round');
}
const holdRound = () => circleFills.forEach((animation) => animation.pause());
const releaseRound = () => circleFills.forEach((animation) => animation.play());
function endRound() {
  holdRound();
  knob()?.classList.remove('is-on-round');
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
  changes.forEach(([time, { ending, picture, highlight, joins }]) => {
    const at = time * SLOWER;
    if (ending === undefined || joins) {
      steps.push([at, { ending, picture, highlight }]);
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
function showRound(stop) {
  const { screen: script, dwell } = STOPS[stop];
  const { opening = [], turnsFrom, turnsEvery } = script;
  const turns = turnsOf(script);
  const changes = stop === LOOK_AROUND ? !reduceMotion : opening.length || turns.length;
  if (!changes) return;
  const [lastTurn] = turns.at(-1) ?? [0];
  startRound({ seenAt: dwell, backAt: turnsFrom + lastTurn + ENDING_GAP, every: turnsEvery });
}
function turnsOf({ turns = [], turnsEvery }) {
  const kept = turns.filter(hasRoomFor);
  return kept.length === turns.length ? turns : kept.map(([, change], i) => [(i * turnsEvery) / kept.length, change]);
}
function openScreen(stop) {
  closeScreen();
  const script = STOPS[stop].screen;
  const { opening = [], turnsFrom = 0, turnsEvery = 0, highlightLeads = false } = script;
  const turns = turnsOf(script);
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
  if (isResting()) {
    visit.heldAt = performance.now();
    return;
  }
  scheduleStep();
  showRound(stop);
}
function closeScreen() {
  if (visit) clearTimeout(visit.timer);
  visit = null;
  endRound();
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
  holdRound();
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
  if (isRoundOn() && visit.stop !== LOOK_AROUND) releaseRound();
  else showRound(visit.stop);
  if (recording && !recording.ended) resumeRecording();
}
const GLIMPSES = STOPS.map(({ screen }, stop) => {
  if (stop === LOOK_AROUND) return interfaceURL('s7-buttons');
  return screen.picture ? pictureURL(screen.picture) : '';
});
const TAB_BARS = [...new Set(STOPS.map(({ tabBar }) => tabBar).filter(Boolean))];
const GONE = 0.42;
const shareAt = (distance) => (distance < GONE ? 1 - (distance / GONE) ** 2 : 0);
let ownScreen = null;
let takeOverTimer = 0;
let barTimer = 0;
function drawGlimpses() {
  const box = byId('glimpse');
  if (!box.children.length) box.innerHTML = GLIMPSES.map(() => '<img alt="">').join('');
  GLIMPSES.forEach((url, stop) => {
    const image = box.children[stop];
    const distance = Math.abs(tour.position - stop);
    if (url && distance < 1.3 && !image.src) image.src = url;
    image.style.opacity = url && stop !== ownScreen ? shareAt(distance).toFixed(3) : 0;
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
function drawLeaningScreen(distance) {
  const { style } = byId('screen');
  style.transition = distance ? 'none' : '';
  style.opacity = distance ? shareAt(distance).toFixed(3) : '';
  drawTabBar();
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
    <div id="slider" role="slider" tabindex="0" aria-label="A lo largo del día" aria-valuemin="1" aria-valuemax="${STOPS.length}">
      ${STRETCHES.map(segmentHTML).join('')}${STOPS.map((_, stop) => dotHTML(stop)).join('')}
      <span id="slider-knob"><svg viewBox="-18 -18 36 36" aria-hidden="true">
        <circle class="focus-ring" r="14.5"/><circle class="halo" r="10.5"/><g class="round"><circle id="round-circle" r="10.5"/></g><circle id="slider-dot" r="6.2"/>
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
    landOn(Math.round(tour.position));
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
    const current = placeAhead();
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
  slider.setAttribute('aria-valuetext', `Parada ${current + 1}: ${STOPS[current].name}, ${timeOf(current)}`);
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
const TALLEST = { beside: 700, stacked: 820 };
const ISLAND = { width: 126, height: 37.33, top: 11 };
const STOP_STEP = { roomy: 500, short: 402 };
const CAMP_SHARE = 0.44;
const PHONE_TO_EDGE = 56;
const MARGIN = 16;
const SHORTEST_COLUMN = 352;
const LONGEST_ROW = 18.9;
const nameLeft = () => byId('site-header').querySelector('h1').getBoundingClientRect().left;
function layoutMode() {
  const wide = innerWidth >= 1000 && innerHeight >= 560;
  const onItsSide = innerHeight < 560 && innerWidth >= innerHeight * 1.3 && innerWidth >= 560;
  return wide || onItsSide ? 'beside' : 'stacked';
}
function sizeHeader({ width, height, narrow, short, onPhone }) {
  let name = Math.round(clamp(width / 55, 23, 30));
  if (onPhone) name = 21;
  else if (narrow) name = height < 700 ? 19 : 23;
  else if (short) name = 20;
  const small = height < 700 ? 1.3 : 1.42;
  const icon = name * (narrow || short ? small : 1.75);
  const header = byId('site-header');
  header.style.setProperty('--name-size', px(name));
  header.style.setProperty('--icon-size', px(Math.round(icon)));
  header.classList.toggle('has-rule', narrow);
  return header.getBoundingClientRect().bottom - byId('stage').getBoundingClientRect().top;
}
function textSizes(mode, width, phoneHeight) {
  if (mode === 'stacked') {
    return {
      heading: width < 400 ? Math.min(24, width * 0.065) : width < 600 ? 26 : width < 820 ? 30 : 34,
      line: width < 600 ? clamp((width - nameLeft() - MARGIN) / LONGEST_ROW, 15, 17) : 17,
    };
  }
  const screenHeight = (phoneHeight * SCREEN.height) / PHONE.height;
  return {
    heading: Math.round(Math.min(clamp(width / 30.5, 34, 44), Math.max(18, screenHeight * 0.1))),
    line: Math.round(
      Math.min(Math.max(clamp(width / 50, 21, 28), Math.min(width / 54, 32)), Math.max(14, screenHeight * 0.067)),
    ),
  };
}
const stackedHeight = (free, width) => Math.max(150, Math.min(free, clamp(width * 1.1, 660, TALLEST.stacked)));
function columnFor({ width, top, bottom, onPhone }) {
  if (onPhone) return width - nameLeft() - MARGIN;
  const smallestPhone = (stackedHeight(bottom - top - 210, width) * PHONE.width) / PHONE.height;
  return Math.max(SHORTEST_COLUMN, smallestPhone + PHONE_TO_EDGE - MARGIN);
}
function stackWords({ width, height, top, bottom }, sizes, wordsWidth) {
  const needed = measureWords(wordsWidth, sizes);
  const headingRoom = needed.heading + Math.round(sizes.heading * 0.36) + 12;
  const lineRoom = needed.line + 10;
  const free = bottom - top - headingRoom - lineRoom;
  const phoneHeight = stackedHeight(free - 12, width);
  const phoneTop = top + Math.max(headingRoom + 8, (free - phoneHeight) / 2 + headingRoom);
  const heading = byId('stop-heading').style;
  const line = byId('stop-line').style;
  heading.width = line.width = px(wordsWidth);
  heading.top = 'auto';
  heading.bottom = px(height - phoneTop + 14);
  line.top = px(phoneTop + phoneHeight + 12);
  line.bottom = 'auto';
  return { phoneHeight, phoneTop };
}
function placeCamp(layout) {
  const { mode, short, width } = layout;
  const beside = mode === 'beside';
  const scale = layout.screenHeight / CAMP_HEIGHT;
  const campWidth = CAMP_WIDTH * scale;
  layout.trackReach = ((STOP_STEP[short ? 'short' : 'roomy'] * STOPS[LAST].facing) / 2) * scale;
  const fromMiddle = trackX(LOOK_AROUND) - campWidth / 2;
  const inset = beside ? Math.max(28, width * 0.025, width / 2 + fromMiddle) : 0;
  layout.campLeft = inset;
  layout.campRight = width - inset;
  layout.phoneReach = Math.max(
    0,
    beside
      ? (width - 2 * inset) * CAMP_SHARE - layout.screenWidth / 2 - 6
      : width / 2 - layout.phoneWidth / 2 - PHONE_TO_EDGE,
  );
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
  byId('stage').style.setProperty('--camp-side', px(inset));
  campLayers().forEach(({ style }) => {
    style.left = px(width / 2 - inset + fromMiddle);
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
  });
  byId('phone-body').style.setProperty('--frame', px(SCREEN.inset * scale + 1));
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
  const short = height < 560;
  tour.hasRoomForRows = mode === 'beside' && !short;
  tour.isStacked = mode === 'stacked';
  const onPhone = tour.isStacked && width < 600;
  byId('tour').classList.toggle(
    'has-room',
    tour.hasRoomForRows,
  ); 
  const headerBottom = sizeHeader({ width, height, narrow, short, onPhone });
  const top = headerBottom + (onPhone ? 14 : narrow ? 20 : short ? 10 : 18);
  const chaptersShow = placeSlider();
  const lowest = height - byId('slider-box').offsetHeight - (chaptersShow ? 38 : 18) - (narrow ? 0 : short ? 4 : 12);
  const spare = mode === 'beside' ? Math.max(0, lowest - top - 12 - TALLEST.beside) : 0;
  const bottom = lowest - spare / 3;
  byId('stage').style.setProperty('--slider-lift', px(spare / 3));
  const besideHeight = Math.min(bottom - top - 12, TALLEST.beside);
  const sizes = textSizes(mode, width, besideHeight);
  const heading = byId('stop-heading');
  heading.style.fontSize = px(sizes.heading);
  heading.dataset.size = sizes.heading;
  const line = byId('stop-line');
  line.style.fontSize = px(sizes.line);
  line.dataset.size = sizes.line;
  let wordsWidth = 0;
  let phoneHeight = besideHeight;
  let phoneTop = top + Math.max(6, (bottom - top - phoneHeight) / 2);
  if (tour.isStacked) {
    wordsWidth = columnFor({ width, top, bottom, onPhone });
    ({ phoneHeight, phoneTop } = stackWords({ width, height, top, bottom }, sizes, wordsWidth));
  }
  const scale = phoneHeight / PHONE.height;
  const centerX = width / 2;
  const phoneWidth = PHONE.width * scale;
  const wordsLeft = onPhone ? nameLeft() : centerX - phoneWidth / 2;
  if (tour.isStacked) heading.style.left = line.style.left = px(wordsLeft);
  tour.layout = {
    mode,
    onPhone,
    width,
    height,
    narrow,
    short,
    scale,
    centerX,
    wordsWidth,
    wordsReach: width - MARGIN - wordsWidth - wordsLeft,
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
  placeSlider();
  placePhone(tour.layout);
  drawTabBar();
  placeWords();
  placeShades();
  drawPosition();
  placePlay();
}
const SETTLED = 0.004; 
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
  drawWords();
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
  showTimes();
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
  next.setAttribute('aria-label', current === LAST ? 'Empezar de nuevo desde la primera parada' : 'Parada siguiente');
  byId('announcer').textContent = `Parada ${current + 1} de ${STOPS.length}, ${timeOf(current)}: ${stop.spoken}`;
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
  tour.headedFor = null;
}
const AFTER_DRAG = {
  time: (distance) => (distance < 0.6 ? 320 + 520 * distance : Math.min(1500, 560 + 330 * distance ** 0.8)),
  start: 0.6,
};
const FROM_REST = { time: (distance) => Math.min(2200, 800 + 450 * distance ** 0.8), start: 2.4 };
const easeGlide = (t, start) => 1 - (1 - t) ** 3 * (1 + start * t);
const travelTime = (stops) => (reduceMotion ? 0 : FROM_REST.time(stops));
function glideTo(position, { time, start }) {
  stopGliding();
  if (reduceMotion) {
    setPosition(position);
    return;
  }
  tour.headedFor = position;
  const from = tour.position;
  const duration = time(Math.abs(position - from));
  const startedAt = performance.now();
  const step = (now) => {
    const t = clamp((now - startedAt) / duration, 0, 1);
    if (t >= 1) {
      glideFrame = 0;
      tour.headedFor = null;
    }
    setPosition(from + (position - from) * easeGlide(t, start));
    if (t < 1) glideFrame = requestAnimationFrame(step);
  };
  glideFrame = requestAnimationFrame(step);
}
const isThere = (stop) => Math.abs(tour.position - stop) <= 0.003;
function landOn(stop) {
  const target = clamp(stop, 0, LAST);
  tour.moved = true;
  if (!isThere(target)) glideTo(target, AFTER_DRAG);
}
function goTo(stop) {
  const target = clamp(stop, 0, LAST);
  tour.moved = true;
  if (target === tour.headedFor) return;
  const isMoving = isGliding();
  if (!isMoving && tour.headedFor === null && isThere(target)) return;
  tour.headedFor = target;
  loadStripsNear(tour.current);
  whenCampIsIn(tour.position, target).then(() => {
    if (tour.headedFor === target) glideTo(target, isMoving ? AFTER_DRAG : FROM_REST);
  });
}
const placeAhead = () => tour.headedFor ?? tour.current;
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
  if (event.clientX < left - 8) goTo(placeAhead() - 1);
  else if (event.clientX > left + screenWidth + 8) goTo(placeAhead() + 1);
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
  landOn(stop);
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
  landOn(stop);
}
const OTHER_CONTROLS = 'input, textarea, select, [contenteditable], summary, details';
function pressKey(event) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented || !tour.inView)
    return;
  const { target } = event;
  const inTour = target.closest?.('#tour');
  if (target.closest?.(OTHER_CONTROLS) || (target !== document.body && !inTour)) return;
  const stop = {
    ArrowRight: placeAhead() + 1,
    ArrowLeft: placeAhead() - 1,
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
  byId('previous-stop').addEventListener('click', () => goTo(placeAhead() - 1));
  byId('next-stop').addEventListener('click', () => goTo(tour.current === LAST ? 0 : placeAhead() + 1));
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
      setTimeout(() => whenCampIsIn(tour.current, tour.current).then(lean), HINT_WAIT);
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
    tour.leaning = !done;
    drawPosition();
    drawLeaningScreen(Math.abs(tour.position - from));
    if (done) hintFrom = null;
    else requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const RING_LENGTH = 113.1; 
const LABELS = { play: 'Reproducir el día', pause: 'Pausar el día', again: 'Reproducir el día otra vez' };
let playing = false;
let nextTimer = 0;
let ring = null;
let leg = null;
let ticker = 0;
const restTime = (stop) => STOPS[stop].dwell * SLOWER;
const stopHere = () => Math.round(tour.position);
function playedAt(position) {
  const over = (stop) => STOPS.slice(1, stop + 1).reduce((sum, _, i) => sum + travelTime(1) + restTime(i + 1), 0);
  const stop = Math.floor(position);
  return mix(over(stop), over(Math.min(stop + 1, LAST)), position - stop);
}
const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
function showTimes() {
  const length = Math.round(playedAt(LAST) / 1000);
  const played = leg
    ? Math.min(leg.to, leg.from + performance.now() - leg.startedAt)
    : playedAt(clamp(tour.position, 0, LAST));
  const seconds = Math.min(length, Math.round(played / 1000));
  byId('time-played').textContent = clock(seconds);
  byId('time-left').textContent = `${seconds < length ? '−' : ''}${clock(length - seconds)}`;
}
function startLeg(from, to) {
  leg = { from, to, startedAt: performance.now() };
  clearInterval(ticker);
  ticker = setInterval(showTimes, 250);
}
function endLeg() {
  clearInterval(ticker);
  leg = null;
}
function playLength() {
  const seconds = Math.round(playedAt(LAST) / 1000);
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
    endLeg();
    showTimes();
    emptyRing();
    showState('again');
    return;
  }
  startLeg(playedAt(stop), playedAt(stop) + travelTime(1));
  fillRing(travelTime(1) + restTime(stop + 1));
  goTo(stop + 1);
}
function restAt(stop) {
  if (!playing) return;
  clearTimeout(nextTimer);
  startLeg(stop ? playedAt(stop) - restTime(stop) : 0, playedAt(stop));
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
  startLeg(0, 0);
  fillRing(travelTime(LAST) + restTime(0));
  goTo(0);
}
function stopPlaying() {
  if (!playing) return;
  playing = false;
  clearTimeout(nextTimer);
  endLeg();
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
  const gap = stage.width > 820 ? 20 : 16;
  const start = slider.left - stage.left;
  const top = slider.top - stage.top;
  const button = byId('play');
  const pause = byId('pause-motion');
  const buttonTop = px(top + (slider.height - button.offsetHeight) / 2);
  Object.assign(button.style, { left: px(start - gap - button.offsetWidth), top: buttonTop });
  Object.assign(pause.style, { left: px(start + slider.width + gap), top: buttonTop });
  showState(button.dataset.state);
  Object.assign(byId('time-played').style, { left: px(start), top: px(top + 36) });
  Object.assign(byId('time-left').style, { right: px(stage.width - start - slider.width), top: px(top + 36) });
  showTimes();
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
  button.querySelector('span').textContent = paused ? 'Movimiento en pausa' : 'Pausar el movimiento';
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
const LIGHT_TOP = 360;
const HOOD_SUMMIT = HOOD.indexOf(Math.min(...HOOD)) / (HOOD.length - 1);
function placeHood(width, headings) {
  const isBeside = headings < width / 2;
  const hood = isBeside ? headings * 0.84 : Math.min(400, width * 0.64);
  const left = isBeside
    ? headings * 0.4 - hood * HOOD_SUMMIT
    : Math.max(0, width * (width < 700 ? 0.33 : 0.2) - hood / 2);
  return { hood, left, step: hood / (HOOD.length - 1) };
}
function ridgePath({ left, step }, width, beyond) {
  const points = HOOD.map((y, i) => `L${(left + i * step).toFixed(1)} ${(((y - GROUND) * step) / 16).toFixed(1)}`);
  return `M${-beyond} 0${points.join('')}L${width + beyond} 0`;
}
function hoodLight({ hood, left, step }) {
  const height = ((GROUND - LIGHT_TOP) * step) / 16;
  return { x: left, y: -height, width: hood, height };
}
const GOLDEN = (Math.sqrt(5) - 1) / 2;
const roundsUpFrom = (row, channel) => (row * GOLDEN + channel / 3) % 1;
const toLinear = (value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
const fromLinear = (value) => (value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055);
function readColor(hex) {
  const [r, g, b] = [1, 3, 5].map((at) => toLinear(parseInt(hex.trim().slice(at, at + 2), 16) / 255));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}
const mixColors = (from, to, share) => from.map((value, i) => mix(value, to[i], share));
function toRGB([light, a, b]) {
  const l = (light + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (light - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (light - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((value) => 255 * fromLinear(Math.max(0, value)));
}
function paintSky(canvases, height, stops, before) {
  const rows = new ImageData(1, canvases[0].height);
  const rowHeight = height / rows.height;
  let next = 1;
  for (let row = 0; row < rows.height; row += 1) {
    const at = (row + 0.5) * rowHeight;
    while (next < stops.length - 1 && at > stops[next].at) next += 1;
    const [from, to] = [stops[next - 1], stops[next]];
    const share = shareBetween(from.at, to.at, at);
    const isIn = at < before.to ? shareBetween(before.from, before.to, at) : 1;
    for (let channel = 0; channel < 3; channel += 1) {
      const color = mix(from.color[channel], to.color[channel], share);
      rows.data[row * 4 + channel] = Math.floor(mix(before.color[channel], color, isIn) + roundsUpFrom(row, channel));
    }
    rows.data[row * 4 + 3] = 255;
  }
  canvases.forEach((canvas) => canvas.getContext('2d').putImageData(rows, 0, 0));
}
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
const ORB_RADIUS = 8;
const LINE_GOES_BEFORE = { early: 240, atLatest: 60 };
const BEHIND = { down: { along: 0.9, under: 32 }, up: { along: 0, under: 0 } };
function withPaces(places) {
  const paces = places.slice(1).map(({ y, hour }, i) => (hour - places[i].hour) / (y - places[i].y));
  return places.map((place, i) => {
    const [before = 0, after = 0] = [paces[i - 1], paces[i]];
    return { ...place, pace: before && after ? (2 * before * after) / (before + after) : 0 };
  });
}
function placeOnArc(along, mountain, across, climb) {
  return {
    x: mix(mountain.left + mountain.hood * 0.66, across * 0.95, along),
    up: climb * Math.sin(Math.PI * along) + ORB_RADIUS * 1.25,
  };
}
const topOf = (element) => element.getBoundingClientRect().top + scrollY;
function startDay() {
  const day = document.querySelector('.day');
  const find = (selector) => day.querySelector(selector);
  const findAll = (selector) => [...day.querySelectorAll(selector)];
  const heading = find('.intro h2');
  const intro = find('.intro');
  const nav = find('.section-nav');
  const links = findAll('.section-links a');
  const linked = links.map((link) => find(link.getAttribute('href')));
  const skies = findAll('.day-sky');
  const skyAtFoot = find('.day-sky.is-foot');
  const skyAtTop = find('.sky-at-top');
  const edgeAtTop = find('.sky-edge.is-top');
  const edgeAtFoot = find('.sky-edge.is-foot');
  const steps = find('.section-steps');
  const orbs = findAll('.orb');
  const ending = byId('closing');
  const footer = document.querySelector('.ending footer');
  const colors = {};
  let sizes = null;
  let drawnFor = '';
  let orbsFor = -1;
  let colorsFor = '';
  const colorOf = (name) => {
    colors[name] ??= readColor(getComputedStyle(day).getPropertyValue(name));
    return colors[name];
  };
  const drawRidge = ({ left, across, headings, climb }) => {
    const wanted = [left, across, headings, climb].join();
    if (wanted === drawnFor) return;
    drawnFor = wanted;
    const mountain = placeHood(across, headings);
    const path = ridgePath(mountain, across, left);
    day.style.setProperty('--left', px(left));
    const line = find('.ridge-line');
    line.setAttribute('viewBox', `0 ${-climb} ${across} ${climb + 2}`);
    line.setAttribute('width', across);
    line.setAttribute('height', climb + 2);
    find('.ridge-line .outline').setAttribute('d', path);
    find('#over-ridge path').setAttribute('d', `${path}V${-2 * climb - 4 * ORB_RADIUS}H${-left}Z`);
    Object.entries(hoodLight(mountain)).forEach(([name, value]) => find('.hood-light').setAttribute(name, value));
    orbs.forEach((orb) => {
      orb.querySelectorAll('[data-along]').forEach((shape) => {
        const { x, up } = placeOnArc(Number(shape.dataset.along), mountain, across, climb);
        shape.setAttribute('transform', `translate(${x.toFixed(1)} ${(-up).toFixed(1)})`);
        if (!orb.dataset.moves) return;
        const { along, under } = BEHIND[orb.dataset.moves];
        const behind = placeOnArc(along, mountain, across, climb);
        orb.style.setProperty('--aside', px(behind.x - x));
        orb.style.setProperty('--below', px(up - behind.up + under));
      });
    });
  };
  const measure = () => {
    const height = innerHeight;
    const { left, width: across } = heading.getBoundingClientRect();
    const style = getComputedStyle(day);
    const [foot, climb] = ['--foot', '--climb'].map((name) => parseFloat(style.getPropertyValue(name)));
    const headings = find('.section-grid > header').getBoundingClientRect().width;
    const [pastWindow, melts] = ['--past-window', '--melts'].map((name) => parseFloat(style.getPropertyValue(name)));
    skies.forEach((sky) => {
      sky.height = Math.round(sky.offsetHeight * devicePixelRatio);
    });
    colorsFor = '';
    drawRidge({ left, across, headings, climb });
    const start = topOf(day);
    const rest = topOf(ending);
    const [behind, over] = findAll('.day-sky-track');
    behind.style.height = px(topOf(footer) - start);
    over.style.height = px(topOf(footer) + footer.offsetHeight - start);
    find('.ridge-track').style.height = px(rest + foot - start);
    const row = topOf(intro) + intro.offsetHeight + parseFloat(getComputedStyle(nav).marginTop);
    const hasLinksOnTop = getComputedStyle(nav).position === 'sticky';
    const restsAt = rest + foot - height;
    const places = [intro, ...linked, find('#good-to-know'), ending].map(topOf);
    const [atIntro, atPodcasts, atAlarms, atSleep, atSky, atAccessibility, atPrice, atFacts, atEnding] = places;
    const { early, atLatest } = LINE_GOES_BEFORE;
    const lineGoes = Math.max(restsAt - early, Math.min(atPrice, restsAt - atLatest));
    const hours = withPaces([
      { y: atIntro - height * 0.35, hour: 4.6 },
      { y: mix(atIntro, atPodcasts, 0.6), hour: 6.2 },
      { y: atPodcasts, hour: 7.4 },
      { y: mix(atPodcasts, atAlarms, 0.5), hour: 12 },
      { y: atAlarms, hour: 16.4 },
      { y: mix(atAlarms, atSleep, 0.72), hour: 19.4 },
      { y: atSleep, hour: 20.6 },
      { y: atSky, hour: 24 },
      { y: mix(atSky, atAccessibility, 0.85), hour: 28.4 },
      { y: atFacts, hour: 30 },
      { y: atEnding, hour: 31 },
    ]);
    sizes = {
      height,
      sky: { height: skies[0].offsetHeight, pastWindow, melts },
      hours,
      atIntro,
      atEnding,
      row,
      hasLinksOnTop,
      coversFrom: hasLinksOnTop ? row : start,
      restsAt,
      lineGoes,
      setsAt: hasLinksOnTop ? lineGoes : Math.min(restsAt - atLatest, topOf(find('#reviews')) - height / 2),
      linksGo: Math.max(atFacts - height * 0.32, atPrice),
      start,
    };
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
    const share = shareBetween(from.hour, to.hour, hour);
    const { height, pastWindow, melts } = sizes.sky;
    const inCanvas = (y) => Math.max(0, Math.round(y - scrollY + pastWindow));
    const comesIn = { from: inCanvas(sizes.start), to: inCanvas(sizes.row) };
    const wanted = [from.name, to.name, share.toFixed(4), comesIn.from, comesIn.to].join();
    if (wanted === colorsFor) return;
    colorsFor = wanted;
    const colorAt = (where) => mixColors(colorOf(`--${from.name}${where}`), colorOf(`--${to.name}${where}`), share);
    const [high, low] = [colorAt(''), colorAt('-low')];
    day.style.setProperty('--sky-now', `oklab(${high.map((value) => value.toFixed(5)).join(' ')})`);
    const foot = height - pastWindow;
    const page = toRGB(colorOf('--page'));
    const stops = [
      { at: mix(pastWindow, foot, 0.35), color: toRGB(high) },
      { at: foot - melts, color: toRGB(low) },
      { at: foot, color: melts ? page : toRGB(low) },
    ];
    paintSky(skies, height, stops, { ...comesIn, color: page });
  };
  const moveRidge = (shown) => {
    const { height, atIntro, restsAt, lineGoes } = sizes;
    const covers = smooth(shareBetween(atIntro - height * 0.7, atIntro - height * 0.42, scrollY));
    day.style.setProperty('--shown', shown);
    find('.ridge-line').classList.toggle('is-gone', scrollY > lineGoes);
    steps.classList.toggle('is-shown', shown > 0.5);
    const stays = 1 - smooth(shareBetween(restsAt + 60, restsAt + 170, scrollY));
    skyAtFoot.style.opacity = covers * stays;
    edgeAtFoot.hidden = covers < 1 || scrollY > restsAt;
  };
  const showOrb = (current) => {
    const sections = [intro, ...linked, ending];
    const now = sections.indexOf(current);
    if (now === orbsFor) return;
    const isUnderWay = orbs.map((orb) => orb.getAnimations());
    find('.ridge-line').classList.toggle('is-going-back', now < orbsFor);
    orbsFor = now;
    orbs.forEach((orb, i) => {
      const own = orb.dataset.during.split(' ').map((id) => sections.indexOf(byId(id)));
      orb.classList.toggle('is-here', own.includes(now));
      orb.classList.toggle('is-on-last', now >= own.at(-1));
      orb.classList.toggle('is-past', now > own.at(-1));
      isUnderWay[i].forEach((change) => {
        if (change.transitionProperty === 'opacity' || !own.includes(now)) change.updatePlaybackRate(4);
      });
    });
  };
  const moveLinks = () => {
    const { height, row, linksGo, hasLinksOnTop, coversFrom, setsAt } = sizes;
    const stays = 1 - smooth(shareBetween(linksGo, linksGo + height * 0.18, scrollY));
    const clears = smooth(shareBetween(linksGo + height * 0.2, linksGo + height * 0.42, scrollY));
    nav.style.setProperty('--pinned', hasLinksOnTop ? smooth(shareBetween(row - 110, row, scrollY)).toFixed(3) : 0);
    nav.style.opacity = stays;
    nav.style.visibility = stays > 0.02 ? '' : 'hidden';
    const covers = shareBetween(coversFrom, coversFrom + 50, scrollY) * (hasLinksOnTop ? 1 - clears : 1);
    skyAtTop.style.opacity = covers;
    edgeAtTop.hidden = covers < 0.1;
    const current = linked.findLast((section) => section.getBoundingClientRect().top < height * 0.5);
    const isEarly = !current || linked[0].getBoundingClientRect().top > Math.min(height * 0.3, 240);
    showOrb(scrollY > setsAt ? ending : isEarly ? intro : current);
    links.forEach((link, i) => {
      if (linked[i] === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  const turn = () => {
    const { height, atIntro, atEnding, start } = sizes;
    const shown = smooth(shareBetween(atIntro - height * 0.4, atIntro - height * 0.1, scrollY));
    const reading = scrollY + height * 0.55;
    colorSky(hourAt(reading));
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
const LEFT_THE_TOP = 0.25;
const NUDGE = { by: 4, time: 450 };
const PAST = { section: 8, ending: 100 };
const NEXT_UP_TINT = 'var(--moss)';
function nudge(arrow, by) {
  if (reduceMotion) return;
  const slides = [
    { transform: 'none', easing: 'ease-out' },
    { transform: `translateY(${by}px)`, offset: 0.35, easing: 'ease-in-out' },
    { transform: 'none' },
  ];
  arrow.querySelector('.icon').animate(slides, NUDGE.time);
}
function startSectionSteps() {
  const ups = document.querySelectorAll('.section-steps button:first-child');
  const downs = document.querySelectorAll('.section-steps button:last-child');
  const toTop = document.querySelector('.back-to-top.is-in-place');
  const ending = byId('closing');
  const sections = [
    byId('tour'),
    ...document.querySelectorAll('.day .intro, .day .section, .day .section-row'),
    ending,
  ];
  const findStops = () => {
    const room = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const end = document.documentElement.scrollHeight - innerHeight;
    return sections.reduce((found, section) => {
      const { top, bottom } = section.getBoundingClientRect();
      if (section.classList.contains('section-row') && bottom + scrollY <= found.at(-1).y + innerHeight) return found;
      const over = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
      const y = Math.min(end, Math.max(0, Math.round(top + scrollY - over - (section === ending ? 0 : room))));
      const past = section === ending ? PAST.ending : PAST.section;
      return [...found, { y, past, tint: section.style.getPropertyValue('--tint') || NEXT_UP_TINT }];
    }, []);
  };
  let stops = [];
  let headedFor = null;
  let glideTimer = 0;
  const place = () => headedFor ?? scrollY;
  const stopAbove = () => stops.findLast(({ y, past }) => y < place() - past);
  const stopBelow = () => stops.find(({ y }) => y > place() + PAST.section);
  const paint = () => {
    toTop.classList.toggle('is-shown', scrollY > innerHeight * LEFT_THE_TOP);
    [
      [ups, stopAbove()],
      [downs, stopBelow()],
    ].forEach(([arrows, stop]) =>
      arrows.forEach((arrow) => {
        arrow.setAttribute('aria-disabled', !stop);
        arrow.style.setProperty('--goes-to', stop?.tint ?? NEXT_UP_TINT);
      }),
    );
  };
  const measure = () => {
    stops = findStops();
    paint();
  };
  const arrive = () => (headedFor = null);
  const step = (findStop, by) => (event) => {
    stops = findStops();
    const stop = findStop();
    if (!stop) return;
    nudge(event.currentTarget, by);
    headedFor = stop.y;
    paint();
    clearTimeout(glideTimer);
    glideTimer = setTimeout(arrive, GLIDE_TIME);
    scrollTo({ top: stop.y, behavior: reduceMotion ? 'instant' : 'smooth' });
  };
  ups.forEach((arrow) => arrow.addEventListener('click', step(stopAbove, -NUDGE.by)));
  downs.forEach((arrow) => arrow.addEventListener('click', step(stopBelow, NUDGE.by)));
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
    const more = `${section.querySelectorAll('.is-extra').length} más`;
    word.data = more;
    button.addEventListener('click', () => {
      const place = button.getBoundingClientRect().top;
      const isOpen = section.classList.toggle('is-open');
      word.data = isOpen ? 'Menos' : more;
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
const TURN_RING = 107; 
const IN_VIEW = 0.3;
const MOSTLY_IN_VIEW = 0.6;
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
  let onScreen = false;
  let held = false;
  const show = (group) =>
    shows.forEach((item) => item.classList.toggle('is-showing', Number(item.dataset.group) === group));
  const turn = pause
    .querySelector('.turn-ring circle:last-child')
    .animate({ strokeDashoffset: [TURN_RING, 0] }, { duration: TURN_TIME, fill: 'both' });
  const run = () => {
    if (showsPaused || !onScreen || held || document.hidden) turn.pause();
    else turn.play();
  };
  const turnBy = (step) => {
    current = (current + step + groups) % groups;
    show(current);
    turn.currentTime = 0;
    run();
  };
  turn.onfinish = () => turnBy(1);
  const hold = (holds) => {
    held = holds;
    run();
  };
  const refresh = () => {
    pause.classList.toggle('is-paused', showsPaused);
    pause.setAttribute('aria-label', showsPaused ? 'Reproducir los programas' : 'Pausar los programas');
    run();
  };
  pause.addEventListener('click', () => {
    held = false; 
    pauseShows(!showsPaused);
  });
  previous.addEventListener('click', () => turnBy(-1));
  next.addEventListener('click', () => turnBy(1));
  section.addEventListener('pointerenter', ({ pointerType }) => {
    if (pointerType === 'mouse') hold(true);
  });
  section.addEventListener('pointerleave', () => hold(false));
  section.addEventListener('focusin', () => {
    if (!showsPaused && section.querySelector(':focus-visible')) pauseShows(true);
  });
  document.addEventListener('visibilitychange', run);
  const waits = !reduceMotion && section.getBoundingClientRect().top > innerHeight;
  if (waits) show(null);
  new IntersectionObserver(
    (entries) => {
      const { intersectionRatio } = entries.at(-1);
      if (intersectionRatio >= IN_VIEW) show(current);
      onScreen = intersectionRatio >= MOSTLY_IN_VIEW;
      run();
    },
    { threshold: [IN_VIEW, MOSTLY_IN_VIEW] },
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
  const badge = ending.querySelector('.get-the-app');
  let timer = 0;
  let onScreen = false;
  let seen = false;
  const findSky = (isRight) => {
    const box = ending.getBoundingClientRect();
    const button = badge.getBoundingClientRect();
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
