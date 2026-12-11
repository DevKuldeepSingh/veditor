# 🚀 Setup & Installation Guide

## Prerequisites

Before starting, ensure you have:

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **npm** or **yarn**
- **Git** (optional, for version control)

For mobile testing:
- **iOS**: macOS with Xcode installed
- **Android**: Android Studio with an emulator set up
- **Physical device**: Expo Go app installed

---

## 📦 Installation Steps

### 1. Navigate to Project Directory

```bash
cd /Users/kuldeep.singh101@optum.com/Desktop/visual-coding-scratch
```

### 2. Clear npm Configuration (if you have auth issues)

```bash
npm config delete email
npm config delete _auth
npm config delete _authToken
```

### 3. Install Dependencies

```bash
npm install
```

If you encounter errors, try:

```bash
npm install --legacy-peer-deps
```

Or use yarn:

```bash
yarn install
```

### 4. Install Expo CLI (if not already installed)

```bash
npm install -g expo-cli
```

Or use npx (no global install needed):

```bash
npx expo --version
```

---

## 🏃 Running the Project

### Start Development Server

```bash
npm start
```

Or:

```bash
npx expo start
```

This will open Metro Bundler in your terminal with a QR code.

### Run on Different Platforms

After starting the dev server, press:

- **`i`** - Open in iOS Simulator (macOS only)
- **`a`** - Open in Android Emulator
- **`w`** - Open in Web Browser (for quick testing)
- **Scan QR code** - Use Expo Go app on your phone

---

## 📱 Testing on Physical Device

### iOS (iPhone/iPad)

1. Install **Expo Go** from App Store
2. Open Camera app
3. Scan QR code from terminal
4. App will open in Expo Go

### Android

1. Install **Expo Go** from Play Store
2. Open Expo Go app
3. Tap "Scan QR Code"
4. Scan QR code from terminal

---

## 🔧 Troubleshooting

### Issue: `npm ERR! code E401`

**Solution:**
```bash
npm config delete email
npm logout
npm cache clean --force
npm install
```

### Issue: `Metro bundler not starting`

**Solution:**
```bash
npx expo start --clear
```

Or manually:
```bash
rm -rf node_modules
npm install
npm start
```

### Issue: `Reanimated plugin not working`

**Solution:**
Make sure `babel.config.js` includes:
```javascript
plugins: ['react-native-reanimated/plugin']
```

Then restart with cache clear:
```bash
npx expo start --clear
```

### Issue: `TypeScript errors`

**Solution:**
```bash
npm install --save-dev typescript @types/react
npx tsc --noEmit
```

### Issue: `Gesture Handler not working`

**Solution:**
Ensure `GestureHandlerRootView` wraps your app in `App.tsx`.

Already done in this project! ✅

---

## 🎯 Development Workflow

### 1. Start Dev Server
```bash
npm start
```

### 2. Make Changes
Edit files in `src/` directory. The app will hot-reload automatically.

### 3. Test Features
- Drag blocks from palette
- Build scripts in script area
- Press Play button to execute
- Watch sprites animate

### 4. Debug
- Use React DevTools (browser extension)
- Check terminal for errors
- Use `console.log()` for debugging

---

## 📂 Project Structure Overview

```
src/
├── components/          # UI components
│   ├── MainScreen.tsx      # Main layout
│   ├── CategorySidebar.tsx # Category buttons
│   ├── BlockPalette.tsx    # Draggable blocks
│   ├── BlockComponent.tsx  # Individual block
│   ├── ScriptArea.tsx      # Script builder
│   └── PreviewStage.tsx    # Animation canvas
├── store/              # Redux state
│   ├── index.ts           # Store config
│   ├── spritesSlice.ts    # Sprite state
│   └── blocksSlice.ts     # Block state
├── engine/             # Animation logic
│   ├── AnimationEngine.ts     # Execute blocks
│   └── CollisionDetector.ts   # Detect collisions
├── types/              # TypeScript types
├── constants/          # Block templates
└── utils/              # Helper functions
```

---

## 🎨 Available Scripts

- **`npm start`** - Start Expo development server
- **`npm run android`** - Run on Android emulator
- **`npm run ios`** - Run on iOS simulator
- **`npm run web`** - Run in web browser

---

## 🔄 Next Development Steps

### Phase 1: Complete Basic UI ✅
- [x] Layout structure
- [x] Block components
- [x] Category sidebar
- [x] Preview stage

### Phase 2: Add Interactivity 🚧
- [ ] Drag and drop blocks
- [ ] Snap blocks together
- [ ] Edit block inputs
- [ ] Delete blocks

### Phase 3: Animation System ✅
- [x] Animation engine
- [x] Collision detector
- [x] Play/Stop controls
- [ ] Speech/thought bubbles

### Phase 4: Multiple Sprites 🚧
- [ ] Add sprite button
- [ ] Sprite selector
- [ ] Per-sprite scripts
- [ ] Sprite library

### Phase 5: Polish & Deploy 🔜
- [ ] Error handling
- [ ] Performance optimization
- [ ] Build production version
- [ ] Submit to Expo/stores

---

## 🐛 Known Limitations (Current Version)

1. **Drag-and-drop not yet implemented** - Blocks are static
2. **Animations are simulated** - Using setTimeout instead of Reanimated
3. **No speech bubbles** - Logic exists but UI pending
4. **Single sprite only** - Multi-sprite UI pending
5. **No persistence** - Scripts don't save between sessions

These will be implemented in upcoming phases!

---

## 📚 Learning Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Docs](https://reactnative.dev/)
- [Redux Toolkit Guide](https://redux-toolkit.js.org/)
- [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- [Gesture Handler](https://docs.swmansion.com/react-native-gesture-handler/)

---

## ✅ Quick Start Checklist

- [ ] Node.js 18+ installed
- [ ] Project dependencies installed (`npm install`)
- [ ] Dev server starts without errors (`npm start`)
- [ ] Can view app in Expo Go or simulator
- [ ] Block palette displays correctly
- [ ] Preview stage shows sprite
- [ ] Play button is visible

If all checked, you're ready to develop! 🎉

---

## 💡 Tips

1. **Use web mode for quick UI testing** - Faster than simulators
2. **Check terminal for errors** - Most issues show there first
3. **Restart dev server** if hot reload stops working
4. **Clear cache** if seeing old code after changes
5. **Test on real device** - Better performance than simulators

---

## 🤝 Getting Help

If you encounter issues:

1. Check console/terminal for error messages
2. Search error on [Stack Overflow](https://stackoverflow.com/)
3. Check [Expo Forums](https://forums.expo.dev/)
4. Review this project's README.md

---

**Happy Coding! 🚀**
