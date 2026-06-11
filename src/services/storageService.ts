import AsyncStorage from "@react-native-async-storage/async-storage";
import { ItemFavorito, Progresso } from "@/types/media";

const FAVORITES_KEY = "@yamaflix:favoritos";
const PROGRESS_KEY = "@yamaflix:progresso";
const LAST_CATEGORY_KEY = "@yamaflix:ultima-categoria";

async function readJson<T>(key: string, fallback: T): Promise<T> {
  const value = await AsyncStorage.getItem(key);
  return value ? (JSON.parse(value) as T) : fallback;
}

export async function getFavorites(): Promise<ItemFavorito[]> {
  return readJson<ItemFavorito[]>(FAVORITES_KEY, []);
}

export async function isFavorite(id: string): Promise<boolean> {
  const favorites = await getFavorites();
  return favorites.some((item) => item.id === id);
}

export async function toggleFavorite(item: ItemFavorito): Promise<ItemFavorito[]> {
  const favorites = await getFavorites();
  const next = favorites.some((favorite) => favorite.id === item.id)
    ? favorites.filter((favorite) => favorite.id !== item.id)
    : [item, ...favorites];

  await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
  return next;
}

export async function getProgressList(): Promise<Progresso[]> {
  return readJson<Progresso[]>(PROGRESS_KEY, []);
}

export async function getProgress(id: string): Promise<Progresso | undefined> {
  const progress = await getProgressList();
  return progress.find((item) => item.id === id);
}

export async function saveProgress(progress: Progresso): Promise<void> {
  const list = await getProgressList();
  const next = [progress, ...list.filter((item) => item.id !== progress.id)];
  await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
}

export async function markCompleted(progress: Omit<Progresso, "status" | "atualizadoEm">): Promise<void> {
  await saveProgress({ ...progress, status: "concluido", atualizadoEm: new Date().toISOString() });
}

export async function setLastCategory(category: string): Promise<void> {
  await AsyncStorage.setItem(LAST_CATEGORY_KEY, category);
}

export async function getLastCategory(): Promise<string | null> {
  return AsyncStorage.getItem(LAST_CATEGORY_KEY);
}

export async function clearLibraryState(): Promise<void> {
  await AsyncStorage.multiRemove([FAVORITES_KEY, PROGRESS_KEY, LAST_CATEGORY_KEY]);
}
