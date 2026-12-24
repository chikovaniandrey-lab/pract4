import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@student_tracker_items';

export const loadItems = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error('Ошибка загрузки данных:', e);
    return [];
  }
};

export const saveItem = async (item) => {
  try {
    const items = await loadItems();
    items.push(item);
    await AsyncStorage.setItem(KEY, JSON.stringify(items));
  } catch (e) {
    console.error('Ошибка сохранения записи:', e);
  }
};

export const deleteItem = async (id) => {
  try {
    const items = await loadItems();
    const updatedItems = items.filter((item) => item.id !== id);
    await AsyncStorage.setItem(KEY, JSON.stringify(updatedItems));
  } catch (e) {
    console.error('Ошибка удаления записи:', e);
  }
};
