import catalogo from "@/data/catalogo.json";
import { Catalogo, ItemNormalizado, Serie, TipoMidia } from "@/types/media";

const REMOTE_CATALOG_URL = "";

function isValidItem(item: { id?: string; titulo?: string; capa?: string; generos?: string[] }) {
  return Boolean(item.id && item.titulo && item.capa && Array.isArray(item.generos));
}

function validateCatalog(data: Catalogo): Catalogo {
  const keys: Array<keyof Catalogo> = ["filmes", "series", "mangas", "hqs", "livros"];

  keys.forEach((key) => {
    if (!Array.isArray(data[key])) {
      throw new Error(`Catalogo invalido: ${key} precisa ser uma lista.`);
    }

    data[key].forEach((item) => {
      if (!isValidItem(item)) {
        throw new Error(`Catalogo invalido: item sem campos obrigatorios em ${key}.`);
      }
    });
  });

  return data;
}

export async function loadCatalog(): Promise<Catalogo> {
  if (REMOTE_CATALOG_URL) {
    const response = await fetch(REMOTE_CATALOG_URL);
    if (!response.ok) {
      throw new Error("Nao foi possivel carregar o catalogo remoto.");
    }
    return validateCatalog(await response.json());
  }

  return validateCatalog(catalogo as Catalogo);
}

export function normalizeCatalog(data: Catalogo): ItemNormalizado[] {
  return [
    ...data.filmes.map((item) => ({ ...item, tipo: "filme" as const })),
    ...data.series.map((item) => ({ ...item, tipo: "serie" as const })),
    ...data.mangas.map((item) => ({ ...item, tipo: "manga" as const })),
    ...data.hqs.map((item) => ({ ...item, tipo: "hq" as const })),
    ...data.livros.map((item) => ({ ...item, tipo: "livro" as const }))
  ];
}

export async function getItemById(id: string): Promise<ItemNormalizado | undefined> {
  const catalog = await loadCatalog();
  return normalizeCatalog(catalog).find((item) => item.id === id);
}

export async function getSerieById(id: string): Promise<Serie | undefined> {
  const catalog = await loadCatalog();
  return catalog.series.find((serie) => serie.id === id);
}

export async function getPlayableById(id: string): Promise<{
  id: string;
  titulo: string;
  arquivo: string;
  tipo: TipoMidia;
  capa?: string;
} | undefined> {
  const catalog = await loadCatalog();
  const filme = catalog.filmes.find((item) => item.id === id);
  if (filme) {
    return { id: filme.id, titulo: filme.titulo, arquivo: filme.arquivo, tipo: "filme", capa: filme.capa };
  }

  for (const serie of catalog.series) {
    for (const temporada of serie.temporadas) {
      const episodio = temporada.episodios.find((item) => item.id === id);
      if (episodio) {
        return { id: episodio.id, titulo: `${serie.titulo}: ${episodio.titulo}`, arquivo: episodio.arquivo, tipo: "episodio", capa: serie.capa };
      }
    }
  }

  return undefined;
}

export async function getReadableById(id: string): Promise<{
  id: string;
  titulo: string;
  arquivo: string;
  tipo: TipoMidia;
  capa?: string;
  modoLeitura?: string;
} | undefined> {
  const catalog = await loadCatalog();
  const livro = catalog.livros.find((item) => item.id === id);
  if (livro) {
    return { id: livro.id, titulo: livro.titulo, arquivo: livro.arquivo, tipo: "livro", capa: livro.capa };
  }

  for (const manga of catalog.mangas) {
    const capitulo = manga.capitulos.find((item) => item.id === id || manga.id === id);
    if (capitulo) {
      return { id: capitulo.id, titulo: `${manga.titulo}: ${capitulo.titulo}`, arquivo: capitulo.arquivo, tipo: "manga", capa: manga.capa, modoLeitura: manga.modoLeitura };
    }
  }

  for (const hq of catalog.hqs) {
    const edicao = hq.edicoes.find((item) => item.id === id || hq.id === id);
    if (edicao) {
      return { id: edicao.id, titulo: `${hq.titulo}: ${edicao.titulo}`, arquivo: edicao.arquivo, tipo: "hq", capa: hq.capa };
    }
  }

  return undefined;
}
