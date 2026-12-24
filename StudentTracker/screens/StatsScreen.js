import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Button,
  ActivityIndicator,
} from 'react-native';
import { loadItems } from '../utils/storage';

export default function StatsScreen({ navigation }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await loadItems();
      setItems(data);
    } catch (error) {
      Alert.alert('Ошибка', 'Не удалось загрузить данные для статистики');
    } finally {
      setLoading(false);
    }
  };

  const totalCount = items.length;

  const averageGrade =
    totalCount === 0
      ? 0
      : items.reduce((sum, item) => sum + item.grade, 0) / totalCount;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Статистика</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#4A90D9" style={styles.loader} />
      ) : (
        <View style={styles.statsContainer}>
          <View style={styles.statBlock}>
            <Text style={styles.statLabel}>Всего записей:</Text>
            <Text style={styles.statValue}>{totalCount}</Text>
          </View>

          <View style={styles.statBlock}>
            <Text style={styles.statLabel}>Средний балл:</Text>
            <Text style={styles.statValue}>
              {averageGrade.toFixed(2)}
            </Text>
          </View>
        </View>
      )}

      <View style={styles.buttonContainer}>
        <Button
          title="Назад"
          onPress={() => navigation.goBack()}
          color="#50C878"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 32,
    color: '#333',
  },
  statsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statBlock: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#eee',
    marginBottom: 16,
    width: '100%',
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 18,
    color: '#666',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#4A90D9',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
  },
  buttonContainer: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
});
