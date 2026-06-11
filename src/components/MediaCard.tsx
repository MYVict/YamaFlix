import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { theme } from "@/constants/theme";

type MediaCardProps = {
  title: string;
  type: string;
  cover: string;
  onPress: () => void;
  onLongPress?: () => void;
  compact?: boolean;
};

export function MediaCard({ title, type, cover, onPress, onLongPress, compact = false }: MediaCardProps) {
  return (
    <TouchableOpacity activeOpacity={0.82} onPress={onPress} onLongPress={onLongPress} style={[styles.card, compact && styles.compact]}>
      <Image source={{ uri: cover }} style={[styles.cover, compact && styles.compactCover]} />
      <View style={styles.meta}>
        <Text numberOfLines={2} style={styles.title}>
          {title}
        </Text>
        <Text numberOfLines={1} style={styles.type}>
          {type}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginRight: theme.spacing.md,
    width: 132
  },
  compact: {
    marginBottom: theme.spacing.lg,
    marginRight: 0,
    width: "48%"
  },
  cover: {
    aspectRatio: 0.68,
    backgroundColor: theme.colors.surfaceAlt,
    borderRadius: theme.radius.md,
    width: "100%"
  },
  compactCover: {
    aspectRatio: 0.72
  },
  meta: {
    minHeight: 50,
    paddingTop: theme.spacing.sm
  },
  title: {
    color: theme.colors.text,
    fontSize: 13,
    fontWeight: "700",
    lineHeight: 17
  },
  type: {
    color: theme.colors.muted,
    fontSize: 12,
    marginTop: 2
  }
});
