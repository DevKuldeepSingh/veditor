# Visual Coding Scratch - React Native

A Scratch-like visual coding environment built with React Native, Expo, TypeScript, and Redux Toolkit.

## 🎯 Features

### Implemented
- ✅ 3-panel layout (Category Sidebar, Block Palette, Script Area, Preview Stage)
- ✅ Motion blocks (Move, Turn, Go to X Y)
- ✅ Looks blocks (Say, Think with timers)
- ✅ Control blocks (Repeat)
- ✅ Redux state management
- ✅ TypeScript type safety
- ✅ Sprite preview stage

### In Progress
- 🚧 Drag and drop functionality
- 🚧 Block snapping logic
- 🚧 Animation execution engine
- 🚧 Multiple sprite support
- 🚧 Collision detection (Hero Feature)

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+ installed
- npm or yarn
- Expo CLI
- iOS Simulator (Mac) or Android Emulator

### Installation

1. Navigate to the project directory:
```bash
cd /Users/kuldeep.singh101@optum.com/Desktop/visual-coding-scratch
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on your platform:
- Press `i` for iOS Simulator
- Press `a` for Android Emulator
- Press `w` for Web browser
- Scan QR code with Expo Go app on your phone

## 📁 Project Structure

```
visual-coding-scratch/
├── App.tsx                      # Root component
├── src/
│   ├── components/
│   │   ├── MainScreen.tsx       # Main layout container
│   │   ├── CategorySidebar.tsx  # Left category buttons
│   │   ├── BlockPalette.tsx     # Block templates list
│   │   ├── BlockComponent.tsx   # Individual block render
│   │   ├── ScriptArea.tsx       # Drag-drop script builder
│   │   └── PreviewStage.tsx     # Sprite canvas + controls
│   ├── store/
│   │   ├── index.ts             # Redux store config
│   │   ├── spritesSlice.ts      # Sprite state management
│   │   └── blocksSlice.ts       # Block state management
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces
│   ├── constants/
│   │   └── blockTemplates.ts    # Block definitions
│   └── engine/
│       └── (animation engine - to be implemented)
├── package.json
├── tsconfig.json
└── app.json
```

## 🎨 Technical Architecture

### State Management (Redux Toolkit)
- **sprites**: Manages sprite data (position, rotation, size, scripts)
- **blocks**: Manages block scripts per sprite

### Block System
Each block has:
- Type (MOVE, TURN, GOTO_XY, SAY, THINK, REPEAT)
- Category (motion, looks, control)
- Color (matching Scratch colors)
- Input fields (numbers, text)
- Puzzle-piece connectors (top notch, bottom tab)

### Animation Flow
1. User drags blocks to script area
2. Blocks snap together vertically
3. Play button triggers execution
4. Animation engine processes blocks sequentially
5. Collision detection checks after each movement
6. Hero Feature: Swap animations on collision

## 🔧 Next Steps

### Phase 1: Drag & Drop (Priority)
- Implement `PanGestureHandler` for blocks
- Add drop zone detection in ScriptArea
- Create snap-to-block logic
- Handle block cloning from palette

### Phase 2: Animation Engine
- Build block executor
- Implement Reanimated animations
- Add speech/thought bubbles
- Handle repeat loops

### Phase 3: Multiple Sprites
- Add sprite creation UI
- Manage per-sprite scripts
- Parallel execution

### Phase 4: Collision Detection
- AABB collision algorithm
- Animation swap on collision
- Visual feedback

## 🎯 Assignment Requirements

✅ Motion Animations:
- Move ___ steps
- Turn ___ degrees
- Go to x: ___ y: ___
- Repeat animation

✅ Looks Animations:
- Say ___ for ___ seconds
- Think ___ for ___ seconds

✅ Multiple Sprites Support:
- Create multiple sprites
- Each has own animations
- Play button executes all

✅ Hero Feature:
- Collision-based animation swap
- Dynamic interaction between sprites

## 📱 Testing

Run the app:
```bash
npm start
```

For iOS:
```bash
npm run ios
```

For Android:
```bash
npm run android
```

For Web (testing only):
```bash
npm run web
```

## 🐛 Troubleshooting

If you encounter npm authentication issues:
```bash
npm config delete email
npm logout
```

If Expo won't start:
```bash
npx expo start --clear
```

## 📝 Notes

- Currently displays static UI
- Drag-drop will be implemented using `react-native-gesture-handler`
- Animations will use `react-native-reanimated` for 60fps performance
- Collision detection uses AABB (Axis-Aligned Bounding Box) algorithm

## 🎨 Color Scheme (from Scratch)

- Motion: `#4C97FF` (Blue)
- Looks: `#9966FF` (Purple)
- Sound: `#CF63CF` (Pink)
- Events: `#FFBF00` (Yellow)
- Control: `#FFAB19` (Orange)

## 🚀 Deployment

Build for production:
```bash
npx expo build:android
npx expo build:ios
```

Or use EAS Build:
```bash
eas build --platform all
```

---

**Assignment by Juspay**
Built with React Native + Expo + TypeScript + Redux Toolkit
