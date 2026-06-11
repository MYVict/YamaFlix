import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { EmptyState } from "@/components/EmptyState";
import { theme } from "@/constants/theme";
import { getSerieById } from "@/services/catalogService";
import { getProgress, isFavorite, toggleFavorite } from "@/services/storageService";
import { Serie } from "@/types/media";

export default function SerieScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [serie, setSerie] = useState<Serie | null>(null);
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    if (!id) {
      return;
    }

    async function load() {
      const data = await getSerieById(id);
      if (data) {
        setSerie(data);
        setFavorite(await isFavorite(data.id));
      }
    }

    load();
  }, [id]);

  if (!serie) {
    return <EmptyState title="Serie nao encontrada" message="Confira se a serie existe no catalogo." />;
  }

  async function onFavorite() {
    if (!serie) {
      return;
    }

    const list = await toggleFavorite({ id: serie.id, tipo: "serie", titulo: serie.titulo, capa: serie.capa });
    setFavorite(list.some((item) => item.id === serie.id));
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Image source={{ uri: serie.capa }} style={styles.hero} />
      <View style={styles.body}>
        <Text style={styles.kicker}>Serie • {serie.ano}</Text>
        <Text style={styles.title}>{serie.titulo}</Text>
        <Text style={styles.synopsis}>{serie.sinopse}</Text>
        <TouchableOpacity style={styles.favoriteButton} onPress={onFavorite}>
          <Text style={styles.favoriteText}>{favorite ? "Remover favorito" : "Favoritar serie"}</Text>
        </TouchableOpacity>

        {serie.temporadas.map((temporada) => (
          <View key={temporada.numero} style={styles.season}>
            <Text style={styles.seasonTitle}>Temporada {temporada.numero}</Text>
            {temporada.episodios.map((episodio) => (
              <EpisodeRow
                key={episodio.id}
                id={episodio.id}
                title={`${episodio.numero}. ${episodio.titulo}`}
                duration={episodio.duracao}
                synopsis={episodio.sinopse}
                onPress={() => router.push(`/player/${episodio.id}`)}
              />
            ))}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

function EpisodeRow({ id, title, duration, synopsis, onPress }: { id: string; title: string; duration: string; synopsis: string; onPress: () => void }) {
  const [status, setStatus] = useState("nao iniciado");

  useEffect(() => {
    getProgress(id).then((progress) => {
      if (progress?.status === "concluido") {
        setStatus("assistido");
      }
    });
  }, [id]);

  return (
    <TouchableOpacity style={styles.episode} onPress={onPress}>
      <View style={styles.episodeTop}>
        <Text style={styles.episodeTitle}>{title}</Text>
        <Text style={styles.duration}>{duration}</Text>
      </View>
      <Text style={styles.episodeSynopsis}>{synopsis}</Text>
      <Text style={styles.status}>{status}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: theme.colors.background,
    flex: 1
  },
  content: {
    paddingBottom: 40
  },
  hero: {
    aspectRatio: 1.45,
    backgroundColor: theme.colors.surface,
    width: "100%"
  },
  body: {
    padding: theme.spacing.lg
  },
  kicker: {
    color: theme.colors.primarySoft,
    fontSize: 13,
    fontWeight: "900"
  },
  title: {
    color: theme.colors.text,
    fontSize: 28,
    fontWeight: "900",
    marginTop: theme.spacing.xs
  },
  synopsis: {
    color: theme.colors.muted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: theme.spacing.md
  },
  favoriteButton: {
    alignItems: "center",
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    marginTop: theme.spacing.lg,
    paddingVertical: theme.spacing.md
  },
  favoriteText: {
    color: theme.colors.text,
    fontWeight: "800"
  },
  season: {
    marginTop: theme.spacing.xl
  },
  seasonTitle: {
    color: theme.colors.text,
    fontSize: 19,
    fontWeight: "900",
    marginBottom: theme.spacing.md
  },
  episode: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    marginBottom: theme.spacing.md,
    padding: theme.spacing.lg
  },
  episodeTop: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    gap: theme.spacing.md
  },
  episodeTitle: {
    color: theme.colors.text,
    flex: 1,
    fontSize: 15,
    fontWeight: "800"
  },
  duration: {
    color: theme.colors.muted,
    fontSize: 12
  },
  episodeSynopsis: {
    color: theme.colors.muted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: theme.spacing.sm
  },
  status: {
    color: theme.colors.accent,
    fontSize: 12,
    fontWeight: "800",
    marginTop: theme.spacing.sm
  }
});
