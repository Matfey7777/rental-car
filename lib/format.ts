// 9582 -> "9 582"
export function formatMileage(mileage: number): string {
  return String(mileage).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

// "SUV" -> "Suv", "Sedan, Hatchback" -> "Sedan, hatchback"
export function formatType(type: string): string {
  const lower = type.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}
