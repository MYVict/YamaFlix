export function toDirectDriveUrl(url: string): string {
  if (!url) {
    return url;
  }

  if (url.includes("drive.google.com/uc?") && url.includes("id=")) {
    return url;
  }

  const fileMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  const openMatch = url.match(/[?&]id=([^&]+)/);
  const id = fileMatch?.[1] ?? openMatch?.[1];

  if (!id) {
    return url;
  }

  return `https://drive.google.com/uc?export=download&id=${id}`;
}

export function toPdfViewerUrl(url: string): string {
  const directUrl = toDirectDriveUrl(url);
  return `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(directUrl)}`;
}
