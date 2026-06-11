import { FlatList, StyleSheet, Text, View } from "react-native";
import { MediaCard } from "@/components/MediaCard";
import { theme } from "@/constants/theme";

type RowItem = {
  id: string;
  titulo: string;
  capa: string;
  tipo: string;
  rawTipo?: string;
};

type SectionRowProps = {
  title: string;
  data: RowItem[];
  onPressItem: (item: RowItem) => void;
};

export function SectionRow({ title, data, onPressItem }: SectionRowProps) {
  if (!data.length) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <FlatList
        horizontal
        data={data}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <MediaCard title={item.titulo} type={item.tipo} cover={item.capa} onPress={() => onPressItem(item)} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.xl
  },
  title: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: "800",
    marginBottom: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg
  },
  list: {
    paddingLeft: theme.spacing.lg,
    paddingRight: theme.spacing.sm
  }
});
