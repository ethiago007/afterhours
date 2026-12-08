const assets = import.meta.env.BASE_URL;

export const portraitMedia = "(max-aspect-ratio: 2/3)";
export const fullscreenSizes = "100vw";

function makeSrcSet(name, widths) {
  return widths.map((width) => `${assets}${name}-${width}.webp ${width}w`).join(", ");
}

function fullscreenPhoto(name) {
  return {
    src: `${assets}${name}-1920.webp`,
    srcSet: makeSrcSet(name, [1280, 1920, 2560]),
    portraitSrcSet: makeSrcSet(`${name}-portrait`, [480, 800]),
  };
}

export const splashPhoto = fullscreenPhoto("splashpagebg");
export const heroPhoto = fullscreenPhoto("herosectionimage");
