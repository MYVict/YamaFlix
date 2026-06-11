import { StyleSheet, Text, View } from "react-native";
import { theme } from "@/constants/theme";

type EmptyStateProps = {
  title: string;
  message: string;
};

export function EmptyState({ title, message }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingHorizontal: theme.spacing.xl,
    paddingVertical: 48
  },
  title: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: "800",
    marginBottom: theme.spacing.sm,
    textAlign: "center"
  },
  message: {
    color: theme.colors.muted,
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center"
  }
});
