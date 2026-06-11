import { ResizeMode, Video } from "expo-av";
import * as ScreenOrientation from "expo-screen-orientation";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { EmptyState } from "@/components/EmptyState";
import { theme } from "@/constants/theme";
import { getPlayableById } from "@/services/catalogService";
import { saveProgress } from "@/services/storageService";
import { TipoMidia } from "@/types/media";
import { toDirectDriveUrl } from "@/utils/drive";

type Playable = {
  id: string;
  titulo: string;
  arquivo: string;
  tipo: TipoMidia;
  capa?: string;
};

export default function PlayerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const videoRef = useRef<Video>(null);
  const [item, setItem] = useState<Playable | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) {
      return;
    }

    getPlayableById(id).then((data) => {
      if (data) {
        setItem(data);
        saveProgress({
          id: data.id,
          tipo: data.tipo,
          titulo: data.titulo,
          capa: data.capa,
          status: "em-andamento",
          atualizadoEm: new Date().toISOString()
        });
      }
    });

    return () => {
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP).catch(() => undefined);
    };
  }, [id]);

  if (!item) {
    return <EmptyState title="Video nao encontrado" message="Confira se o arquivo existe no catalogo." />;
  }

  async function onFullscreen() {
    await ScreenOrientation.unlockAsync();
    await videoRef.current?.presentFullscreenPlayer();
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>{item.titulo}</Text>
      <Video
        ref={videoRef}
        source={{ uri: toDirectDriveUrl(item.arquivo) }}
        style={styles.video}
        useNativeControls
        resizeMode={ResizeMode.CONTAIN}
        onError={() => setError("Nao foi possivel carregar este arquivo. Verifique se o link esta publico ou se o arquivo esta disponivel.")}
        onPlaybackStatusUpdate={(status) => {
          if (!status.isLoaded) {
            return;
          }

          saveProgress({
            id: item.id,
            tipo: item.tipo,
            titulo: item.titulo,
            capa: item.capa,
            status: status.didJustFinish ? "concluido" : "em-andamento",
            posicao: status.positionMillis,
            duracao: status.durationMillis,
            atualizadoEm: new Date().toISOString()
          });
        }}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <TouchableOpacity style={styles.button} onPress={onFullscreen}>
        <Text style={styles.buttonText}>Tela cheia</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: theme.colors.background,
    flex: 1,
    padding: theme.spacing.lg
  },
  title: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: "900",
    marginBottom: theme.spacing.lg
  },
  video: {
    aspectRatio: 16 / 9,
    backgroundColor: "#000",
    borderRadius: theme.radius.md,
    width: "100%"
  },
  error: {
    color: theme.colors.warning,
    fontSize: 14,
    lineHeight: 20,
    marginTop: theme.spacing.md
  },
  button: {
    alignItems: "center",
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.md,
    marginTop: theme.spacing.lg,
    paddingVertical: theme.spacing.md
  },
  buttonText: {
    color: theme.colors.text,
    fontWeight: "900"
  }
});
