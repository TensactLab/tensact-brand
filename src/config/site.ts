export const site = {
  name: "Tensact Lab",
  title: "Tensact Lab Brand Guidelines",
  description: "Logo, colour, typography, voice and downloadable assets for Tensact Lab.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** Set when an official address is approved. */
  contactEmail: null as string | null,
  /** Set to "/images/brand/patterns/pattern-waves.svg" once the official file is added. */
  wavePattern: null as string | null,
  bundle: "/downloads/brand-packages/tensact-lab-brand-assets.zip",
  logoPack: "/downloads/brand-packages/tensact-lab-logo-pack.zip",
  logo: "/images/brand/logos/tensact-logo-horizontal.svg",
};
