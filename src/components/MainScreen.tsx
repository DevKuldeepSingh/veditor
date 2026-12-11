import React from 'react';
import { View, StyleSheet } from 'react-native';
import CategorySidebar from './CategorySidebar';
import BlockPalette from './BlockPalette';
import ScriptArea from './ScriptArea';
import PreviewStage from './PreviewStage';

export default function MainScreen() {
  return (
    <View style={styles.container}>
      {/* Left: Category Sidebar */}
      <CategorySidebar />

      {/* Middle-Left: Block Palette */}
      <BlockPalette />

      {/* Center: Script Area */}
      <ScriptArea />

      {/* Right: Preview Stage */}
      <PreviewStage />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#fff',
  },
});
