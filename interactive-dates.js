function getOstersonntag(jahr) { //vibecoded - thanks to claude
  if (!Number.isInteger(jahr) || jahr < 1583) {
    throw new RangeError("Jahr muss eine ganze Zahl ab 1583 sein");
  }

  const a = jahr % 19;
  const b = Math.floor(jahr / 100);
  const c = jahr % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;

  // comment from claude: UTC, damit Zeitzone und Sommerzeit das Datum nicht verschieben
  return new Date(Date.UTC(jahr, Math.floor(n / 31) - 1, (n % 31) + 1));
}

function addTage(datum, tage) {
  const neu = new Date(datum);
  neu.setUTCDate(neu.getUTCDate() + tage);
  return neu;
}

const getKarfreitag = (jahr) => addTage(getOstersonntag(jahr), -2);
const getPfingstsonntag = (jahr) => addTage(getOstersonntag(jahr), 49);
const getFronleichnam = (jahr) => addTage(getOstersonntag(jahr), 60);
const getHimmelfahrt = (jahr) => addTage(getOstersonntag(jahr), 39);
const getFaschingssonntag = (jahr) => addTage(getOstersonntag(jahr), -49);

const formatiere = (datum) =>
  datum.toLocaleDateString("de-DE", {
    timeZone: "UTC",
    weekday: "long",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
