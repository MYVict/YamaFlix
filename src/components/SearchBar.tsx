import { StyleSheet, TextInput, View } from "react-native";
import { theme } from "@/constants/theme";

type SearchBarProps = {
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
};

export function SearchBar({ value, onChangeText, placeholder = "Buscar por titulo" }: SearchBarProps) {
  return (
    <View style={styles.container}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.muted}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md
  },
  input: {
    color: theme.colors.text,
    fontSize: 15,
    minHeight: 46,
    paddingHorizontal: theme.spacing.lg
  }
});
