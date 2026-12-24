import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TextInput,
  Button,
  Alert,
} from 'react-native';
import { saveItem } from '../utils/storage';

export default function AddScreen({ navigation }) {
  const [subject, setSubject] = useState('');
  const [grade, setGrade] = useState('');
  const [errors, setErrors] = useState({ subject: '', grade: '' });

  const validate = () => {
    const newErrors = { subject: '', grade: '' };
    let isValid = true;

    const trimmedSubject = subject.trim();
    if (!trimmedSubject) {
      newErrors.subject = 'Введите название предмета';
      isValid = false;
    }

    const gradeNum = parseFloat(grade);
    if (!grade || isNaN(gradeNum)) {
      newErrors.grade = 'Введите числовое значение';
      isValid = false;
    } else if (gradeNum < 2 || gradeNum > 5) {
      newErrors.grade = 'Оценка должна быть от 2 до 5';
      isValid = false;
    }

    setErrors(newErrors);

    if (isValid) {
      return { subject: trimmedSubject, grade: gradeNum };
    }
    return null;
  };

  const handleSave = async () => {
    const validData = validate();

    if (!validData) {
      Alert.alert('Ошибка', 'Проверьте правильность введённых данных');
      return;
    }

    try {
      const newItem = {
        id: Date.now().toString(),
        subject: validData.subject,
        grade: validData.grade,
      };

      await saveItem(newItem);

      setSubject('');
      setGrade('');
      setErrors({ subject: '', grade: '' });

      Alert.alert('Успех', 'Запись успешно сохранена');

      navigation.goBack();
    } catch (error) {
      Alert.alert('Ошибка', 'Не удалось сохранить запись');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Новая запись</Text>

      <View style={styles.fieldContainer}>
        <Text style={styles.label}>Название предмета:</Text>
        <TextInput
          style={[styles.input, errors.subject ? styles.inputError : null]}
          value={subject}
          onChangeText={(text) => {
            setSubject(text);
            if (errors.subject) setErrors((prev) => ({ ...prev, subject: '' }));
          }}
          placeholder="Например: Математика"
          placeholderTextColor="#999"
        />
        {errors.subject ? <Text style={styles.errorText}>{errors.subject}</Text> : null}
      </View>

      <View style={styles.fieldContainer}>
        <Text style={styles.label}>Оценка (2-5):</Text>
        <TextInput
          style={[styles.input, errors.grade ? styles.inputError : null]}
          value={grade}
          onChangeText={(text) => {
            setGrade(text);
            if (errors.grade) setErrors((prev) => ({ ...prev, grade: '' }));
          }}
          placeholder="Например: 5"
          keyboardType="numeric"
          placeholderTextColor="#999"
          maxLength={2}
        />
        {errors.grade ? <Text style={styles.errorText}>{errors.grade}</Text> : null}
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Сохранить"
          onPress={handleSave}
          color="#4A90D9"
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
    marginBottom: 24,
    color: '#333',
  },
  fieldContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
    color: '#555',
  },
  input: {
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 16,
  },
  inputError: {
    borderColor: '#e74c3c',
  },
  errorText: {
    color: '#e74c3c',
    fontSize: 13,
    marginTop: 4,
  },
  buttonContainer: {
    marginTop: 20,
  },
});
