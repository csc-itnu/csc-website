/** Offer a blob as a download. */
export const save = (blob: Blob, name: string) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
};

const load = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.addEventListener("load", () => resolve(image));
    image.addEventListener("error", () => reject(new Error(`No ${src}`)));
    image.src = src;
  });

/**
 * Blow a dither canvas (one pixel per cell) up to at least `width` pixels with
 * hard edges, optionally with the club crest in the middle.
 */
export const enlarge = async (
  source: HTMLCanvasElement,
  width: number,
  crest: boolean,
) => {
  const scale = Math.max(1, Math.ceil(width / source.width));
  const canvas = document.createElement("canvas");
  canvas.width = source.width * scale;
  canvas.height = source.height * scale;
  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("No canvas");
  }
  context.imageSmoothingEnabled = false;
  context.drawImage(source, 0, 0, canvas.width, canvas.height);
  if (crest) {
    const image = await load("/crest.png");
    const size = Math.min(canvas.width, canvas.height) * 0.34;
    context.imageSmoothingEnabled = true;
    context.drawImage(
      image,
      (canvas.width - size) / 2,
      (canvas.height - size) / 2,
      size,
      size,
    );
  }
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("No image"))),
      "image/png",
    );
  });
};
