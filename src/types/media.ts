export type TipoMidia = "filme" | "serie" | "manga" | "hq" | "livro" | "episodio";

export type StatusProgresso = "nao-iniciado" | "em-andamento" | "concluido";

export type BaseMidia = {
  id: string;
  titulo: string;
  generos: string[];
  sinopse: string;
  capa: string;
};

export type Filme = BaseMidia & {
  tipo?: "filme";
  ano: number;
  arquivo: string;
  duracao: string;
  classificacao: string;
};

export type Episodio = {
  id: string;
  numero: number;
  titulo: string;
  sinopse: string;
  arquivo: string;
  duracao: string;
  serieId?: string;
  temporadaNumero?: number;
};

export type Temporada = {
  numero: number;
  episodios: Episodio[];
};

export type Serie = BaseMidia & {
  tipo?: "serie";
  ano: number;
  temporadas: Temporada[];
};

export type Capitulo = {
  id: string;
  numero: number;
  titulo: string;
  formato: "pdf" | "cbz" | "cbr";
  arquivo: string;
};

export type Manga = BaseMidia & {
  tipo?: "manga";
  autor: string;
  modoLeitura: "vertical" | "pagina" | "direita-para-esquerda";
  capitulos: Capitulo[];
};

export type Edicao = {
  id: string;
  numero: number;
  titulo: string;
  formato: "pdf" | "cbz" | "cbr";
  arquivo: string;
};

export type HQ = BaseMidia & {
  tipo?: "hq";
  autor: string;
  editora: string;
  edicoes: Edicao[];
};

export type Livro = BaseMidia & {
  tipo?: "livro";
  autor: string;
  formato: "pdf" | "epub";
  arquivo: string;
};

export type Catalogo = {
  filmes: Filme[];
  series: Serie[];
  mangas: Manga[];
  hqs: HQ[];
  livros: Livro[];
};

export type ItemCatalogo = Filme | Serie | Manga | HQ | Livro;

export type ItemNormalizado = ItemCatalogo & {
  tipo: Exclude<TipoMidia, "episodio">;
};

export type ItemFavorito = {
  id: string;
  tipo: Exclude<TipoMidia, "episodio">;
  titulo: string;
  capa: string;
};

export type Progresso = {
  id: string;
  tipo: TipoMidia;
  titulo: string;
  capa?: string;
  status: StatusProgresso;
  posicao?: number;
  duracao?: number;
  pagina?: number;
  atualizadoEm: string;
};
