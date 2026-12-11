// Block Types
export type BlockType =
  | 'MOVE'
  | 'TURN_CLOCKWISE'
  | 'TURN_COUNTER_CLOCKWISE'
  | 'GOTO_XY'
  | 'SAY'
  | 'SAY_FOR_SECONDS'
  | 'THINK'
  | 'THINK_FOR_SECONDS'
  | 'REPEAT';

export type BlockCategory = 'motion' | 'looks' | 'sound' | 'events' | 'control';

export interface BlockInput {
  id: string;
  type: 'number' | 'text' | 'dropdown';
  value: any;
  placeholder?: string;
  options?: string[];
}

export interface Block {
  id: string;
  type: BlockType;
  category: BlockCategory;
  label: string;
  color: string;
  inputs: BlockInput[];
  hasTopNotch: boolean;
  hasBottomTab: boolean;
  isContainer: boolean;
  children?: Block[];
  workspacePosition?: Position;
}

// Sprite Types
export interface Position {
  x: number;
  y: number;
}

export interface Sprite {
  id: string;
  name: string;
  position: Position;
  rotation: number; // degrees
  size: number; // percentage (100 = normal)
  visible: boolean;
  imageUri: string;
  width: number;
  height: number;
  scriptChain: Block[];
  isAnimating: boolean;
  currentBlockIndex: number;
  speechBubble?: SpriteBubble | null;
}

export interface SpriteBubble {
  type: 'say' | 'think';
  text: string;
}

// Animation State
export interface AnimationState {
  isPlaying: boolean;
  currentSprite: string | null;
}

// Redux State
export interface RootState {
  sprites: {
    sprites: Sprite[];
    selectedSpriteId: string | null;
  };
  blocks: {
    scriptArea: { [spriteId: string]: Block[] };
  };
  animation: AnimationState;
}

// Block Templates
export interface BlockTemplate {
  type: BlockType;
  category: BlockCategory;
  label: string;
  color: string;
  defaultInputs: Omit<BlockInput, 'id'>[];
  hasTopNotch: boolean;
  hasBottomTab: boolean;
  isContainer: boolean;
}
