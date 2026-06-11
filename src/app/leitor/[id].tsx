import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { WebView } from "react-native-webview";
import { EmptyState } from "@/components/EmptyState";
import { theme } from "@/constants/theme";
import { getReadableById } from "@/services/catalogService";
import { markCompleted, saveProgress } from "@/services/storageService";
import { TipoMidia } from "@/types/media";
import { toPdfViewerUrl } from "@/utils/drive";

type Readable = {
  id: string;
  titulo: string;
  arquivo: string;
  tipo: TipoMidia;
  capa?: string;
  modoLeitura?: string;
};

export default function ReaderScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [item, setItem] = useState<Readable | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) {
      return;
    }

    getReadableById(id).then((data) => {
      if (data) {
        setItem(data);
        saveProgress({
          id: data.id,
          tipo: data.tipo,
          titulo: data.titulo,
          capa: data.capa,
          status: "em-andamento",
          pagina: 1,
          atualizadoEm: new Date().toISOString()
        });
      }
    });
  }, [id]);

  if (!item) {
    return <EmptyState title="Leitura nao encontrada" message="Confira se o PDF existe no catalogo." />;
  }

  async function onDone() {
    if (!item) {
      return;
    }
    await markCompleted({ id: item.id, tipo: item.tipo, titulo: item.titulo, capa: item.capa, pagina: 1 });
  }

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <View style={styles.titleBox}>
          <Text numberOfLines={1} style={styles.title}>{item.titulo}</Text>
          {item.modoLeitura ? <Text style={styles.mode}>Modo preparado: {item.modoLeitura}</Text> : null}
        </View>
        <TouchableOpacity style={styles.doneButton} onPress={onDone}>
          <Text style={styles.doneText}>Lido</Text>
        </TouchableOpacity>
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <WebView
        source={{ uri: toPdfViewerUrl(item.arquivo) }}
        style={styles.reader}
        startInLoadingState
        onError={() => setError("Nao foi possivel carregar este arquivo. Verifique se o link esta publico ou se o arquivo esta disponivel.")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: theme.colors.background,
    flex: 1
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    gap: theme.spacing.md,
    padding: theme.spacing.lg
  },
  titleBox: {
    flex: 1
  },
  title: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: "900"
  },
  mode: {
    color: theme.colors.muted,
    fontSize: 12,
    marginTop: 2
  },
  doneButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.md,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md
  },
  doneText: {
    color: theme.colors.text,
    fontWeight: "900"
  },
  error: {
    color: theme.colors.warning,
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.md
  },
  reader: {
    backgroundColor: theme.colors.surface,
    flex: 1
  }
});
