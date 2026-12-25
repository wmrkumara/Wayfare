// Example search dates that move forward with today, so links never go out of date.
const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const daysFromNow = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d;
};

export const DEPART_DATE = iso(daysFromNow(45));
export const RETURN_DATE = iso(daysFromNow(52));

const dayMonth = (isoDate: string) => isoDate.slice(8, 10) + isoDate.slice(5, 7);

/** Aviasales return search for one adult. */
export const flightSearchUrl = (origin: string, destination: string) =>
  `https://www.aviasales.com/search/${origin}${dayMonth(DEPART_DATE)}${destination}${dayMonth(RETURN_DATE)}1`;
