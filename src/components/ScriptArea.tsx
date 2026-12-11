import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { removeBlockFromScript, reorderBlocks } from '../store/blocksSlice';
import DraggableBlock from './DraggableBlock';
import BlockComponent from './BlockComponent';

export default function ScriptArea() {
  const dispatch = useDispatch();
  const selectedSpriteId = useSelector((state: RootState) => state.sprites.selectedSpriteId);
  const blocks = useSelector((state: RootState) =>
    selectedSpriteId ? state.blocks.scriptArea[selectedSpriteId] || [] : []
  );

  const handleBlockDragEnd = (blockId: string, x: number, y: number) => {
    // For now, blocks just stay in their current order
    // Advanced: implement reordering based on drag position
    console.log(`Block ${blockId} dragged to x:${x}, y:${y}`);
  };

  const handleDeleteBlock = (blockId: string) => {
    if (!selectedSpriteId) return;
    dispatch(removeBlockFromScript({ spriteId: selectedSpriteId, blockId }));
  };

  if (!selectedSpriteId) {
    return (
      <View style={styles.container}>
        <Text style={styles.placeholder}>Select a sprite to start coding</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {blocks.length === 0 ? (
        <Text style={styles.placeholder}>
          👈 Tap blocks from the palette to add them here
        </Text>
      ) : (
        <View style={styles.blocksContainer}>
          {blocks.map((block, index) => (
            <View key={block.id} style={styles.blockRow}>
              <View style={styles.blockWrapper}>
                <BlockComponent block={block} />
              </View>
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleDeleteBlock(block.id)}
              >
                <Text style={styles.deleteIcon}>🗑️</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}

      {blocks.length > 0 && (
        <View style={styles.hint}>
          <Text style={styles.hintText}>
            💡 Tip: Press ▶ Play button to run your script!
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  contentContainer: {
    padding: 20,
    minHeight: '100%',
  },
  placeholder: {
    color: '#9CA3AF',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 50,
  },
  blocksContainer: {
    gap: 8,
  },
  blockRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  blockWrapper: {
    flex: 1,
  },
  deleteButton: {
    marginLeft: 8,
    padding: 8,
    backgroundColor: '#FEE2E2',
    borderRadius: 6,
  },
  deleteIcon: {
    fontSize: 18,
  },
  hint: {
    marginTop: 30,
    padding: 12,
    backgroundColor: '#EFF6FF',
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#3B82F6',
  },
  hintText: {
    fontSize: 13,
    color: '#1E40AF',
  },
});
