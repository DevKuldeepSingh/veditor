# 🛠️ Implementation Guide - Drag & Drop System

This guide explains how to implement the drag-and-drop functionality for blocks.

---

## 🎯 Overview

The drag-and-drop system consists of:

1. **Template Blocks** (in BlockPalette) - Can be cloned
2. **Draggable Blocks** (in ScriptArea) - Can be moved and snapped
3. **Drop Zones** - Areas where blocks can be placed
4. **Snap Logic** - Connects blocks together

---

## 📦 Required Libraries

Already added to `package.json`:
- `react-native-gesture-handler` - For drag gestures
- `react-native-reanimated` - For smooth animations

---

## 🏗️ Architecture

```
BlockPalette
  └── TemplateBlock (onLongPress → clone)
        ↓
    DraggingBlock (absolute positioned)
        ↓
    ScriptArea (drop zone)
        └── SnappedBlocks (vertically stacked)
```

---

## 📝 Step 1: Create DraggableBlock Component

Create `src/components/DraggableBlock.tsx`:

```typescript
import React from 'react';
import { StyleSheet } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  runOnJS,
} from 'react-native-reanimated';
import { Block } from '../types';
import BlockComponent from './BlockComponent';

interface DraggableBlockProps {
  block: Block;
  onDragEnd: (x: number, y: number) => void;
  onDragStart?: () => void;
}

export default function DraggableBlock({
  block,
  onDragEnd,
  onDragStart,
}: DraggableBlockProps) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const startX = useSharedValue(0);
  const startY = useSharedValue(0);

  const panGesture = Gesture.Pan()
    .onStart(() => {
      startX.value = translateX.value;
      startY.value = translateY.value;
      if (onDragStart) {
        runOnJS(onDragStart)();
      }
    })
    .onUpdate((event) => {
      translateX.value = startX.value + event.translationX;
      translateY.value = startY.value + event.translationY;
    })
    .onEnd(() => {
      runOnJS(onDragEnd)(translateX.value, translateY.value);
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  }));

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={[styles.container, animatedStyle]}>
        <BlockComponent block={block} />
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    zIndex: 1000,
  },
});
```

---

## 📝 Step 2: Update BlockPalette for Cloning

Update `BlockPalette.tsx` to handle long press:

```typescript
import { LongPressGestureHandler, State } from 'react-native-gesture-handler';

const handleLongPress = (template: BlockTemplate) => {
  // Create a new block instance from template
  const newBlock = createBlockFromTemplate(template);
  
  // Add to dragging state
  setDraggingBlock(newBlock);
};

// In render:
<LongPressGestureHandler
  onHandlerStateChange={({ nativeEvent }) => {
    if (nativeEvent.state === State.ACTIVE) {
      handleLongPress(template);
    }
  }}
  minDurationMs={300}
>
  <View>
    <BlockComponent template={template} isTemplate />
  </View>
</LongPressGestureHandler>
```

---

## 📝 Step 3: Implement Snap Logic

Create `src/utils/snapLogic.ts`:

```typescript
import { Block } from '../types';

const SNAP_THRESHOLD = 20; // pixels

export interface SnapResult {
  shouldSnap: boolean;
  targetBlockId?: string;
  snapPosition: 'above' | 'below' | 'inside';
  snapY: number;
}

export function findSnapTarget(
  draggingBlock: Block,
  dragY: number,
  existingBlocks: { block: Block; y: number; height: number }[]
): SnapResult {
  for (const { block, y, height } of existingBlocks) {
    // Check if can snap below
    const bottomY = y + height;
    if (Math.abs(dragY - bottomY) < SNAP_THRESHOLD) {
      return {
        shouldSnap: true,
        targetBlockId: block.id,
        snapPosition: 'below',
        snapY: bottomY,
      };
    }

    // Check if can snap above
    if (Math.abs(dragY - y) < SNAP_THRESHOLD) {
      return {
        shouldSnap: true,
        targetBlockId: block.id,
        snapPosition: 'above',
        snapY: y,
      };
    }

    // Check if can snap inside (for container blocks)
    if (block.isContainer) {
      const containerY = y + 40; // Header height
      if (dragY > y && dragY < bottomY && Math.abs(dragY - containerY) < SNAP_THRESHOLD) {
        return {
          shouldSnap: true,
          targetBlockId: block.id,
          snapPosition: 'inside',
          snapY: containerY,
        };
      }
    }
  }

  return {
    shouldSnap: false,
    snapY: dragY,
  };
}
```

---

## 📝 Step 4: Update ScriptArea

Update `ScriptArea.tsx`:

```typescript
import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { addBlockToScript } from '../store/blocksSlice';
import DraggableBlock from './DraggableBlock';
import { findSnapTarget } from '../utils/snapLogic';

export default function ScriptArea() {
  const dispatch = useDispatch();
  const selectedSpriteId = useSelector((state: RootState) => state.sprites.selectedSpriteId);
  const blocks = useSelector((state: RootState) => 
    selectedSpriteId ? state.blocks.scriptArea[selectedSpriteId] : []
  );

  const [draggingBlock, setDraggingBlock] = useState<Block | null>(null);

  const handleDragEnd = (block: Block, x: number, y: number) => {
    if (!selectedSpriteId) return;

    // Calculate block positions
    const blockPositions = blocks.map((b, index) => ({
      block: b,
      y: index * 44, // Block height + margin
      height: 36,
    }));

    // Find snap target
    const snapResult = findSnapTarget(block, y, blockPositions);

    if (snapResult.shouldSnap && snapResult.targetBlockId) {
      // Insert at specific position
      const targetIndex = blocks.findIndex(b => b.id === snapResult.targetBlockId);
      const insertIndex = snapResult.snapPosition === 'below' ? targetIndex + 1 : targetIndex;
      
      dispatch(addBlockToScript({
        spriteId: selectedSpriteId,
        block,
        index: insertIndex,
      }));
    } else {
      // Add to end
      dispatch(addBlockToScript({
        spriteId: selectedSpriteId,
        block,
      }));
    }

    setDraggingBlock(null);
  };

  return (
    <View style={styles.container}>
      {blocks.map((block, index) => (
        <View key={block.id} style={{ marginBottom: 8 }}>
          <DraggableBlock
            block={block}
            onDragEnd={(x, y) => handleDragEnd(block, x, y)}
          />
        </View>
      ))}
    </View>
  );
}
```

---

## 📝 Step 5: Add Visual Feedback

Create `src/components/SnapIndicator.tsx`:

```typescript
import React from 'react';
import { View, StyleSheet } from 'react-native';

interface SnapIndicatorProps {
  visible: boolean;
  y: number;
}

export default function SnapIndicator({ visible, y }: SnapIndicatorProps) {
  if (!visible) return null;

  return (
    <View style={[styles.indicator, { top: y }]} />
  );
}

const styles = StyleSheet.create({
  indicator: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#00C853',
    zIndex: 999,
  },
});
```

---

## 🎨 Step 6: Add Animations

Use Reanimated for smooth snapping:

```typescript
const snapToPosition = (y: number) => {
  translateY.value = withSpring(y, {
    damping: 15,
    stiffness: 150,
  });
};
```

---

## 🧪 Testing Checklist

- [ ] Can long-press block in palette
- [ ] Block follows finger during drag
- [ ] Visual snap indicator appears
- [ ] Block snaps when released near another
- [ ] Blocks stack vertically
- [ ] Can insert block between others
- [ ] Can add block to Repeat container
- [ ] Block returns to palette if dropped in invalid area

---

## 🚀 Advanced Features

### 1. Ghost Block Preview
Show a semi-transparent preview where block will land.

### 2. Multi-Block Selection
Drag multiple connected blocks together.

### 3. Trash Zone
Drag blocks to trash icon to delete.

### 4. Undo/Redo
Track block operations for undo/redo.

### 5. Keyboard Shortcuts
- Cmd+Z: Undo
- Cmd+C: Copy block
- Delete: Remove selected block

---

## 🐛 Common Issues & Solutions

### Issue: Gestures not working

**Solution:** Ensure `GestureHandlerRootView` wraps entire app in `App.tsx`.

### Issue: Blocks not snapping

**Solution:** Check `SNAP_THRESHOLD` value and block position calculations.

### Issue: Performance lag during drag

**Solution:** 
- Use `useSharedValue` instead of state
- Run heavy calculations with `runOnJS`
- Memoize components with `React.memo`

### Issue: Blocks overlap

**Solution:** Calculate positions based on accumulated heights.

---

## 📊 Performance Optimization

```typescript
// Use React.memo for blocks
export default React.memo(DraggableBlock);

// Use useCallback for handlers
const handleDragEnd = useCallback((x, y) => {
  // ...
}, [blocks, selectedSpriteId]);

// Use useMemo for calculations
const blockPositions = useMemo(() => {
  return calculatePositions(blocks);
}, [blocks]);
```

---

## 🎯 Next Steps

After implementing drag-and-drop:

1. **Add block input editing** - Tap to edit values
2. **Implement nested blocks** - Drag into Repeat block
3. **Add context menu** - Long-press for duplicate/delete
4. **Persist scripts** - Save to AsyncStorage
5. **Add animations** - Smooth transitions

---

## 📚 Reference Code Examples

Full working examples are in:
- `/src/components/DraggableBlock.tsx` (to be created)
- `/src/utils/snapLogic.ts` (to be created)
- Updated `ScriptArea.tsx`

Refer to these for complete implementation details.

---

**Good luck with the implementation! 🚀**
