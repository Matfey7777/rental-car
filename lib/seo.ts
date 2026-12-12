// Shared Open Graph settings.
// A page's `openGraph` replaces the parent's one completely, so every page spreads these values.
export const OPEN_GRAPH_BASE = {
  type: 'website',
  siteName: 'RentalCar',
  locale: 'en_US',
} as const;

// the site preview image (src/app/hero.png) for pages without their own image
export const DEFAULT_OG_IMAGE = {
  url: '/opengraph-image.jpg',
  width: 1200,
  height: 630,
  alt: 'RentalCar — a white sports car on the road with the slogan "Find your perfect rental car"',
};
