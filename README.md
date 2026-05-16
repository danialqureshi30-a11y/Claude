# Food Identifier App

A React Native (Expo) mobile app that uses your camera to identify food and display detailed nutritional information, powered by Claude's vision AI.

## Features

- **Camera capture** — Point at any food and tap to identify it instantly
- **Gallery support** — Pick existing photos from your library
- **Food identification** — Claude AI identifies the specific food item
- **Macronutrients** — Protein, carbs, fat, fiber, and sugar with visual breakdowns
- **Micronutrients** — Sodium, potassium, calcium, iron, vitamin C, vitamin A
- **Health score** — 1–10 rating for nutritional quality
- **Dietary flags** — Vegan, vegetarian, gluten-free, dairy-free indicators
- **"Not Food" detection** — Clear message when a non-food item is captured
- **Dark UI** — Clean, modern dark theme with macro color coding

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure your Claude API key

```bash
cp .env.example .env
```

Edit `.env` and add your API key from [console.anthropic.com](https://console.anthropic.com/):

```
EXPO_PUBLIC_CLAUDE_API_KEY=sk-ant-...
```

### 3. Start the app

```bash
npx expo start
```

Then scan the QR code with [Expo Go](https://expo.dev/go) on your phone, or press:
- `a` — Android emulator
- `i` — iOS simulator
- `w` — Web browser

## How It Works

1. The app captures a photo via the camera or gallery
2. The image is base64-encoded and sent to Claude's vision API (`claude-sonnet-4-6`)
3. Claude identifies whether the image contains food
4. If food is detected, Claude returns structured JSON with the food name, description, calories, full macronutrient breakdown, micronutrients, health score, and dietary flags
5. If not food, the app displays a "Not Food" screen with what was detected

## Project Structure

```
├── App.js                      # Navigation setup
├── src/
│   ├── screens/
│   │   ├── CameraScreen.js     # Camera UI + image capture
│   │   └── ResultScreen.js     # Food analysis results display
│   ├── services/
│   │   └── claudeService.js    # Claude API integration
│   ├── components/
│   │   ├── MacroBar.js         # Horizontal macro progress bars
│   │   ├── MacroRing.js        # Circular macro indicators
│   │   ├── NutritionRow.js     # Nutrition facts table rows
│   │   └── DietaryBadge.js     # Dietary flag badges
│   └── theme/
│       └── colors.js           # Color constants
├── app.json                    # Expo configuration
└── package.json
```

## Notes

- Nutritional values are AI estimates based on visual identification. They may vary from actual values depending on preparation method and portion size.
- For best results, ensure the food is clearly visible and well-lit in the frame.
- The app requires an active internet connection to call the Claude API.
