import { assets, categories } from "@/content/assets";

export const availableAssets = assets.filter((a) => a.available);
export const assetsByCategory = categories.map((category) => ({
  category,
  items: availableAssets.filter((a) => a.category === category),
}));
export const fileCount = availableAssets.reduce((n, a) => n + a.files.length, 0);
