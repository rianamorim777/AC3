import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function FormScreen({ navigation, expenses, setExpenses }) {
  const [description, setDescription] = useState('');
  const [value, setValue] = useState('');
  const [error, setError] = useState('');

  const handleSave = () => {
    // Substitui vírgula por ponto para aceitar decimais no padrão brasileiro
    const numValue = parseFloat(value.replace(',', '.'));

    if (!description.trim() || isNaN(numValue) || numValue <= 0) {
      setError('Por favor, insira uma descrição válida e um valor maior que zero.');
      return;
    }

    const newExpense = {
      id: Math.random().toString(36).substring(7),
      descrição: description.trim(),
      valor: numValue,
    };

    setExpenses([newExpense, ...expenses]);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={styles.formCard}>
        <Text style={styles.label}>Descrição do Gasto</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Supermercado"
          value={description}
          onChangeText={(text) => {
            setDescription(text);
            setError('');
          }}
        />

        <Text style={styles.label}>Valor (R$)</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 150.50"
          keyboardType="numeric"
          value={value}
          onChangeText={(text) => {
            setValue(text);
            setError('');
          }}
        />

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveBtnText}>Salvar Gasto</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F2F7', padding: 16 },
  formCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 24,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  label: { fontSize: 14, fontWeight: '600', color: '#1C1C1E', marginBottom: 8 },
  input: {
    backgroundColor: '#F2F2F7',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 16,
    color: '#1C1C1E',
  },
  errorText: {
    color: '#FF3B30',
    fontSize: 14,
    marginBottom: 16,
    textAlign: 'center',
  },
  saveBtn: {
    backgroundColor: '#6200EE',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  saveBtnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
