import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { BLOCK_TEMPLATES } from '../constants/blockTemplates';
import { createBlockFromTemplate } from '../utils/blockUtils';
import { addBlockToScript } from '../store/blocksSlice';
import { RootState } from '../store';
import BlockComponent from './BlockComponent';

export default function BlockPalette() {
  const dispatch = useDispatch();
  const selectedSpriteId = useSelector((state: RootState) => state.sprites.selectedSpriteId);

  const motionBlocks = BLOCK_TEMPLATES.filter(b => b.category === 'motion');
  const looksBlocks = BLOCK_TEMPLATES.filter(b => b.category === 'looks');
  const controlBlocks = BLOCK_TEMPLATES.filter(b => b.category === 'control');

  const handleBlockPress = (template: typeof BLOCK_TEMPLATES[0]) => {
    if (!selectedSpriteId) return;

    // Create a new block from template
    const newBlock = createBlockFromTemplate(template);

    // Add to script area
    dispatch(addBlockToScript({
      spriteId: selectedSpriteId,
      block: newBlock,
    }));
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Motion Category */}
        <Text style={styles.categoryTitle}>Motion</Text>
        {motionBlocks.map((template, index) => (
          <TouchableOpacity
            key={`motion-${index}`}
            style={styles.blockWrapper}
            onPress={() => handleBlockPress(template)}
            activeOpacity={0.7}
          >
            <BlockComponent template={template} isTemplate />
          </TouchableOpacity>
        ))}

        {/* Looks Category */}
        <Text style={[styles.categoryTitle, { marginTop: 20 }]}>Looks</Text>
        {looksBlocks.map((template, index) => (
          <TouchableOpacity
            key={`looks-${index}`}
            style={styles.blockWrapper}
            onPress={() => handleBlockPress(template)}
            activeOpacity={0.7}
          >
            <BlockComponent template={template} isTemplate />
          </TouchableOpacity>
        ))}

        {/* Control Category */}
        <Text style={[styles.categoryTitle, { marginTop: 20 }]}>Control</Text>
        {controlBlocks.map((template, index) => (
          <TouchableOpacity
            key={`control-${index}`}
            style={styles.blockWrapper}
            onPress={() => handleBlockPress(template)}
            activeOpacity={0.7}
          >
            <BlockComponent template={template} isTemplate />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 280,
    backgroundColor: '#F9F9F9',
    borderRightWidth: 1,
    borderRightColor: '#DDD',
  },
  scrollView: {
    flex: 1,
    padding: 10,
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#575E75',
    marginBottom: 8,
    marginTop: 8,
  },
  blockWrapper: {
    marginBottom: 8,
  },
});
