import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { EmptyState } from "@/components/EmptyState";
import { theme } from "@/constants/theme";
import { getItemById } from "@/services/catalogService";
import { getProgress, isFavorite, toggleFavorite } from "@/services/storageService";
import { ItemNormalizado, StatusProgresso } from "@/types/media";
import { labelTipo } from "@/utils/format";

export default function DetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [item, setItem] = useState<ItemNormalizado | null>(null);
  const [favorite, setFavorite] = useState(false);
  const [status, setStatus] = useState<StatusProgresso>("nao-iniciado");

  useEffect(() => {
    if (!id) {
      return;
    }

    async function load() {
      const media = await getItemById(id);
      if (media) {
        setItem(media);
        setFavorite(await isFavorite(media.id));
        setStatus((await getProgress(media.id))?.status ?? "nao-iniciado");
      }
    }

    load();
  }, [id]);

  if (!item) {
    return <EmptyState title="Item nao encontrado" message="Confira se o item existe no catalogo." />;
  }

  const isVideo = item.tipo === "filme";
  const primaryLabel = isVideo ? "Assistir" : "Ler";

  async function onFavorite() {
    if (!item) {
      return;
    }

    const list = await toggleFavorite({ id: item.id, tipo: item.tipo, titulo: item.titulo, capa: item.capa });
    setFavorite(list.some((favoriteItem) => favoriteItem.id === item.id));
  }

  function openPrimary() {
    if (!item) {
      return;
    }

    if (item.tipo === "filme") {
      router.push(`/player/${item.id}`);
      return;
    }

    router.push(`/leitor/${item.id}`);
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Image source={{ uri: item.capa }} style={styles.cover} />
      <View style={styles.body}>
        <Text style={styles.type}>{labelTipo(item.tipo)}</Text>
        <Text style={styles.title}>{item.titulo}</Text>
        <Text style={styles.meta}>{getMeta(item)}</Text>
        <View style={styles.genreRow}>
          {item.generos.map((genre) => (
            <Text key={genre} style={styles.genre}>
              {genre}
            </Text>
          ))}
        </View>
        <Text style={styles.status}>Status: {statusLabel(status)}</Text>
        <Text style={styles.synopsis}>{item.sinopse}</Text>
        <View style={styles.actions}>
          <TouchableOpacity style={styles.primaryButton} onPress={openPrimary}>
            <Text style={styles.primaryText}>{primaryLabel}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryButton} onPress={onFavorite}>
            <Text style={styles.secondaryText}>{favorite ? "Remover favorito" : "Favoritar"}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

function getMeta(item: ItemNormalizado): string {
  if ("ano" in item) {
    return `${item.ano}`;
  }
  if ("autor" in item) {
    return item.autor;
  }
  return "";
}

function statusLabel(status: StatusProgresso): string {
  const labels: Record<StatusProgresso, string> = {
    "nao-iniciado": "nao iniciado",
    "em-andamento": "em andamento",
    concluido: "assistido/lido"
  };
  return labels[status];
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: theme.colors.background,
    flex: 1
  },
  content: {
    paddingBottom: 40
  },
  cover: {
    aspectRatio: 0.72,
    backgroundColor: theme.colors.surface,
    width: "100%"
  },
  body: {
    padding: theme.spacing.lg
  },
  type: {
    color: theme.colors.primarySoft,
    fontSize: 13,
    fontWeight: "800",
    marginBottom: theme.spacing.xs
  },
  title: {
    color: theme.colors.text,
    fontSize: 28,
    fontWeight: "900",
    lineHeight: 34
  },
  meta: {
    color: theme.colors.muted,
    fontSize: 14,
    marginTop: theme.spacing.sm
  },
  genreRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.sm,
    marginTop: theme.spacing.md
  },
  genre: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.sm,
    color: theme.colors.text,
    fontSize: 12,
    fontWeight: "700",
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm
  },
  status: {
    color: theme.colors.accent,
    fontSize: 13,
    fontWeight: "800",
    marginTop: theme.spacing.lg
  },
  synopsis: {
    color: theme.colors.muted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: theme.spacing.md
  },
  actions: {
    gap: theme.spacing.md,
    marginTop: theme.spacing.xl
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.md,
    paddingVertical: theme.spacing.lg
  },
  primaryText: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: "900"
  },
  secondaryButton: {
    alignItems: "center",
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    paddingVertical: theme.spacing.lg
  },
  secondaryText: {
    color: theme.colors.text,
    fontSize: 15,
    fontWeight: "800"
  }
});
