import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Alert, ScrollView } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { updateSpriteProperty, swapSpriteAnimations, addSprite, selectSprite } from '../store/spritesSlice';
import { AnimationEngine } from '../engine/AnimationEngine';
import { CollisionDetector } from '../engine/CollisionDetector';
import { Sprite } from '../types';

export default function PreviewStage() {
  const dispatch = useDispatch();
  const sprites = useSelector((state: RootState) => state.sprites.sprites);
  const selectedSpriteId = useSelector((state: RootState) => state.sprites.selectedSpriteId);
  const scriptArea = useSelector((state: RootState) => state.blocks.scriptArea);
  const selectedSprite = sprites.find(s => s.id === selectedSpriteId);

  const [isPlaying, setIsPlaying] = useState(false);
  const animationEngineRef = useRef<AnimationEngine | null>(null);
  const collisionDetectorRef = useRef<CollisionDetector | null>(null);

  const handlePlay = async () => {
    if (isPlaying) {
      // Stop animation
      animationEngineRef.current?.stop();
      setIsPlaying(false);
      return;
    }

    // Start animation
    setIsPlaying(true);

    // Initialize collision detector
    collisionDetectorRef.current = new CollisionDetector((sprite1Id, sprite2Id) => {
      console.log(`💥 Collision detected: ${sprite1Id} & ${sprite2Id}`);
      dispatch(swapSpriteAnimations({ sprite1Id, sprite2Id }));
      Alert.alert('Collision!', `Sprites ${sprite1Id} and ${sprite2Id} collided! Animations swapped.`);
    });

    // Initialize animation engine
    animationEngineRef.current = new AnimationEngine(
      (spriteId, updates) => {
        dispatch(updateSpriteProperty({ id: spriteId, key: 'position' as any, value: updates.position }));
        if (updates.rotation !== undefined) {
          dispatch(updateSpriteProperty({ id: spriteId, key: 'rotation', value: updates.rotation }));
        }
      },
      (sprite) => {
        collisionDetectorRef.current?.checkCollisions(sprites);
      }
    );

    // Prepare sprites with their scripts
    const spritesWithScripts = sprites.map(sprite => ({
      ...sprite,
      scriptChain: scriptArea[sprite.id] || [],
    }));

    try {
      await animationEngineRef.current.executeAll(spritesWithScripts);
    } catch (error) {
      console.error('Animation error:', error);
    } finally {
      setIsPlaying(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Stage Canvas */}
      <View style={styles.stage}>
        <View style={styles.canvas}>
          {/* Render all sprites */}
          {sprites.map((sprite) => (
            <View
              key={sprite.id}
              style={[
                styles.sprite,
                {
                  left: sprite.position.x + 240,
                  top: 180 - sprite.position.y,
                  transform: [{ rotate: `${sprite.rotation - 90}deg` }],
                  opacity: selectedSpriteId === sprite.id ? 1 : 0.7,
                },
              ]}
            >
              <Text style={styles.catEmoji}>🐱</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Sprite Info */}
      <View style={styles.spriteInfo}>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Sprite</Text>
          <View style={styles.valueBox}>
            <Text style={styles.value}>{selectedSprite?.name || 'Sprite1'}</Text>
          </View>

          <Text style={styles.label}>x</Text>
          <View style={styles.smallValueBox}>
            <Text style={styles.value}>{selectedSprite?.position.x || 0}</Text>
          </View>

          <Text style={styles.label}>y</Text>
          <View style={styles.smallValueBox}>
            <Text style={styles.value}>{selectedSprite?.position.y || 0}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Size</Text>
          <View style={styles.smallValueBox}>
            <Text style={styles.value}>{selectedSprite?.size || 100}</Text>
          </View>

          <Text style={styles.label}>Direction</Text>
          <View style={styles.smallValueBox}>
            <Text style={styles.value}>{selectedSprite?.rotation || 90}</Text>
          </View>
        </View>
      </View>

      {/* Sprite List */}
      <ScrollView horizontal style={styles.spriteList} showsHorizontalScrollIndicator={false}>
        {sprites.map((sprite) => (
          <TouchableOpacity
            key={sprite.id}
            style={styles.spriteCard}
            onPress={() => dispatch(selectSprite(sprite.id))}
          >
            <View style={[
              styles.spriteThumb,
              selectedSpriteId === sprite.id && styles.selectedSpriteThumb
            ]}>
              <Text style={styles.thumbEmoji}>🐱</Text>
            </View>
            <Text style={styles.spriteName}>{sprite.name}</Text>
          </TouchableOpacity>
        ))}

        {/* Add Sprite Button */}
        <TouchableOpacity
          style={styles.spriteCard}
          onPress={() => {
            const newSprite: Sprite = {
              id: `sprite-${Date.now()}`,
              name: `Sprite${sprites.length + 1}`,
              position: { x: Math.random() * 100 - 50, y: Math.random() * 100 - 50 },
              rotation: 90,
              size: 100,
              visible: true,
              imageUri: 'cat',
              width: 95,
              height: 100,
              scriptChain: [],
              isAnimating: false,
              currentBlockIndex: 0,
            };
            dispatch(addSprite(newSprite));
            dispatch(selectSprite(newSprite.id));
          }}
        >
          <View style={[styles.spriteThumb, styles.addSpriteThumb]}>
            <Text style={styles.addIcon}>+</Text>
          </View>
          <Text style={styles.spriteName}>Add</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Play Button */}
      <TouchableOpacity style={[styles.playButton, isPlaying && styles.stopButton]} onPress={handlePlay}>
        <Text style={styles.playIcon}>{isPlaying ? '⏹' : '▶'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 480,
    backgroundColor: '#fff',
    borderLeftWidth: 1,
    borderLeftColor: '#DDD',
  },
  stage: {
    height: 360,
    backgroundColor: '#fff',
    padding: 10,
  },
  canvas: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 4,
    position: 'relative',
    overflow: 'hidden',
  },
  sprite: {
    position: 'absolute',
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  catEmoji: {
    fontSize: 50,
  },
  spriteInfo: {
    padding: 12,
    backgroundColor: '#F9F9F9',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#E5E5E5',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 12,
    color: '#575E75',
    marginRight: 8,
  },
  valueBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginRight: 12,
    minWidth: 80,
    borderWidth: 1,
    borderColor: '#DDD',
  },
  smallValueBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 12,
    minWidth: 50,
    borderWidth: 1,
    borderColor: '#DDD',
  },
  value: {
    fontSize: 12,
    color: '#575E75',
    textAlign: 'center',
  },
  spriteList: {
    padding: 12,
    flexDirection: 'row',
  },
  spriteCard: {
    alignItems: 'center',
    marginRight: 12,
  },
  spriteThumb: {
    width: 60,
    height: 60,
    backgroundColor: '#E8F1FF',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#DDD',
  },
  selectedSpriteThumb: {
    borderColor: '#4C97FF',
    borderWidth: 3,
  },
  addSpriteThumb: {
    backgroundColor: '#F3F4F6',
    borderColor: '#9CA3AF',
    borderStyle: 'dashed',
  },
  addIcon: {
    fontSize: 30,
    color: '#6B7280',
  },
  thumbEmoji: {
    fontSize: 40,
  },
  spriteName: {
    fontSize: 11,
    color: '#575E75',
    marginTop: 4,
  },
  playButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#00C853',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  playIcon: {
    color: '#fff',
    fontSize: 20,
    marginLeft: 3,
  },
  stopButton: {
    backgroundColor: '#FF5252',
  },
});
