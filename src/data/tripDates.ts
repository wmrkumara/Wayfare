// Example search dates that move forward with today, so links never go out of date.
const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const daysFromNow = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d;
};

// Aviasales links hold only day and month, so a date a year or more away would open the wrong year.
// Airlines also rarely sell further ahead than this.
export const firstDate = () => iso(daysFromNow(0));
export const lastDate = () => iso(daysFromNow(360));

const TOO_FAR = 'Airlines usually sell flights up to about 11 months ahead. Please choose an earlier date.';

/** Plain-language problems with the chosen dates. Pass returnDate as null for one-way trips. */
export function checkDates(
  departDate: string,
  returnDate: string | null,
): { depart?: string; return?: string } {
  const errors: { depart?: string; return?: string } = {};

  if (!departDate) errors.depart = 'Please choose a departure date.';
  else if (departDate < firstDate()) errors.depart = 'This date has passed. Please choose today or a later date.';
  else if (departDate > lastDate()) errors.depart = TOO_FAR;

  if (returnDate === null) return errors;
  if (!returnDate) errors.return = 'Please choose a return date, or select One way.';
  else if (returnDate < firstDate()) errors.return = 'This date has passed. Please choose a later date.';
  else if (departDate && returnDate < departDate) errors.return = 'Your return date is before your departure date.';
  else if (returnDate > lastDate()) errors.return = TOO_FAR;

  return errors;
}

export const DEPART_DATE = iso(daysFromNow(45));
export const RETURN_DATE = iso(daysFromNow(52));

const dayMonth = (isoDate: string) => isoDate.slice(8, 10) + isoDate.slice(5, 7);

/** Aviasales return search for one adult. */
export const flightSearchUrl = (origin: string, destination: string) =>
  `https://www.aviasales.com/search/${origin}${dayMonth(DEPART_DATE)}${destination}${dayMonth(RETURN_DATE)}1`;
