const fs = require('fs');
const path = require('path');

const ROOT = 'StudentTracker';
if (!fs.existsSync(ROOT)) fs.mkdirSync(ROOT);
process.chdir(ROOT);

const packageJson = {
  name: "student-tracker",
  version: "1.0.0",
  main: "node_modules/expo/AppEntry.js",
  scripts: {
    "start": "expo start",
    "android": "expo start --android",
    "ios": "expo start --ios",
    "web": "expo start --web"
  },
  dependencies: {
    "expo": "~51.0.0",
    "expo-status-bar": "~1.12.1",
    "react": "18.2.0",
    "react-native": "0.74.5",
    "@react-navigation/native": "^6.1.17",
    "@react-navigation/native-stack": "^6.9.26",
    "react-native-screens": "~3.31.1",
    "react-native-safe-area-context": "4.10.5",
    "@react-native-async-storage/async-storage": "1.23.1"
  }
};
fs.writeFileSync('package.json', JSON.stringify(packageJson, null, 2));

const appJson = {
  expo: {
    name: "StudentTracker",
    slug: "student-tracker",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "light",
    splash: { backgroundColor: "#ffffff" },
    android: { package: "com.example.studenttracker" },
    ios: { bundleIdentifier: "com.example.studenttracker" }
  }
};
fs.writeFileSync('app.json', JSON.stringify(appJson, null, 2));

fs.writeFileSync('.gitignore', 'node_modules/\n.expo/\n*.apk\n*.aab\n');

fs.mkdirSync('screens', { recursive: true });
fs.mkdirSync('utils', { recursive: true });
fs.mkdirSync('docs', { recursive: true });

const appJs = `import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import AddScreen from './screens/AddScreen';
import StatsScreen from './screens/StatsScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          title: 'StudentTracker',
          headerStyle: { backgroundColor: '#4A90D9' },
          headerTintColor: '#ffffff',
          headerLabelStyle: { fontSize: 18, fontWeight: 'bold' }
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Add" component={AddScreen} />
        <Stack.Screen name="Stats" component={StatsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
`;
fs.writeFileSync('App.js', appJs);

fs.writeFileSync('screens/HomeScreen.js', `import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text>HomeScreen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 }
});
`);

fs.writeFileSync('screens/AddScreen.js', `import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AddScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text>AddScreen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 }
});
`);

fs.writeFileSync('screens/StatsScreen.js', `import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StatsScreen() {
  return (
    <View style={styles.container}>
      <Text>StatsScreen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 }
});
`);

fs.writeFileSync('utils/storage.js', `import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@student_tracker_items';

export const loadItems = async () => [];
export const saveItem = async (item) => {};
export const deleteItem = async (id) => {};
`);

fs.writeFileSync('docs/screens.md', `# Дизайн экранов StudentTracker

## 1. HomeScreen (главный)
- Список записей (FlatList)
- Кнопки «+ Добавить» и «Статистика»
- Тап по элементу — удаление

## 2. AddScreen (форма)
- Поле «Название предмета»
- Поле «Оценка» (числовая клавиатура)
- Кнопка «Сохранить»

## 3. StatsScreen (статистика)
- Общее количество записей
- Средний балл
`);

console.log('Проект StudentTracker успешно инициализирован.');
console.log('Далее выполните:');
console.log('  cd StudentTracker');
console.log('  npm install');
console.log('  npx expo start');
