import { TipoMidia } from "@/types/media";

export function labelTipo(tipo: TipoMidia): string {
  const labels: Record<TipoMidia, string> = {
    filme: "Filme",
    serie: "Serie",
    manga: "Manga",
    hq: "HQ",
    livro: "Livro",
    episodio: "Episodio"
  };

  return labels[tipo];
}

export function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}
