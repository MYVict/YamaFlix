import { Link, router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { EmptyState } from "@/components/EmptyState";
import { Header } from "@/components/Header";
import { SearchBar } from "@/components/SearchBar";
import { SectionRow } from "@/components/SectionRow";
import { theme } from "@/constants/theme";
import { loadCatalog, normalizeCatalog } from "@/services/catalogService";
import { getFavorites, getProgressList } from "@/services/storageService";
import { Catalogo, ItemFavorito, ItemNormalizado, Progresso } from "@/types/media";
import { labelTipo, normalizeText } from "@/utils/format";

export default function HomeScreen() {
  const [catalog, setCatalog] = useState<Catalogo | null>(null);
  const [favorites, setFavorites] = useState<ItemFavorito[]>([]);
  const [progress, setProgress] = useState<Progresso[]>([]);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function boot() {
      try {
        const data = await loadCatalog();
        setCatalog(data);
        setFavorites(await getFavorites());
        setProgress(await getProgressList());
      } catch {
        setError("Nao foi possivel carregar o catalogo.");
      }
    }

    boot();
  }, []);

  const items = useMemo(() => (catalog ? normalizeCatalog(catalog) : []), [catalog]);
  const filtered = useMemo(() => {
    const text = normalizeText(query);
    return text ? items.filter((item) => normalizeText(item.titulo).includes(text)) : items;
  }, [items, query]);

  function openItem(item: { id: string; tipo: string; rawTipo?: string }) {
    const tipo = item.rawTipo ?? item.tipo;
    if (tipo === "serie") {
      router.push(`/serie/${item.id}`);
      return;
    }
    router.push(`/detalhes/${item.id}`);
  }

  const progressRows = progress.map((item) => ({
    id: item.id,
    titulo: item.titulo,
    capa: item.capa ?? "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=900",
    tipo: labelTipo(item.tipo),
    rawTipo: item.tipo
  }));

  if (error) {
    return <EmptyState title="Catalogo indisponivel" message={error} />;
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Header subtitle="Sua biblioteca privada de videos e leitura" />
      <SearchBar value={query} onChangeText={setQuery} />
      <View style={styles.navRow}>
        <Link href="/categorias" asChild>
          <TouchableOpacity style={styles.navButton}>
            <Text style={styles.navText}>Explorar categorias</Text>
          </TouchableOpacity>
        </Link>
      </View>

      {query ? (
        <SectionRow title="Resultados" data={filtered.map(toRow)} onPressItem={openItem} />
      ) : (
        <>
          <SectionRow title="Continuar assistindo/lendo" data={progressRows} onPressItem={(item) => {
            const rawTipo = "rawTipo" in item ? item.rawTipo : item.tipo;
            router.push(rawTipo === "filme" || rawTipo === "episodio" ? `/player/${item.id}` : `/leitor/${item.id}`);
          }} />
          <SectionRow title="Filmes" data={(catalog?.filmes ?? []).map((item) => toRow({ ...item, tipo: "filme" }))} onPressItem={openItem} />
          <SectionRow title="Series" data={(catalog?.series ?? []).map((item) => toRow({ ...item, tipo: "serie" }))} onPressItem={openItem} />
          <SectionRow title="Mangas" data={(catalog?.mangas ?? []).map((item) => toRow({ ...item, tipo: "manga" }))} onPressItem={openItem} />
          <SectionRow title="HQs" data={(catalog?.hqs ?? []).map((item) => toRow({ ...item, tipo: "hq" }))} onPressItem={openItem} />
          <SectionRow title="Livros" data={(catalog?.livros ?? []).map((item) => toRow({ ...item, tipo: "livro" }))} onPressItem={openItem} />
          <SectionRow title="Favoritos" data={favorites.map((item) => ({ ...item, tipo: labelTipo(item.tipo), rawTipo: item.tipo }))} onPressItem={openItem} />
        </>
      )}
    </ScrollView>
  );
}

function toRow(item: ItemNormalizado | (ItemNormalizado & { tipo: string })) {
  return {
    id: item.id,
    titulo: item.titulo,
    capa: item.capa,
    tipo: labelTipo(item.tipo as ItemNormalizado["tipo"]),
    rawTipo: item.tipo
  };
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: theme.colors.background,
    flex: 1
  },
  content: {
    paddingBottom: 40
  },
  navRow: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.lg
  },
  navButton: {
    alignItems: "center",
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.md,
    paddingVertical: theme.spacing.md
  },
  navText: {
    color: theme.colors.text,
    fontSize: 14,
    fontWeight: "800"
  }
});
