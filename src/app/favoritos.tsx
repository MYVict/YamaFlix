import { router } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { EmptyState } from "@/components/EmptyState";
import { MediaCard } from "@/components/MediaCard";
import { theme } from "@/constants/theme";
import { getFavorites, toggleFavorite } from "@/services/storageService";
import { ItemFavorito } from "@/types/media";
import { labelTipo } from "@/utils/format";

export default function FavoritesScreen() {
  const [favorites, setFavorites] = useState<ItemFavorito[]>([]);

  useEffect(() => {
    getFavorites().then(setFavorites);
  }, []);

  async function open(item: ItemFavorito) {
    router.push(item.tipo === "serie" ? `/serie/${item.id}` : `/detalhes/${item.id}`);
  }

  async function remove(item: ItemFavorito) {
    setFavorites(await toggleFavorite(item));
  }

  return (
    <View style={styles.screen}>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columns}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<EmptyState title="Sem favoritos" message="Favorite filmes, series, mangas, HQs ou livros para ver tudo aqui." />}
        renderItem={({ item }) => (
          <MediaCard
            title={item.titulo}
            type={`${labelTipo(item.tipo)} - toque longo remove`}
            cover={item.capa}
            compact
            onPress={() => open(item)}
            onLongPress={() => remove(item)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: theme.colors.background,
    flex: 1
  },
  list: {
    padding: theme.spacing.lg,
    paddingBottom: 40
  },
  columns: {
    justifyContent: "space-between"
  }
});
