import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Sprite, Position, SpriteBubble } from '../types';

interface SpritesState {
  sprites: Sprite[];
  selectedSpriteId: string | null;
}

const initialState: SpritesState = {
  sprites: [
    {
      id: 'sprite-1',
      name: 'Sprite1',
      position: { x: 0, y: 0 },
      rotation: 90, // facing right
      size: 100,
      visible: true,
      imageUri: 'cat', // default sprite
      width: 95,
      height: 100,
      scriptChain: [],
      isAnimating: false,
      currentBlockIndex: 0,
    },
  ],
  selectedSpriteId: 'sprite-1',
};

const spritesSlice = createSlice({
  name: 'sprites',
  initialState,
  reducers: {
    addSprite: (state, action: PayloadAction<Sprite>) => {
      state.sprites.push(action.payload);
    },
    removeSprite: (state, action: PayloadAction<string>) => {
      state.sprites = state.sprites.filter(s => s.id !== action.payload);
      if (state.selectedSpriteId === action.payload) {
        state.selectedSpriteId = state.sprites[0]?.id || null;
      }
    },
    selectSprite: (state, action: PayloadAction<string>) => {
      state.selectedSpriteId = action.payload;
    },
    updateSpritePosition: (state, action: PayloadAction<{ id: string; position: Position }>) => {
      const sprite = state.sprites.find(s => s.id === action.payload.id);
      if (sprite) {
        sprite.position = action.payload.position;
      }
    },
    updateSpriteRotation: (state, action: PayloadAction<{ id: string; rotation: number }>) => {
      const sprite = state.sprites.find(s => s.id === action.payload.id);
      if (sprite) {
        sprite.rotation = action.payload.rotation;
      }
    },
    updateSpriteBubble: (state, action: PayloadAction<{ id: string; bubble: SpriteBubble | null }>) => {
      const sprite = state.sprites.find(s => s.id === action.payload.id);
      if (sprite) {
        sprite.speechBubble = action.payload.bubble;
      }
    },
    updateSpriteProperty: (state, action: PayloadAction<{ id: string; key: keyof Sprite; value: any }>) => {
      const sprite = state.sprites.find(s => s.id === action.payload.id);
      if (sprite) {
        (sprite as any)[action.payload.key] = action.payload.value;
      }
    },
    swapSpriteAnimations: (state, action: PayloadAction<{ sprite1Id: string; sprite2Id: string }>) => {
      const sprite1 = state.sprites.find(s => s.id === action.payload.sprite1Id);
      const sprite2 = state.sprites.find(s => s.id === action.payload.sprite2Id);
      if (sprite1 && sprite2) {
        const temp = sprite1.scriptChain;
        sprite1.scriptChain = sprite2.scriptChain;
        sprite2.scriptChain = temp;
      }
    },
  },
});

export const {
  addSprite,
  removeSprite,
  selectSprite,
  updateSpritePosition,
  updateSpriteRotation,
  updateSpriteBubble,
  updateSpriteProperty,
  swapSpriteAnimations,
} = spritesSlice.actions;

export default spritesSlice.reducer;
