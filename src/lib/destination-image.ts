export const destinationFallbackImages = [
  "/images/destinations/image1.png",
  "/images/destinations/image2.png",
  "/images/destinations/image3.png",
  "/images/destinations/image4.png",
  "/images/destinations/image5.png",
  "/images/destinations/image6.png",
];

export function hashString(value: string) {
  return value.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
}

// Some records point at bare hostnames instead of real image files, which would
// only produce failed optimizer requests. Use local artwork for those.
export function resolveDestinationImage(src: string | undefined, seed: string) {
  const fallback =
    destinationFallbackImages[hashString(seed) % destinationFallbackImages.length];

  if (!src) return fallback;
  if (src.startsWith("/")) return src;

  try {
    const url = new URL(src);
    if (url.pathname === "/" || url.pathname === "") return fallback;
    return src;
  } catch {
    return fallback;
  }
}
