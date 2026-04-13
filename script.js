/* ============================================================
   VEDIC GHADI — script.js
   Full astronomical calculations, Panchang, Vedic Time,
   Canvas Clock, Sound Engine, UI Logic
   ============================================================ */

'use strict';

// ============================================================
// SECTION 1: CONSTANTS & DATA TABLES
// ============================================================

const TITHI_NAMES = {
  en: ['Pratipada','Dwitiya','Tritiya','Chaturthi','Panchami','Shashthi','Saptami',
       'Ashtami','Navami','Dashami','Ekadashi','Dwadashi','Trayodashi','Chaturdashi',
       'Purnima/Amavasya'],
  hi: ['प्रतिपदा','द्वितीया','तृतीया','चतुर्थी','पंचमी','षष्ठी','सप्तमी',
       'अष्टमी','नवमी','दशमी','एकादशी','द्वादशी','त्रयोदशी','चतुर्दशी',
       'पूर्णिमा/अमावस्या']
};

const NAKSHATRA_NAMES = {
  en: ['Ashwini','Bharani','Krittika','Rohini','Mrigashira','Ardra','Punarvasu',
       'Pushya','Ashlesha','Magha','Purva Phalguni','Uttara Phalguni','Hasta',
       'Chitra','Swati','Vishakha','Anuradha','Jyeshtha','Mula','Purva Ashadha',
       'Uttara Ashadha','Shravana','Dhanishtha','Shatabhisha','Purva Bhadrapada',
       'Uttara Bhadrapada','Revati'],
  hi: ['अश्विनी','भरणी','कृत्तिका','रोहिणी','मृगशिरा','आर्द्रा','पुनर्वसु',
       'पुष्य','आश्लेषा','मघा','पूर्व फाल्गुनी','उत्तर फाल्गुनी','हस्त',
       'चित्रा','स्वाति','विशाखा','अनुराधा','ज्येष्ठा','मूल','पूर्व आषाढा',
       'उत्तर आषाढा','श्रवण','धनिष्ठा','शतभिषा','पूर्व भाद्रपद',
       'उत्तर भाद्रपद','रेवती']
};

const YOGA_NAMES = {
  en: ['Vishkambha','Preeti','Ayushman','Saubhagya','Shobhana','Atiganda',
       'Sukarman','Dhriti','Shoola','Ganda','Vriddhi','Dhruva','Vyaghata',
       'Harshana','Vajra','Siddhi','Vyatipata','Variyan','Parigha','Shiva',
       'Siddha','Sadhya','Shubha','Shukla','Brahma','Indra','Vaidhriti'],
  hi: ['विष्कम्भ','प्रीति','आयुष्मान','सौभाग्य','शोभन','अतिगण्ड',
       'सुकर्मन','धृति','शूल','गण्ड','वृद्धि','ध्रुव','व्याघात',
       'हर्षण','वज्र','सिद्धि','व्यतीपात','वरीयान','परिघ','शिव',
       'सिद्ध','साध्य','शुभ','शुक्ल','ब्रह्म','इन्द्र','वैधृति']
};

const KARANA_NAMES = {
  en: ['Bava','Balava','Kaulava','Taitula','Garija','Vanija','Vishti',
       'Shakuni','Chatushpada','Naga','Kimstughna'],
  hi: ['बव','बालव','कौलव','तैतुल','गरज','वाणिज','विष्टि',
       'शकुनि','चतुष्पद','नाग','किंस्तुघ्न']
};

const MAAS_NAMES = {
  en: ['Chaitra','Vaishakha','Jyeshtha','Ashadha','Shravana','Bhadrapada',
       'Ashwin','Kartika','Margashirsha','Pausha','Magha','Phalguna'],
  hi: ['चैत्र','वैशाख','ज्येष्ठ','आषाढ','श्रावण','भाद्रपद',
       'आश्विन','कार्तिक','मार्गशीर्ष','पौष','माघ','फाल्गुन']
};

const PAKSHA_NAMES = {
  en: ['Shukla Paksha','Krishna Paksha'],
  hi: ['शुक्ल पक्ष','कृष्ण पक्ष']
};

const RASHI_NAMES = {
  en: ['Aries','Taurus','Gemini','Cancer','Leo','Virgo',
       'Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'],
  hi: ['मेष','वृष','मिथुन','कर्क','सिंह','कन्या',
       'तुला','वृश्चिक','धनु','मकर','कुम्भ','मीन']
};

const WEEKDAY_NAMES = {
  en: ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
  hi: ['रविवार','सोमवार','मंगलवार','बुधवार','गुरुवार','शुक्रवार','शनिवार']
};

const MOON_PHASE_NAMES = {
  en: ['New Moon','Waxing Crescent','First Quarter','Waxing Gibbous',
       'Full Moon','Waning Gibbous','Last Quarter','Waning Crescent'],
  hi: ['अमावस्या','शुक्ल पक्ष','प्रथमाष्टमी','शुक्ल पक्ष (पूर्ण)',
       'पूर्णिमा','कृष्ण पक्ष','कृष्णाष्टमी','कृष्ण पक्ष (क्षीण)']
};

// Rahu Kaal slot index (1-based, out of 8 equal day parts) by day of week (0=Sun)
const RAHU_SLOTS   = [8, 2, 7, 5, 6, 4, 3];
const GULIKA_SLOTS = [7, 6, 5, 4, 3, 2, 1];
const YAMA_SLOTS   = [4, 3, 2, 1, 5, 6, 7];

// Nakshatra colors for clock ring (27 colors)
const NAKSHATRA_COLORS = [
  '#FF6B6B','#FF8E53','#FFA726','#FFCA28','#D4E157','#A5D6A7',
  '#4DB6AC','#4DD0E1','#4FC3F7','#64B5F6','#7986CB','#9575CD',
  '#BA68C8','#F06292','#FF8A65','#FFB74D','#DCE775','#81C784',
  '#4DB6AC','#26C6DA','#42A5F5','#5C6BC0','#7E57C2','#AB47BC',
  '#EC407A','#EF5350','#FF7043'
];

// ============================================================
// SECTION 2: APPLICATION STATE
// ============================================================

const STATE = {
  lang: 'en',           // 'en' | 'hi'
  theme: 'dark',        // 'dark' | 'light'
  clockMode: 'vedic',   // 'vedic' | 'modern'
  soundEnabled: true,
  lat: 28.6139,         // Default: New Delhi
  lng: 77.2090,
  locationName: 'New Delhi',
  sunrise: null,        // decimal hours
  sunset: null,
  solarNoon: null,
  lastGhati: -1,
  audioCtx: null,
  stars: [],
  animFrame: null,
  panchangData: null,
  muhuratData: null,
  vedicTime: null,
};

// ============================================================
// SECTION 3: ASTRONOMICAL CALCULATIONS
// ============================================================

/** Convert Date to Julian Day Number */
function dateToJD(date) {
  const Y = date.getUTCFullYear();
  const M = date.getUTCMonth() + 1;
  const D = date.getUTCDate() + (date.getUTCHours() + date.getUTCMinutes()/60 + date.getUTCSeconds()/3600) / 24;
  let A, B;
  const y = M <= 2 ? Y - 1 : Y;
  const m = M <= 2 ? M + 12 : M;
  A = Math.trunc(y / 100);
  B = 2 - A + Math.trunc(A / 4);
  return Math.trunc(365.25 * (y + 4716)) + Math.trunc(30.6001 * (m + 1)) + D + B - 1524.5;
}

/** Solar position — returns { longitude, declination, rightAscension } */
function getSolarPosition(jd) {
  const T = (jd - 2451545.0) / 36525.0;
  // Geometric mean longitude of Sun (degrees)
  let L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
  L0 = ((L0 % 360) + 360) % 360;
  // Mean anomaly (degrees)
  let M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
  M = ((M % 360) + 360) % 360;
  const Mr = M * Math.PI / 180;
  // Equation of centre
  const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(Mr)
           + (0.019993 - 0.000101 * T) * Math.sin(2 * Mr)
           + 0.000289 * Math.sin(3 * Mr);
  // Sun's true longitude
  let sunLon = L0 + C;
  sunLon = ((sunLon % 360) + 360) % 360;
  // Apparent longitude (nutation + aberration)
  const Om = 125.04 - 1934.136 * T;
  const appLon = sunLon - 0.00569 - 0.00478 * Math.sin(Om * Math.PI / 180);
  // Obliquity of the ecliptic
  const eps0 = 23.0 + 26.0/60 + 21.448/3600
             - (46.8150/3600) * T - (0.00059/3600) * T * T + (0.001813/3600) * T * T * T;
  const eps = eps0 + 0.00256 * Math.cos(Om * Math.PI / 180);
  const epsr = eps * Math.PI / 180;
  const appLonr = appLon * Math.PI / 180;
  // Right ascension and declination
  const ra = Math.atan2(Math.cos(epsr) * Math.sin(appLonr), Math.cos(appLonr));
  const dec = Math.asin(Math.sin(epsr) * Math.sin(appLonr));
  return {
    longitude: sunLon,
    apparentLongitude: appLon,
    declination: dec,
    rightAscension: ((ra * 180 / Math.PI) % 360 + 360) % 360 / 15  // hours
  };
}

/** Lunar position — returns { longitude, latitude } (Meeus Ch47, ~40 terms) */
function getLunarPosition(jd) {
  const T = (jd - 2451545.0) / 36525.0;
  const r = Math.PI / 180;

  // Fundamental arguments (degrees)
  let Lp = 218.3164477 + 481267.88123421*T - 0.0015786*T*T + T*T*T/538841 - T*T*T*T/65194000;
  let D  = 297.8501921 + 445267.1114034*T  - 0.0018819*T*T + T*T*T/545868 - T*T*T*T/113065000;
  let M  = 357.5291092 + 35999.0502909*T   - 0.0001536*T*T + T*T*T/24490000;
  let Mp = 134.9633964 + 477198.8675055*T  + 0.0087414*T*T + T*T*T/69699 - T*T*T*T/14712000;
  let F  = 93.2720950  + 483202.0175233*T  - 0.0036539*T*T - T*T*T/3526000 + T*T*T*T/863310000;

  // Normalise
  [Lp, D, M, Mp, F] = [Lp, D, M, Mp, F].map(x => ((x % 360) + 360) % 360);

  const Dr = D * r, Mr = M * r, Mpr = Mp * r, Fr = F * r;

  // E correction for Sun's eccentricity
  const E = 1 - 0.002516 * T - 0.0000074 * T * T;
  const E2 = E * E;

  // Longitude sum (units: 0.000001 degrees)
  let sumL = 0;
  const Lterms = [
    [0,0,1,0, 6288774], [2,0,-1,0,1274027], [2,0,0,0,658314],
    [0,0,2,0, 213618],  [0,1,0,0,-185116,true], [0,0,0,2,-114332],
    [2,0,-2,0,58793], [2,-1,-1,0,57066,true], [2,0,1,0,53322],
    [2,-1,0,0,45758,true], [0,1,-1,0,-40923,true], [1,0,0,0,-34720],
    [0,1,1,0,-30383,true], [2,0,0,-2,15327], [0,0,1,2,-12528],
    [0,0,1,-2,10980], [4,0,-1,0,10675], [0,0,3,0,10034],
    [4,0,-2,0,8548], [2,1,-1,0,-7888,true], [2,1,0,0,-6766,true],
    [1,0,-1,0,-5163], [1,1,0,0,4987,true], [2,-1,1,0,4036,true],
    [2,0,2,0,3994], [4,0,0,0,3861], [2,0,-3,0,3665],
    [0,1,-2,0,-2689,true], [2,0,-1,2,-2602], [2,-1,-2,0,2390,true],
    [1,0,1,0,-2348], [2,-2,0,0,2236,true], [0,1,2,0,-2120,true],
    [0,2,0,0,-2069,true,true], [2,-2,-1,0,2048,true], [2,0,1,-2,-1773],
    [2,0,0,2,-1595], [4,-1,-1,0,1215,true], [0,0,2,2,-1110],
    [3,0,-1,0,-1088], [2,1,1,0,-1074,true], [0,0,2,-2,1044]
  ];

  for (const t of Lterms) {
    const [d, m_, mp, f, coeff, useE, useE2] = t;
    let arg = d*Dr + m_*Mr + mp*Mpr + f*Fr;
    let amp = coeff;
    if (useE2) amp *= E2; else if (useE) amp *= E;
    sumL += amp * Math.sin(arg);
  }

  // Nutation correction
  const Om = ((125.0445479 - 1934.1362608*T) % 360 + 360) % 360;
  sumL += -17190 * Math.sin(Om * r) - 1280 * Math.sin(2 * Lp * r) + 460 * Math.sin(2*Om*r) * E;

  let moonLon = Lp + sumL / 1000000;
  moonLon = ((moonLon % 360) + 360) % 360;
  return { longitude: moonLon };
}

// ============================================================
// SECTION 4: SUNRISE / SUNSET (NOAA algorithm)
// ============================================================

function calcSunriseSunset(date, lat, lng) {
  const rad = Math.PI / 180;
  const start = new Date(date.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((date - start) / 86400000);

  const gamma = (2 * Math.PI / 365) * (dayOfYear - 1 + (date.getHours() - 12) / 24);
  // Equation of time (minutes)
  const eqtime = 229.18 * (0.000075 + 0.001868*Math.cos(gamma) - 0.032077*Math.sin(gamma)
                 - 0.014615*Math.cos(2*gamma) - 0.04089*Math.sin(2*gamma));
  // Solar declination (radians)
  const decl = 0.006918 - 0.399912*Math.cos(gamma) + 0.070257*Math.sin(gamma)
             - 0.006758*Math.cos(2*gamma) + 0.000907*Math.sin(2*gamma)
             - 0.002697*Math.cos(3*gamma) + 0.00148*Math.sin(3*gamma);

  const cosHA = (Math.cos(90.833 * rad) - Math.sin(lat * rad) * Math.sin(decl))
               / (Math.cos(lat * rad) * Math.cos(decl));

  if (Math.abs(cosHA) > 1) {
    // Polar day/night — return approximate values
    const isDay = decl * lat * rad > 0;
    return isDay
      ? { sunrise: 0, sunset: 24, solarNoon: 12 }
      : { sunrise: 12, sunset: 12, solarNoon: 12 };
  }

  const haAngle = Math.acos(cosHA) / rad;
  const solarNoonMin = 720 - 4 * lng - eqtime;
  const tzOffsetMin = -date.getTimezoneOffset();

  const sunriseMin = solarNoonMin - haAngle * 4;
  const sunsetMin  = solarNoonMin + haAngle * 4;

  return {
    sunrise:   (sunriseMin  + tzOffsetMin) / 60,
    sunset:    (sunsetMin   + tzOffsetMin) / 60,
    solarNoon: (solarNoonMin + tzOffsetMin) / 60
  };
}

// ============================================================
// SECTION 5: VEDIC TIME (GHATI / PAL / VIPALA)
// ============================================================

function calcVedicTime(date) {
  const h = date.getHours();
  const m = date.getMinutes();
  const s = date.getSeconds();
  const ms = date.getMilliseconds();
  const totalSec = h * 3600 + m * 60 + s + ms / 1000;
  // 1 Ghati = 24 minutes = 1440 seconds
  // 1 Pal   = 24 seconds  (60 Pal = 1 Ghati)
  // 1 Vipala = 0.4 seconds (60 Vipala = 1 Pal)
  const ghatiTotal = totalSec / 1440;
  const ghati = Math.floor(ghatiTotal);
  const palTotal = (ghatiTotal - ghati) * 60;
  const pal = Math.floor(palTotal);
  const vipala = Math.floor((palTotal - pal) * 60);
  return { ghati, pal, vipala, ghatiDecimal: ghatiTotal };
}

function calcDayNightGhati(date, sunrise, sunset) {
  const h = date.getHours() + date.getMinutes()/60 + date.getSeconds()/3600;
  const isDay = h >= sunrise && h <= sunset;
  const dayDurHr = sunset - sunrise;
  const nightDurHr = 24 - dayDurHr;
  const dayGhati = dayDurHr * 60 / 24;   // ghati in daytime (usually ~30)
  const nightGhati = nightDurHr * 60 / 24;

  let currentGhati, totalGhati;
  if (isDay) {
    const elapsed = h - sunrise;
    currentGhati = elapsed * 60 / 24;
    totalGhati = dayGhati;
  } else {
    const elapsed = h > sunset ? h - sunset : h + (24 - sunset);
    currentGhati = elapsed * 60 / 24;
    totalGhati = nightGhati;
  }
  return { isDay, currentGhati, totalGhati };
}

// ============================================================
// SECTION 6: PANCHANG CALCULATIONS
// ============================================================

function calcPanchang(date, lat, lng) {
  const jd = dateToJD(date);
  const sun  = getSolarPosition(jd);
  const moon = getLunarPosition(jd);

  const sunLon  = sun.longitude;
  const moonLon = moon.longitude;

  // Tithi: every 12° difference = 1 tithi
  let elong = ((moonLon - sunLon) % 360 + 360) % 360;
  const tithiNum = Math.floor(elong / 12); // 0-29
  const tithiIndex = tithiNum >= 14 ? 14 : tithiNum; // map to 0-14 names
  const tithiDisplay = tithiNum === 14 ? 0 : tithiNum; // Purnima=14, Amavasya=29→15 special

  let tithiNameEN, tithiNameHI;
  if (tithiNum === 14) {
    tithiNameEN = 'Purnima'; tithiNameHI = 'पूर्णिमा';
  } else if (tithiNum === 29) {
    tithiNameEN = 'Amavasya'; tithiNameHI = 'अमावस्या';
  } else {
    const idx = tithiNum > 14 ? tithiNum - 15 : tithiNum;
    tithiNameEN = TITHI_NAMES.en[idx] || TITHI_NAMES.en[0];
    tithiNameHI = TITHI_NAMES.hi[idx] || TITHI_NAMES.hi[0];
  }

  // Paksha
  const paksha = tithiNum < 15 ? 0 : 1;

  // Nakshatra: moon longitude / (360/27)
  const nakshatraIdx = Math.floor(moonLon / (360 / 27));
  const nakshatrapada = Math.floor((moonLon % (360/27)) / (360/27/4)) + 1;

  // Yoga: (sun + moon) / (360/27)
  const yogaSum = ((sunLon + moonLon) % 360 + 360) % 360;
  const yogaIdx = Math.floor(yogaSum / (360 / 27));

  // Karana: half-tithi based
  const karanaNum = Math.floor(elong / 6);
  let karanaIdx;
  if (karanaNum === 0) karanaIdx = 10; // Kimstughna (fixed)
  else if (karanaNum === 57 || karanaNum === 58) karanaIdx = 7 + (karanaNum - 57); // Shakuni, Chatushpada
  else if (karanaNum === 59) karanaIdx = 9; // Naga
  else karanaIdx = (karanaNum - 1) % 7; // Repeating 7

  // Maas (lunar month): from Sun's zodiac position
  const maasIdx = Math.floor(sunLon / 30);

  // Vikram Samvat
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const vs = month >= 4 ? year + 57 : year + 56;

  // Rashi
  const sunRashiIdx  = Math.floor(sunLon  / 30);
  const moonRashiIdx = Math.floor(moonLon / 30);

  // Moon phase percentage illumination
  const phaseAngle = elong;
  const illumination = ((1 - Math.cos(phaseAngle * Math.PI / 180)) / 2 * 100).toFixed(0);
  const moonPhaseIdx = Math.floor(phaseAngle / 45) % 8;

  return {
    sunLon, moonLon,
    tithiNum, tithiNameEN, tithiNameHI,
    paksha, nakshatraIdx, nakshatrapada,
    yogaIdx, karanaIdx, maasIdx,
    vs, sunRashiIdx, moonRashiIdx,
    illumination, moonPhaseIdx,
    elongation: elong,
    sunDeclination: sun.declination,
    sunRA: sun.rightAscension,
  };
}

// ============================================================
// SECTION 7: MUHURAT CALCULATIONS
// ============================================================

function calcMuhurat(date, sunrise, sunset, solarNoon) {
  const day = date.getDay(); // 0=Sun
  const dayDur = sunset - sunrise;
  const slot = dayDur / 8; // each 1/8 of the day

  // Abhijit Muhurat: 48 min centered on solar noon (24 min before/after)
  const abhijitStart = solarNoon - (24/60);
  const abhijitEnd   = solarNoon + (24/60);

  // Rahu Kaal
  const rahuSlot = RAHU_SLOTS[day] - 1;   // 0-based
  const rahuStart = sunrise + rahuSlot * slot;
  const rahuEnd   = rahuStart + slot;

  // Gulika Kaal
  const gulikaSlot = GULIKA_SLOTS[day] - 1;
  const gulikaStart = sunrise + gulikaSlot * slot;
  const gulikaEnd   = gulikaStart + slot;

  // Yamaganda
  const yamaSlot = YAMA_SLOTS[day] - 1;
  const yamaStart = sunrise + yamaSlot * slot;
  const yamaEnd   = yamaStart + slot;

  return {
    abhijit: { start: abhijitStart, end: abhijitEnd },
    rahu:    { start: rahuStart,    end: rahuEnd    },
    gulika:  { start: gulikaStart,  end: gulikaEnd  },
    yama:    { start: yamaStart,    end: yamaEnd    }
  };
}

function isCurrentlyActive(periodStart, periodEnd, currentHour) {
  return currentHour >= periodStart && currentHour <= periodEnd;
}

function getMuhuratProgress(start, end, now) {
  if (now < start || now > end) return 0;
  return Math.min(100, ((now - start) / (end - start)) * 100);
}

// ============================================================
// SECTION 8: GEOLOCATION
// ============================================================

function detectLocation() {
  if (!navigator.geolocation) {
    updateLocationFallback();
    return;
  }
  document.getElementById('location-name').textContent = STATE.lang === 'hi' ? 'पता लगाया जा रहा है...' : 'Detecting...';
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      STATE.lat = pos.coords.latitude;
      STATE.lng = pos.coords.longitude;
      reverseGeocode(STATE.lat, STATE.lng);
    },
    () => {
      updateLocationFallback();
    },
    { timeout: 8000 }
  );
}

function reverseGeocode(lat, lng) {
  // Use timezone API for city name (no key needed)
  fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`)
    .then(r => r.json())
    .then(data => {
      const city = data.address?.city || data.address?.town || data.address?.village || data.address?.county || 'Unknown';
      const country = data.address?.country_code?.toUpperCase() || '';
      STATE.locationName = `${city}, ${country}`;
      document.getElementById('location-name').textContent = STATE.locationName;
    })
    .catch(() => {
      STATE.locationName = `${lat.toFixed(2)}°, ${lng.toFixed(2)}°`;
      document.getElementById('location-name').textContent = STATE.locationName;
    });
}

function updateLocationFallback() {
  STATE.lat = 28.6139; STATE.lng = 77.2090;
  STATE.locationName = 'New Delhi, IN';
  document.getElementById('location-name').textContent = STATE.locationName;
}

function setLocationFromCity(cityName) {
  fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(cityName)}&format=json&limit=1`)
    .then(r => r.json())
    .then(data => {
      if (data && data.length > 0) {
        STATE.lat = parseFloat(data[0].lat);
        STATE.lng = parseFloat(data[0].lon);
        STATE.locationName = cityName;
        document.getElementById('location-name').textContent = STATE.locationName;
      }
    })
    .catch(() => {});
}

// ============================================================
// SECTION 9: AUDIO ENGINE (Web Audio API — no external files)
// ============================================================

function initAudio() {
  try {
    STATE.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  } catch (e) {
    STATE.soundEnabled = false;
  }
}

function playTempleBell(loud = false) {
  if (!STATE.soundEnabled || !STATE.audioCtx) return;
  try {
    if (STATE.audioCtx.state === 'suspended') STATE.audioCtx.resume();
    const ctx = STATE.audioCtx;
    const now = ctx.currentTime;

    // Layer harmonics to simulate a temple bell
    const partials = [
      { freq: 432,  amp: loud ? 0.45 : 0.3,  decay: 3.5 },
      { freq: 864,  amp: loud ? 0.28 : 0.18, decay: 2.8 },
      { freq: 1296, amp: loud ? 0.15 : 0.1,  decay: 2.2 },
      { freq: 1728, amp: loud ? 0.08 : 0.05, decay: 1.8 },
      { freq: 2592, amp: 0.03,                decay: 1.2 },
    ];

    // Add a slight reverb using convolver-less method (short echo)
    partials.forEach(({ freq, amp, decay }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const pan = ctx.createStereoPanner();

      osc.type = 'sine';
      osc.frequency.value = freq;

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(amp, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);

      pan.pan.value = (Math.random() - 0.5) * 0.1;

      osc.connect(gain).connect(pan).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + decay + 0.1);
    });
  } catch (e) { /* silent */ }
}

function playSoftChime() {
  if (!STATE.soundEnabled || !STATE.audioCtx) return;
  try {
    const ctx = STATE.audioCtx;
    if (ctx.state === 'suspended') ctx.resume();
    const now = ctx.currentTime;
    [528, 660, 792].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, now + i * 0.15);
      gain.gain.linearRampToValueAtTime(0.12, now + i * 0.15 + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.15 + 1.2);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + i * 0.15);
      osc.stop(now + i * 0.15 + 1.3);
    });
  } catch (e) { /* silent */ }
}

// ============================================================
// SECTION 10: CANVAS CLOCK DRAWING
// ============================================================

function initStars() {
  const canvas = document.getElementById('star-canvas');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  STATE.stars = [];
  const count = Math.floor((canvas.width * canvas.height) / 6000);
  for (let i = 0; i < count; i++) {
    STATE.stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.2,
      alpha: Math.random(),
      speed: Math.random() * 0.008 + 0.002,
      twinkle: Math.random() * Math.PI * 2,
      color: Math.random() > 0.9 ? '#FFD700' : (Math.random() > 0.7 ? '#C8B8FF' : '#FFFFFF')
    });
  }
}

function drawStars() {
  if (STATE.theme === 'light') return;
  const canvas = document.getElementById('star-canvas');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const time = Date.now() / 1000;
  STATE.stars.forEach(star => {
    const twinkle = 0.5 + 0.5 * Math.sin(star.twinkle + time * star.speed * 10);
    ctx.globalAlpha = star.alpha * twinkle;
    ctx.fillStyle = star.color;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r * twinkle, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
}

/** Draw the main Vedic Clock */
function drawVedicClock(canvas, panchang, vedicTime, sunrise, sunset) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const cx = W / 2, cy = H / 2;
  const R = Math.min(W, H) / 2 - 10; // usable radius

  ctx.clearRect(0, 0, W, H);

  const now = new Date();
  const hr = now.getHours() + now.getMinutes()/60 + now.getSeconds()/3600;

  // ── Background disc ──
  const bgGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
  bgGrad.addColorStop(0, 'rgba(30, 8, 60, 0.96)');
  bgGrad.addColorStop(0.6, 'rgba(15, 4, 35, 0.98)');
  bgGrad.addColorStop(1, 'rgba(8, 2, 18, 1)');
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fillStyle = bgGrad;
  ctx.fill();

  // ── Outer decorative ring ──
  ctx.beginPath();
  ctx.arc(cx, cy, R - 2, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.5)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, R - 6, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.15)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // ── Nakshatra ring (27 colored arcs) ──
  const nR = R - 30;
  const nWidth = 12;
  for (let i = 0; i < 27; i++) {
    const startAngle = (i / 27) * Math.PI * 2 - Math.PI / 2;
    const endAngle   = ((i + 1) / 27) * Math.PI * 2 - Math.PI / 2;
    const isCurrentNaksh = panchang && i === panchang.nakshatraIdx;
    ctx.beginPath();
    ctx.arc(cx, cy, nR, startAngle, endAngle);
    ctx.arc(cx, cy, nR - nWidth, endAngle, startAngle, true);
    ctx.closePath();
    const color = NAKSHATRA_COLORS[i];
    ctx.fillStyle = isCurrentNaksh
      ? hexToRgba(color, 0.7)
      : hexToRgba(color, 0.15);
    ctx.fill();
    if (isCurrentNaksh) {
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  // ── 60 Ghati tick marks ──
  for (let i = 0; i < 60; i++) {
    const angle = (i / 60) * Math.PI * 2 - Math.PI / 2;
    const isMajor = i % 5 === 0;
    const tickOuter = nR - nWidth - 4;
    const tickLen = isMajor ? 14 : 7;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * tickOuter, cy + Math.sin(angle) * tickOuter);
    ctx.lineTo(cx + Math.cos(angle) * (tickOuter - tickLen), cy + Math.sin(angle) * (tickOuter - tickLen));
    ctx.strokeStyle = isMajor ? 'rgba(212,175,55,0.9)' : 'rgba(212,175,55,0.35)';
    ctx.lineWidth = isMajor ? 2 : 1;
    ctx.stroke();

    // Ghati numbers at major ticks
    if (isMajor && i > 0) {
      const labelR = tickOuter - tickLen - 12;
      ctx.font = `bold ${W < 400 ? 7 : 9}px Cinzel, serif`;
      ctx.fillStyle = 'rgba(212,175,55,0.7)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(i, cx + Math.cos(angle) * labelR, cy + Math.sin(angle) * labelR);
    }
  }

  // ── Hour markers (24-hour ring) ──
  const hrR = nR - nWidth - 30;
  for (let i = 0; i < 24; i++) {
    const angle = (i / 24) * Math.PI * 2 - Math.PI / 2;
    const isDay = sunrise && sunset && (i >= Math.floor(sunrise) && i < Math.ceil(sunset));
    const dot = 3.5;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(angle) * hrR, cy + Math.sin(angle) * hrR, dot, 0, Math.PI * 2);
    ctx.fillStyle = isDay ? 'rgba(255,170,90,0.8)' : 'rgba(150,140,200,0.5)';
    ctx.fill();
    // Hour labels
    ctx.font = `${W < 400 ? 7 : 9}px Cinzel, serif`;
    ctx.fillStyle = isDay ? 'rgba(255,200,100,0.7)' : 'rgba(180,170,220,0.5)';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const labelHrR = hrR - 14;
    const h12 = i === 0 ? 12 : (i > 12 ? i - 12 : i);
    ctx.fillText(h12, cx + Math.cos(angle) * labelHrR, cy + Math.sin(angle) * labelHrR);
  }

  // ── Muhurat arcs (glow on active) ──
  if (STATE.muhuratData) {
    const arcR = hrR + 12;
    drawMuhuratArc(ctx, cx, cy, arcR, STATE.muhuratData.abhijit, '#F0D060', sunrise, sunset, hr);
    drawMuhuratArc(ctx, cx, cy, arcR, STATE.muhuratData.rahu, '#C0392B', sunrise, sunset, hr);
  }

  // ── Clock hands ──
  const handBase = hrR - 28;

  if (STATE.clockMode === 'vedic' && vedicTime) {
    // Ghati hand (position: ghatiDecimal / 60 rotation)
    const ghatiAngle = (vedicTime.ghatiDecimal / 60) * Math.PI * 2 - Math.PI / 2;
    drawHand(ctx, cx, cy, ghatiAngle, handBase * 0.82, 4, 'rgba(212,175,55,1)', 18, true);

    // Pal hand
    const palTotalFrac = vedicTime.ghati + (vedicTime.pal / 60);
    const palAngle = ((palTotalFrac % 1) * Math.PI * 2 || ((vedicTime.pal / 60) * Math.PI * 2)) - Math.PI / 2;
    const palAngleCalc = ((vedicTime.pal / 60) * Math.PI * 2) - Math.PI / 2;
    drawHand(ctx, cx, cy, palAngleCalc, handBase * 0.95, 2.5, 'rgba(240,200,100,0.9)', 12, false);

    // Vipala hand (fast)
    const vipalaAngle = ((vedicTime.vipala / 60) * Math.PI * 2) - Math.PI / 2;
    drawHand(ctx, cx, cy, vipalaAngle, handBase, 1.5, 'rgba(255,140,60,0.85)', 8, false);

  } else {
    // Modern analog hands
    const totalSec = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    const hourAngle   = ((totalSec / 43200) * Math.PI * 2) - Math.PI / 2;
    const minAngle    = ((now.getMinutes() * 60 + now.getSeconds()) / 3600 * Math.PI * 2) - Math.PI / 2;
    const secAngle    = ((now.getSeconds() + now.getMilliseconds()/1000) / 60 * Math.PI * 2) - Math.PI / 2;
    drawHand(ctx, cx, cy, hourAngle, handBase * 0.7, 4.5, 'rgba(212,175,55,1)', 18, true);
    drawHand(ctx, cx, cy, minAngle,  handBase * 0.9, 3,   'rgba(240,200,100,0.9)', 14, false);
    drawHand(ctx, cx, cy, secAngle,  handBase * 0.98, 1.5, 'rgba(255,90,50,0.9)', 10, false);
  }

  // ── Center decorative mandala ──
  drawCenterMandala(ctx, cx, cy, handBase * 0.28);

  // ── Om text center ──
  ctx.font = `bold ${W < 400 ? 18 : 24}px Noto Sans Devanagari, serif`;
  ctx.fillStyle = 'rgba(212,175,55,0.9)';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(212,175,55,0.6)';
  ctx.shadowBlur = 15;
  ctx.fillText('ॐ', cx, cy);
  ctx.shadowBlur = 0;
}

function drawHand(ctx, cx, cy, angle, length, width, color, counterLen, glowing) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle + Math.PI / 2);
  if (glowing) {
    ctx.shadowColor = color;
    ctx.shadowBlur = 12;
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, counterLen);
  ctx.lineTo(0, -length);
  ctx.stroke();
  // Tip dot
  ctx.beginPath();
  ctx.arc(0, -length, width * 1.2, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.restore();
}

function drawMuhuratArc(ctx, cx, cy, r, period, color, sunrise, sunset, now) {
  if (!sunrise || !sunset) return;
  const dayDur = sunset - sunrise;
  if (dayDur <= 0) return;
  const startFrac = (period.start - sunrise) / dayDur;
  const endFrac   = (period.end - sunrise) / dayDur;
  const startAngle = startFrac * Math.PI * 2 - Math.PI / 2;
  const endAngle   = endFrac   * Math.PI * 2 - Math.PI / 2;
  const isActive   = isCurrentlyActive(period.start, period.end, now);
  ctx.beginPath();
  ctx.arc(cx, cy, r, startAngle, endAngle);
  ctx.strokeStyle = isActive ? color : hexToRgba(color, 0.3);
  ctx.lineWidth = isActive ? 4 : 2;
  if (isActive) { ctx.shadowColor = color; ctx.shadowBlur = 10; }
  ctx.stroke();
  ctx.shadowBlur = 0;
}

function drawCenterMandala(ctx, cx, cy, r) {
  const t = Date.now() / 1000;
  ctx.save();
  ctx.translate(cx, cy);

  // Outer petals
  for (let i = 0; i < 8; i++) {
    ctx.save();
    ctx.rotate((i / 8) * Math.PI * 2 + t * 0.15);
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.65, r * 0.18, r * 0.42, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(212,175,55,0.12)';
    ctx.fill();
    ctx.restore();
  }

  // Inner petals
  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((i / 6) * Math.PI * 2 - t * 0.1);
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.5, r * 0.12, r * 0.28, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(232,115,42,0.15)';
    ctx.fill();
    ctx.restore();
  }

  // Center circles
  const grd = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
  grd.addColorStop(0, 'rgba(212,175,55,0.25)');
  grd.addColorStop(0.5, 'rgba(180,120,30,0.1)');
  grd.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = grd;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(212,175,55,0.5)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.6, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(212,175,55,0.25)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.restore();
}

/** Draw moon phase on small canvas */
function drawMoonPhase(elongation) {
  const canvas = document.getElementById('moon-canvas');
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const cx = W/2, cy = H/2, r = W/2 - 5;
  ctx.clearRect(0, 0, W, H);

  // Dark disc
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = '#1A1430';
  ctx.fill();
  ctx.strokeStyle = 'rgba(200,200,255,0.3)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Phase illumination (simplified)
  const phase = elongation / 360; // 0-1
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();

  // Lit portion
  const litAngle = phase * Math.PI * 2;
  ctx.beginPath();
  if (phase <= 0.5) {
    // Waxing: right side lit
    ctx.arc(cx, cy, r, -Math.PI/2, Math.PI/2);
    const ellipseRx = r * Math.abs(Math.cos(litAngle));
    ctx.ellipse(cx, cy, ellipseRx, r, 0, Math.PI/2, -Math.PI/2, phase < 0.25);
  } else {
    // Waning: left side lit
    ctx.arc(cx, cy, r, Math.PI/2, -Math.PI/2);
    const ellipseRx = r * Math.abs(Math.cos(litAngle));
    ctx.ellipse(cx, cy, ellipseRx, r, 0, -Math.PI/2, Math.PI/2, phase < 0.75);
  }
  ctx.closePath();
  const moonGrd = ctx.createRadialGradient(cx - r*0.2, cy - r*0.2, 0, cx, cy, r);
  moonGrd.addColorStop(0, 'rgba(255,255,240,0.95)');
  moonGrd.addColorStop(0.5, 'rgba(210,210,200,0.85)');
  moonGrd.addColorStop(1, 'rgba(180,180,170,0.7)');
  ctx.fillStyle = moonGrd;
  ctx.fill();
  ctx.restore();

  // Glow
  ctx.beginPath();
  ctx.arc(cx, cy, r + 3, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(200,200,255,0.08)';
  ctx.lineWidth = 6;
  ctx.stroke();
}

// ============================================================
// SECTION 11: UI UPDATE FUNCTIONS
// ============================================================

function pad2(n) { return String(Math.floor(n)).padStart(2, '0'); }

function formatHourMin(hr) {
  if (hr === null || isNaN(hr)) return '--:--';
  const h = Math.floor(hr) % 24;
  const m = Math.floor((hr - Math.floor(hr)) * 60);
  const ampm = h < 12 ? 'AM' : 'PM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${pad2(h12)}:${pad2(m)} ${ampm}`;
}

function getText(el, lang) {
  if (!el) return;
  const key = `data-${lang}`;
  const text = el.getAttribute(key) || el.getAttribute('data-en') || el.textContent;
  el.textContent = text;
}

function updateAllText() {
  document.querySelectorAll('[data-en]').forEach(el => {
    const text = el.getAttribute(`data-${STATE.lang}`) || el.getAttribute('data-en');
    if (text && el.children.length === 0) el.textContent = text;
  });
}

function updateGregorianDate(date) {
  const days = WEEKDAY_NAMES[STATE.lang][date.getDay()];
  const opts = { day: 'numeric', month: 'long', year: 'numeric' };
  const locale = STATE.lang === 'hi' ? 'hi-IN' : 'en-IN';
  const dateStr = date.toLocaleDateString(locale, opts);
  document.getElementById('gregorian-date').textContent = `${days}, ${dateStr}`;
}

function updateISTClock(date) {
  let h = date.getHours(), m = date.getMinutes(), s = date.getSeconds();
  const ampm = h < 12 ? 'AM' : 'PM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  document.getElementById('ist-time').textContent = `${pad2(h12)}:${pad2(m)}:${pad2(s)}`;
  document.getElementById('ist-ampm').textContent = ampm;
}

function updateVedicTime(vt, sunrise, sunset, date) {
  document.getElementById('ghati-val').textContent  = pad2(vt.ghati);
  document.getElementById('pal-val').textContent    = pad2(vt.pal);
  document.getElementById('vipala-val').textContent = pad2(vt.vipala);

  if (sunrise && sunset) {
    const dn = calcDayNightGhati(date, sunrise, sunset);
    const label = dn.isDay ? (STATE.lang === 'hi' ? 'दिन घटी' : 'Day Ghati') : (STATE.lang === 'hi' ? 'रात घटी' : 'Night Ghati');
    document.getElementById('day-night-label').textContent = label;
    const pct = (dn.currentGhati / dn.totalGhati * 100).toFixed(1);
    document.getElementById('dn-progress').style.width = `${Math.min(100, pct)}%`;
    document.getElementById('dn-ghati-val').textContent = `${pad2(dn.currentGhati)} / ${pad2(dn.totalGhati)}`;
  }
}

function updateSunriseSunset(sunrise, sunset) {
  document.getElementById('sunrise-time').textContent = formatHourMin(sunrise);
  document.getElementById('sunset-time').textContent  = formatHourMin(sunset);

  // Sun ball position along arc
  const now = new Date();
  const h = now.getHours() + now.getMinutes()/60;
  if (sunrise && sunset) {
    const pct = Math.max(0, Math.min(100, (h - sunrise) / (sunset - sunrise) * 100));
    document.getElementById('sun-ball').style.left = `calc(${pct}% - 5px)`;
  }
}

function updatePanchang(p) {
  if (!p) return;
  const L = STATE.lang;

  // Tithi
  const ti = document.getElementById('pi-tithi');
  ti.querySelector('.pitem-val').textContent = L === 'hi' ? p.tithiNameHI : p.tithiNameEN;
  const tithiNum = p.tithiNum > 14 ? p.tithiNum - 14 : p.tithiNum + 1;
  ti.querySelector('.pitem-sub').textContent = `${L === 'hi' ? 'संख्या' : '#'}${tithiNum}`;

  // Nakshatra
  const na = document.getElementById('pi-nakshatra');
  na.querySelector('.pitem-val').textContent = NAKSHATRA_NAMES[L][p.nakshatraIdx];
  na.querySelector('.pitem-sub').textContent = `${L === 'hi' ? 'पाद' : 'Pada'} ${p.nakshatrapada}`;

  // Yoga
  document.getElementById('pi-yoga').querySelector('.pitem-val').textContent = YOGA_NAMES[L][p.yogaIdx];
  document.getElementById('pi-yoga').querySelector('.pitem-sub').textContent = '';

  // Karana
  document.getElementById('pi-karana').querySelector('.pitem-val').textContent = KARANA_NAMES[L][p.karanaIdx] || '—';
  document.getElementById('pi-karana').querySelector('.pitem-sub').textContent = '';

  // Paksha
  document.getElementById('pi-paksha').querySelector('.pitem-val').textContent = PAKSHA_NAMES[L][p.paksha];
  document.getElementById('pi-paksha').querySelector('.pitem-sub').textContent = '';

  // Maas
  document.getElementById('pi-maas').querySelector('.pitem-val').textContent = MAAS_NAMES[L][p.maasIdx];
  document.getElementById('pi-maas').querySelector('.pitem-sub').textContent = '';

  // Samvat bar
  const vsLabel = L === 'hi' ? 'विक्रम संवत' : 'Vikram Samvat';
  document.getElementById('samvat-text').textContent = `${vsLabel} ${p.vs}`;

  // Moon
  document.getElementById('moon-phase-name').textContent = MOON_PHASE_NAMES[L][p.moonPhaseIdx];
  document.getElementById('moon-illumination').textContent = `${p.illumination}% ${L === 'hi' ? 'प्रकाशित' : 'illuminated'}`;

  // Rashi
  document.getElementById('sun-rashi').textContent  = RASHI_NAMES[L][p.sunRashiIdx];
  document.getElementById('moon-rashi').textContent = RASHI_NAMES[L][p.moonRashiIdx];

  // Moon phase canvas
  drawMoonPhase(p.elongation);
}

function updateMuhurat(mu) {
  if (!mu) return;
  const L = STATE.lang;
  const now = new Date();
  const h = now.getHours() + now.getMinutes()/60 + now.getSeconds()/3600;

  const cards = [
    { id: 'mc-abhijit', timeId: 'ab-time',    barId: 'ab-bar',     badgeId: 'ab-badge',    period: mu.abhijit, auspicious: true  },
    { id: 'mc-rahu',    timeId: 'rahu-time',   barId: 'rahu-bar',   badgeId: 'rahu-badge',  period: mu.rahu,    auspicious: false },
    { id: 'mc-gulika',  timeId: 'gulika-time', barId: 'gulika-bar', badgeId: 'gulika-badge', period: mu.gulika, auspicious: false },
    { id: 'mc-yama',    timeId: 'yama-time',   barId: 'yama-bar',   badgeId: 'yama-badge',  period: mu.yama,   auspicious: false },
  ];

  cards.forEach(({ id, timeId, barId, badgeId, period }) => {
    const card  = document.getElementById(id);
    const badge = document.getElementById(badgeId);
    const bar   = document.getElementById(barId);
    const active = isCurrentlyActive(period.start, period.end, h);

    document.getElementById(timeId).textContent = `${formatHourMin(period.start)} — ${formatHourMin(period.end)}`;
    bar.style.width = `${getMuhuratProgress(period.start, period.end, h)}%`;

    if (active) {
      card.classList.add('is-active');
      badge.style.display = 'inline-block';
      badge.textContent = L === 'hi' ? 'सक्रिय' : 'Active';
    } else {
      card.classList.remove('is-active');
      badge.style.display = 'none';
    }
  });
}

// ============================================================
// SECTION 12: MAIN ANIMATION & UPDATE LOOP
// ============================================================

let lastFullCalcTime = 0;

function mainLoop() {
  const now = new Date();
  const nowMs = now.getTime();

  // Update IST every render
  updateISTClock(now);

  // Vedic time
  const vt = calcVedicTime(now);
  STATE.vedicTime = vt;
  updateVedicTime(vt, STATE.sunrise, STATE.sunset, now);

  // Ghati bell
  if (vt.ghati !== STATE.lastGhati) {
    if (STATE.lastGhati >= 0) playTempleBell(false);
    STATE.lastGhati = vt.ghati;
  }

  // Heavy calculations every 30 seconds
  if (nowMs - lastFullCalcTime > 30000) {
    lastFullCalcTime = nowMs;

    const ss = calcSunriseSunset(now, STATE.lat, STATE.lng);
    STATE.sunrise  = ss.sunrise;
    STATE.sunset   = ss.sunset;
    STATE.solarNoon = ss.solarNoon;

    const p = calcPanchang(now, STATE.lat, STATE.lng);
    STATE.panchangData = p;
    updatePanchang(p);

    const mu = calcMuhurat(now, ss.sunrise, ss.sunset, ss.solarNoon);
    STATE.muhuratData = mu;
    updateMuhurat(mu);

    updateSunriseSunset(ss.sunrise, ss.sunset);
    updateGregorianDate(now);
  } else {
    // Still update muhurat progress bars and sun ball every tick
    if (STATE.muhuratData) updateMuhurat(STATE.muhuratData);
    updateSunriseSunset(STATE.sunrise, STATE.sunset);
  }

  // Draw canvas clock
  const clockCanvas = document.getElementById('vedic-clock');
  drawVedicClock(clockCanvas, STATE.panchangData, vt, STATE.sunrise, STATE.sunset);

  // Draw stars
  drawStars();

  STATE.animFrame = requestAnimationFrame(mainLoop);
}

// ============================================================
// SECTION 13: UTILITY
// ============================================================

function hexToRgba(hex, alpha) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `rgba(${parseInt(result[1],16)}, ${parseInt(result[2],16)}, ${parseInt(result[3],16)}, ${alpha})`
    : `rgba(128,128,128,${alpha})`;
}

// ============================================================
// SECTION 14: EVENT LISTENERS & INITIALIZATION
// ============================================================

function initControls() {
  // Language toggle
  document.getElementById('lang-toggle').addEventListener('click', () => {
    STATE.lang = STATE.lang === 'en' ? 'hi' : 'en';
    updateAllText();
    if (STATE.panchangData) updatePanchang(STATE.panchangData);
    if (STATE.muhuratData)  updateMuhurat(STATE.muhuratData);
    updateGregorianDate(new Date());
    // Update loader text direction
    document.documentElement.lang = STATE.lang === 'hi' ? 'hi' : 'en';
  });

  // Theme toggle
  document.getElementById('theme-toggle').addEventListener('click', () => {
    STATE.theme = STATE.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', STATE.theme);
    document.getElementById('theme-toggle').querySelector('.theme-icon').textContent =
      STATE.theme === 'dark' ? '🌙' : '☀️';
    if (STATE.theme === 'light') {
      document.getElementById('star-canvas').getContext('2d').clearRect(
        0, 0, window.innerWidth, window.innerHeight);
    }
  });

  // Sound toggle
  document.getElementById('sound-toggle').addEventListener('click', () => {
    if (!STATE.audioCtx) initAudio();
    STATE.soundEnabled = !STATE.soundEnabled;
    document.getElementById('sound-toggle').querySelector('.sound-icon').textContent =
      STATE.soundEnabled ? '🔔' : '🔕';
    document.getElementById('sound-toggle').classList.toggle('active', STATE.soundEnabled);
    if (STATE.soundEnabled) playSoftChime();
  });

  // Clock mode toggle
  document.getElementById('mode-toggle').addEventListener('click', () => {
    STATE.clockMode = STATE.clockMode === 'vedic' ? 'modern' : 'vedic';
    const btn = document.getElementById('mode-toggle');
    const en = STATE.clockMode === 'vedic' ? 'Vedic' : 'Modern';
    const hi = STATE.clockMode === 'vedic' ? 'वैदिक' : 'आधुनिक';
    btn.querySelector('[data-en]').setAttribute('data-en', en);
    btn.querySelector('[data-hi]') && btn.querySelector('[data-hi]').setAttribute('data-hi', hi);
    btn.textContent = STATE.lang === 'hi' ? hi : en;
    document.getElementById('clock-mode-label').textContent = STATE.lang === 'hi' ? hi : en;
    playSoftChime();
  });

  // Location button
  document.getElementById('loc-btn').addEventListener('click', () => {
    document.getElementById('loc-modal').classList.remove('hidden');
  });
  document.getElementById('close-modal-btn').addEventListener('click', () => {
    document.getElementById('loc-modal').classList.add('hidden');
  });
  document.getElementById('detect-loc-btn').addEventListener('click', () => {
    document.getElementById('loc-modal').classList.add('hidden');
    detectLocation();
  });
  document.getElementById('set-loc-btn').addEventListener('click', () => {
    const city = document.getElementById('city-input').value.trim();
    if (city) {
      setLocationFromCity(city);
      document.getElementById('loc-modal').classList.add('hidden');
    }
  });
  document.getElementById('city-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') document.getElementById('set-loc-btn').click();
  });

  // Close modal on backdrop click
  document.getElementById('loc-modal').addEventListener('click', e => {
    if (e.target === document.getElementById('loc-modal'))
      document.getElementById('loc-modal').classList.add('hidden');
  });

  // Resize handler
  window.addEventListener('resize', () => {
    const canvas = document.getElementById('star-canvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initStars();
  });
}

// ============================================================
// SECTION 15: BOOTSTRAP
// ============================================================

window.addEventListener('DOMContentLoaded', () => {
  // Force initial calculation before loading screen hides
  const now = new Date();
  const ss = calcSunriseSunset(now, STATE.lat, STATE.lng);
  STATE.sunrise = ss.sunrise;
  STATE.sunset  = ss.sunset;
  STATE.solarNoon = ss.solarNoon;
  STATE.panchangData = calcPanchang(now, STATE.lat, STATE.lng);
  STATE.muhuratData = calcMuhurat(now, ss.sunrise, ss.sunset, ss.solarNoon);
  lastFullCalcTime = now.getTime();

  // Update loader text
  const loaderMessages = [
    ['Computing Panchang...', 'पंचांग की गणना...'],
    ['Aligning Nakshatras...', 'नक्षत्र संरेखण...'],
    ['Observing the Cosmos...', 'ब्रह्मांड का अवलोकन...'],
  ];
  let loaderIdx = 0;
  const loaderInterval = setInterval(() => {
    const [en, hi] = loaderMessages[loaderIdx++ % loaderMessages.length];
    document.getElementById('loader-text').textContent = STATE.lang === 'hi' ? hi : en;
  }, 600);

  // Init stars
  initStars();

  // Show app after loading
  setTimeout(() => {
    clearInterval(loaderInterval);
    document.getElementById('loading-screen').classList.add('hidden');
    document.getElementById('app').style.display = 'flex';
    document.getElementById('app').style.flexDirection = 'column';

    // Init audio on first interaction
    document.addEventListener('click', () => {
      if (!STATE.audioCtx) initAudio();
    }, { once: true });

    // Init controls
    initControls();

    // Detect location in background
    detectLocation();

    // Apply initial text
    updateAllText();
    updateGregorianDate(now);
    updatePanchang(STATE.panchangData);
    updateMuhurat(STATE.muhuratData);
    updateSunriseSunset(ss.sunrise, ss.sunset);

    // Start main loop
    mainLoop();

    // Animate panels in
    document.querySelectorAll('.panel, .mcard').forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      setTimeout(() => {
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 100 + i * 80);
    });

  }, 2800);
});
