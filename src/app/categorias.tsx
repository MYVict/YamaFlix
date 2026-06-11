import { router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { CategoryTabs } from "@/components/CategoryTabs";
import { EmptyState } from "@/components/EmptyState";
import { MediaCard } from "@/components/MediaCard";
import { SearchBar } from "@/components/SearchBar";
import { theme } from "@/constants/theme";
import { loadCatalog, normalizeCatalog } from "@/services/catalogService";
import { setLastCategory } from "@/services/storageService";
import { ItemNormalizado } from "@/types/media";
import { labelTipo, normalizeText } from "@/utils/format";

const tabs = [
  { key: "filme", label: "Filmes" },
  { key: "serie", label: "Series" },
  { key: "manga", label: "Mangas" },
  { key: "hq", label: "HQs" },
  { key: "livro", label: "Livros" }
];

export default function CategoriasScreen() {
  const [items, setItems] = useState<ItemNormalizado[]>([]);
  const [active, setActive] = useState("filme");
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("Todos");

  useEffect(() => {
    loadCatalog().then((data) => setItems(normalizeCatalog(data)));
  }, []);

  async function changeCategory(key: string) {
    setActive(key);
    setGenre("Todos");
    await setLastCategory(key);
  }

  const genres = useMemo(() => {
    const values = items.filter((item) => item.tipo === active).flatMap((item) => item.generos);
    return ["Todos", ...Array.from(new Set(values))];
  }, [items, active]);

  const filtered = useMemo(() => {
    const text = normalizeText(query);
    return items.filter((item) => {
      const matchType = item.tipo === active;
      const matchGenre = genre === "Todos" || item.generos.includes(genre);
      const matchText = !text || normalizeText(item.titulo).includes(text);
      return matchType && matchGenre && matchText;
    });
  }, [items, active, genre, query]);

  function openItem(item: ItemNormalizado) {
    router.push(item.tipo === "serie" ? `/serie/${item.id}` : `/detalhes/${item.id}`);
  }

  return (
    <View style={styles.screen}>
      <SearchBar value={query} onChangeText={setQuery} />
      <CategoryTabs tabs={tabs} active={active} onChange={changeCategory} />
      <CategoryTabs tabs={genres.map((item) => ({ key: item, label: item }))} active={genre} onChange={setGenre} />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columns}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<EmptyState title="Nada encontrado" message="Tente outra busca ou outro genero." />}
        renderItem={({ item }) => (
          <MediaCard title={item.titulo} type={labelTipo(item.tipo)} cover={item.capa} compact onPress={() => openItem(item)} />
        )}
        ListHeaderComponent={<Text style={styles.count}>{filtered.length} itens</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: theme.colors.background,
    flex: 1,
    paddingTop: theme.spacing.lg
  },
  list: {
    paddingBottom: 40,
    paddingHorizontal: theme.spacing.lg
  },
  columns: {
    justifyContent: "space-between"
  },
  count: {
    color: theme.colors.muted,
    fontSize: 13,
    marginBottom: theme.spacing.md
  }
});
