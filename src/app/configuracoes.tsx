import { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { theme } from "@/constants/theme";
import { clearLibraryState } from "@/services/storageService";

export default function SettingsScreen() {
  const [catalogUrl, setCatalogUrl] = useState("");

  async function clearData() {
    await clearLibraryState();
    Alert.alert("Dados limpos", "Historico, progresso e favoritos locais foram removidos.");
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>YamaFlix Library</Text>
      <Text style={styles.text}>
        Biblioteca pessoal para organizar e abrir arquivos proprios, autorais, de dominio publico ou autorizados.
      </Text>

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Catalogo remoto futuro</Text>
        <TextInput
          value={catalogUrl}
          onChangeText={setCatalogUrl}
          placeholder="https://exemplo.com/catalogo.json"
          placeholderTextColor={theme.colors.muted}
          style={styles.input}
          autoCapitalize="none"
        />
        <Text style={styles.hint}>Campo preparado para uma proxima versao. Neste MVP o app usa src/data/catalogo.json.</Text>
      </View>

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Links do Google Drive</Text>
        <Text style={styles.text}>
          O arquivo precisa estar compartilhado como qualquer pessoa com o link pode visualizar. Em alguns casos, use o formato direto:
        </Text>
        <Text style={styles.code}>https://drive.google.com/uc?export=download&id=ID_DO_ARQUIVO</Text>
      </View>

      <TouchableOpacity style={styles.dangerButton} onPress={clearData}>
        <Text style={styles.dangerText}>Limpar historico, progresso e favoritos</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: theme.colors.background,
    flex: 1
  },
  content: {
    padding: theme.spacing.lg,
    paddingBottom: 40
  },
  title: {
    color: theme.colors.text,
    fontSize: 26,
    fontWeight: "900",
    marginBottom: theme.spacing.md
  },
  text: {
    color: theme.colors.muted,
    fontSize: 15,
    lineHeight: 22
  },
  panel: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    marginTop: theme.spacing.xl,
    padding: theme.spacing.lg
  },
  panelTitle: {
    color: theme.colors.text,
    fontSize: 17,
    fontWeight: "900",
    marginBottom: theme.spacing.md
  },
  input: {
    backgroundColor: theme.colors.background,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    color: theme.colors.text,
    minHeight: 46,
    paddingHorizontal: theme.spacing.md
  },
  hint: {
    color: theme.colors.muted,
    fontSize: 12,
    lineHeight: 18,
    marginTop: theme.spacing.sm
  },
  code: {
    color: theme.colors.accent,
    fontSize: 12,
    lineHeight: 18,
    marginTop: theme.spacing.md
  },
  dangerButton: {
    alignItems: "center",
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.md,
    marginTop: theme.spacing.xl,
    paddingVertical: theme.spacing.lg
  },
  dangerText: {
    color: theme.colors.text,
    fontWeight: "900",
    textAlign: "center"
  }
});
