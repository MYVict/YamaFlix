import { ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";
import { theme } from "@/constants/theme";

type Tab = {
  key: string;
  label: string;
};

type CategoryTabsProps = {
  tabs: Tab[];
  active: string;
  onChange: (key: string) => void;
};

export function CategoryTabs({ tabs, active, onChange }: CategoryTabsProps) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.container}>
      {tabs.map((tab) => {
        const selected = tab.key === active;
        return (
          <TouchableOpacity key={tab.key} onPress={() => onChange(tab.key)} style={[styles.tab, selected && styles.activeTab]}>
            <Text style={[styles.text, selected && styles.activeText]}>{tab.label}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.md
  },
  tab: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm
  },
  activeTab: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary
  },
  text: {
    color: theme.colors.muted,
    fontSize: 13,
    fontWeight: "700"
  },
  activeText: {
    color: theme.colors.text
  }
});
