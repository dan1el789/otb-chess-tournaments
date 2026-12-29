function getEaster(year) { //vibecoded - thanks to claude
  if (!Number.isInteger(year) || year < 1583) {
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

  // comment from claude: ensure UTC
  return new Date(Date.UTC(year, Math.floor(n / 31) - 1, (n % 31) + 1));
}

function addDays(date, days) {
  const newDate = new Date(date);
  newDate.setUTCDate(newDate.getUTCDate() + days);
  return newDate;
}

function getNextDate(dayOffsetToEaster){
  let thisYearsVersion = addDays((new Date()).getUTCFullYear(), dayOffsetToEaster)
  if(thisYearsVersion > new Date())
    return thisYearsVersion;
  return addDays((new Date()).getUTCFullYear()+1, dayOffsetToEaster)
}


const format = (date) =>
  date.toLocaleDateString("de-DE", {
    timeZone: "UTC",
    weekday: "long",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
