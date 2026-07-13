// Mock ma'lumotlar bazasi: kinolar, kinoteatrlar, seanslar va joylar xaritasi.
// Haqiqiy loyihada bu ma'lumotlar backend / API orqali kelishi mumkin.

export const CINEMAS = [
  { id: "mega-planet", name: "Mega Planet", city: "Toshkent" },
  { id: "panorama", name: "Kinoteatr Panorama", city: "Toshkent" },
  { id: "imax-tc", name: "IMAX Tashkent City", city: "Toshkent" },
  { id: "cinemapark", name: "Cinemapark", city: "Samarqand" },
];

const TIMES = ["10:00", "12:30", "15:00", "17:40", "20:10", "22:30"];

function pad(n) {
  return n < 10 ? `0${n}` : `${n}`;
}

function dateLabel(offset) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function generateSessions(movieId) {
  const sessions = [];
  const dateOffsets = [0, 1, 2];

  dateOffsets.forEach((offset, di) => {
    const cinemaA = CINEMAS[(movieId + di) % CINEMAS.length];
    const cinemaB = CINEMAS[(movieId + di + 1) % CINEMAS.length];
    [cinemaA, cinemaB].forEach((cinema, ci) => {
      const time = TIMES[(movieId + di * 2 + ci) % TIMES.length];
      const format = (movieId + di + ci) % 3 === 0 ? "3D" : "2D";
      sessions.push({
        id: `${movieId}-${offset}-${ci}`,
        movieId,
        date: dateLabel(offset),
        time,
        cinemaId: cinema.id,
        cinema: cinema.name,
        city: cinema.city,
        hall: `${ci + 1}-zal`,
        format,
        price: {
          standard: 32000 + (movieId % 3) * 3000,
          vip: 55000 + (movieId % 3) * 5000,
        },
      });
    });
  });

  return sessions;
}

const RAW_MOVIES = [
  {
    title: "Chang'i sayyorasi",
    genres: ["Fantastika", "Jangari"],
    duration: 132,
    age: 13,
    imdb: 8.4,
    description:
      "Insoniyat yangi sayyorani mustamlaka qilishga urinayotgan paytda, bir guruh jasur uchuvchilar noma'lum sirlar bilan to'qnash keladi. Nafas qaytaruvchi tezlik va ajoyib CGI effektlar bilan to'la sarguzasht.",
  },
  {
    title: "Yurak amri",
    genres: ["Drama", "Melodrama"],
    duration: 108,
    age: 16,
    imdb: 7.9,
    description:
      "Ikki qalbning to'qnashuvi, oilaviy qadriyatlar va tanlov haqidagi ta'sirchi hikoya. Zamonaviy Toshkent fonida sevgi va sadoqat haqida chuqur drama.",
  },
  {
    title: "Kulgi zavodi",
    genres: ["Komediya"],
    duration: 96,
    age: 6,
    imdb: 7.2,
    description:
      "Kichik shahardagi eng baxtsiz oila birdaniga omad zavodiga aylanadi. Kulib-kulib tugatadigan, butun oila bo'lib tomosha qilsa bo'ladigan yorqin komediya.",
  },
  {
    title: "Zulmat qo'riqchisi",
    genres: ["Horror", "Triller"],
    duration: 101,
    age: 18,
    imdb: 6.8,
    description:
      "Tashlandiq qishloqda paydo bo'lgan g'ayritabiiy kuch mahalliy aholini vahimaga soladi. Yurak urishini tezlashtiradigan qo'rqinchli kino.",
  },
  {
    title: "Ichki dunyo 2",
    genres: ["Animatsiya", "Oilaviy"],
    duration: 94,
    age: 0,
    imdb: 8.6,
    description:
      "Sevimli qahramonlar qaytib keldi! Bu safar his-tuyg'ular olamida yangi, kutilmagan mehmon paydo bo'ladi. Butun oila uchun ajoyib animatsion sarguzasht.",
  },
  {
    title: "Tezlik qonuni",
    genres: ["Jangari", "Boevik"],
    duration: 118,
    age: 16,
    imdb: 7.5,
    description:
      "Ko'cha poygalari dunyosida yashaydigan haydovchi o'z oilasini himoya qilish uchun eng xavfli poygaga qatnashadi. Motorlar gurillashi va portlashlarga to'la.",
  },
  {
    title: "Sirli imperiya",
    genres: ["Fantastika", "Sarguzasht"],
    duration: 141,
    age: 13,
    imdb: 8.1,
    description:
      "Qadimiy imperiya sirlarini ochishga intilgan tadqiqotchilar guruhi kutilmagan xavf-xatarlarga duch keladi. Katta ekranda ko'rish uchun mo'ljallangan improviz vizual ziyofat.",
  },
  {
    title: "Oxirgi kechirim",
    genres: ["Drama", "Jinoyat"],
    duration: 124,
    age: 16,
    imdb: 8.0,
    description:
      "Sobiq sud xodimi o'z o'tmishidagi xatosini tuzatish uchun xavfli yo'lga kirishadi. Kuchli ssenariy va ishonarli o'yin bilan ajralib turadi.",
  },
  {
    title: "Kichkina qahramonlar",
    genres: ["Animatsiya", "Komediya"],
    duration: 88,
    age: 0,
    imdb: 7.7,
    description:
      "Kichkina o'yinchoqlar shaharni yovuz robotdan qutqarish uchun katta sarguzashtga chiqadi. Bolalar va kattalar uchun quvnoq multfilm.",
  },
  {
    title: "Qorong'u shahar",
    genres: ["Triller", "Detektiv"],
    duration: 115,
    age: 18,
    imdb: 7.6,
    description:
      "Detektiv bir necha kunlik davomida shahar tubidagi yashirin sirlarni ochib tashlaydi. Har bir daqiqada kutilmagan burilishlar bilan to'la.",
  },
  {
    title: "Bahor yomg'iri",
    genres: ["Melodrama"],
    duration: 102,
    age: 13,
    imdb: 7.3,
    description:
      "Ikki begona odam bahorgi Samarqandda tasodifan uchrashadi va hayotlari butunlay o'zgaradi. Iliq va samimiy sevgi qissasi.",
  },
  {
    title: "Cho'l bo'roni",
    genres: ["Jangari", "Vestern"],
    duration: 128,
    age: 16,
    imdb: 7.8,
    description:
      "Sahroning o'rtasida yashiringan boylik uchun bo'lgan kurash qonli janglarga aylanadi. Klassik vestern uslubidagi zamonaviy jangari.",
  },
];

export const MOVIES = RAW_MOVIES.map((m, idx) => {
  const id = idx + 1;
  return {
    id,
    ...m,
    poster: `https://picsum.photos/seed/kino-poster-${id}/480/720`,
    banner: `https://picsum.photos/seed/kino-banner-${id}/1600/760`,
    premiere: dateLabel(-(id % 10)),
    language: id % 2 === 0 ? "Rus tilida (o'zbek subtitr)" : "O'zbek tilida",
    sessions: generateSessions(id),
  };
});

export function getMovieById(id) {
  return MOVIES.find((m) => String(m.id) === String(id));
}

export function getSessionById(sessionId) {
  for (const movie of MOVIES) {
    const session = movie.sessions.find((s) => s.id === sessionId);
    if (session) return { movie, session };
  }
  return null;
}

export function getAllDates() {
  const dates = new Set();
  MOVIES.forEach((m) => m.sessions.forEach((s) => dates.add(s.date)));
  return Array.from(dates).sort();
}

// --- Joylar xaritasi (zal sxemasi) ---

export const SEAT_ROWS = ["A", "B", "C", "D", "E", "F", "G", "H"];
export const SEATS_PER_ROW = 14;
export const VIP_ROWS = ["G", "H"];
export const AISLE_AFTER = 7; // 7-joydan keyin oradan o'tish yo'lagi

function seededRandom(seed) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (Math.imul(31, h) + seed.charCodeAt(i)) | 0;
  }
  return function next() {
    h = Math.imul(h ^ (h >>> 15), h | 1);
    h ^= h + Math.imul(h ^ (h >>> 7), h | 61);
    return ((h ^ (h >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateBookedSeats(sessionId) {
  const rand = seededRandom(sessionId || "default");
  const booked = new Set();
  SEAT_ROWS.forEach((row) => {
    for (let n = 1; n <= SEATS_PER_ROW; n++) {
      if (rand() < 0.26) booked.add(`${row}${n}`);
    }
  });
  return booked;
}

export function isVipSeat(row) {
  return VIP_ROWS.includes(row);
}

export function formatPrice(value) {
  return `${value.toLocaleString("ru-RU")} so'm`;
}

export function formatDateHuman(dateStr) {
  const days = [
    "Yakshanba",
    "Dushanba",
    "Seshanba",
    "Chorshanba",
    "Payshanba",
    "Juma",
    "Shanba",
  ];
  const months = [
    "yanvar",
    "fevral",
    "mart",
    "aprel",
    "may",
    "iyun",
    "iyul",
    "avgust",
    "sentyabr",
    "oktyabr",
    "noyabr",
    "dekabr",
  ];
  const d = new Date(dateStr);
  return `${d.getDate()} ${months[d.getMonth()]}, ${days[d.getDay()]}`;
}
