import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { BlockCategory } from '../types';

const categories: { key: BlockCategory; label: string; color: string }[] = [
  { key: 'motion', label: 'Motion', color: '#4C97FF' },
  { key: 'looks', label: 'Looks', color: '#9966FF' },
  { key: 'sound', label: 'Sound', color: '#CF63CF' },
  { key: 'events', label: 'Events', color: '#FFBF00' },
  { key: 'control', label: 'Control', color: '#FFAB19' },
];

export default function CategorySidebar() {
  const [selectedCategory, setSelectedCategory] = useState<BlockCategory>('motion');

  return (
    <View style={styles.container}>
      {categories.map((category) => (
        <TouchableOpacity
          key={category.key}
          style={[
            styles.categoryButton,
            { borderLeftColor: category.color },
            selectedCategory === category.key && styles.selectedCategory,
          ]}
          onPress={() => setSelectedCategory(category.key)}
        >
          <View style={[styles.colorCircle, { backgroundColor: category.color }]} />
          <Text style={styles.categoryText}>{category.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 80,
    backgroundColor: '#E8F1FF',
    paddingTop: 10,
  },
  categoryButton: {
    flexDirection: 'column',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderLeftWidth: 4,
    borderLeftColor: 'transparent',
  },
  selectedCategory: {
    backgroundColor: '#D7E5FF',
  },
  colorCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginBottom: 4,
  },
  categoryText: {
    fontSize: 11,
    color: '#575E75',
    textAlign: 'center',
  },
});
