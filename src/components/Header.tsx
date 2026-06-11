import { Link } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { theme } from "@/constants/theme";

type HeaderProps = {
  title?: string;
  subtitle?: string;
};

export function Header({ title = "YamaFlix Library", subtitle }: HeaderProps) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      <View style={styles.actions}>
        <Link href="/favoritos" asChild>
          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.iconText}>*</Text>
          </TouchableOpacity>
        </Link>
        <Link href="/configuracoes" asChild>
          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.iconText}>...</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.md
  },
  title: {
    color: theme.colors.text,
    fontSize: 24,
    fontWeight: "800"
  },
  subtitle: {
    color: theme.colors.muted,
    fontSize: 13,
    marginTop: 2
  },
  actions: {
    flexDirection: "row",
    gap: theme.spacing.sm
  },
  iconButton: {
    alignItems: "center",
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    height: 38,
    justifyContent: "center",
    width: 38
  },
  iconText: {
    color: theme.colors.text,
    fontSize: 18
  }
});
