export const formatMileage = (value: number) => new Intl.NumberFormat("en-US").format(value);
export const formatCarType = (value: string) => value.trim().replace(/\b\w/g, (letter) => letter.toUpperCase());
export const formatLocation = (city: string, country: string) => [city.trim(), country.trim()].filter(Boolean).join(", ");
export function formatRentalPrice(value: string) {
  const amount = Number(value.replace(/[^\d.]/g, ""));
  return Number.isFinite(amount) ? `$${amount.toLocaleString("en-US")}` : value;
}
