const SIDE = 512;

/** Recorta a foto num quadrado central e reduz: a do celular tem vários MB.
 *  Rejeita quando o navegador não consegue abrir a imagem. */
export async function squarePhoto(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file);
  const crop = Math.min(bitmap.width, bitmap.height);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIDE;
  const context = canvas.getContext("2d")!;
  // JPEG não tem transparência: sem o fundo, ela sairia preta.
  context.fillStyle = "#fff";
  context.fillRect(0, 0, SIDE, SIDE);
  context.drawImage(
    bitmap,
    (bitmap.width - crop) / 2,
    (bitmap.height - crop) / 2,
    crop,
    crop,
    0,
    0,
    SIDE,
    SIDE
  );
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.85)
  );
  if (!blob) throw new Error("O navegador não gerou a imagem");
  return new File([blob], "foto.jpg", { type: blob.type });
}

/** Transforma uma imagem do próprio app em arquivo para enviar. */
export async function assetFile(url: string, name: string): Promise<File> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Imagem não encontrada: ${url}`);
  const blob = await res.blob();
  return new File([blob], `${name}.webp`, { type: "image/webp" });
}
