import React from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../constants';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value, onChangeText, onSubmit, placeholder = 'Rechercher…',
}) => (
  <View style={styles.row}>
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      placeholderTextColor={COLORS.textMuted}
      value={value}
      onChangeText={onChangeText}
      onSubmitEditing={onSubmit}
      returnKeyType="search"
    />
    {value.length > 0 && (
      <TouchableOpacity style={styles.clear} onPress={() => onChangeText('')}>
        <Text style={styles.clearText}>✕</Text>
      </TouchableOpacity>
    )}
    <TouchableOpacity style={styles.btn} onPress={onSubmit}>
      <Text style={styles.btnText}>🔍</Text>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  row:       { flexDirection: 'row', gap: 8, alignItems: 'center' },
  input: {
    flex: 1, backgroundColor: '#F2EDF0', borderRadius: 14,
    paddingHorizontal: 16, paddingVertical: 12, fontSize: 15, color: '#2D1F2D',
  },
  clear:     { position: 'absolute', right: 56, padding: 8 },
  clearText: { fontSize: 14, color: COLORS.textMuted },
  btn:       { backgroundColor: COLORS.primary, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12 },
  btnText:   { fontSize: 18 },
});
