# Triumph — O'zbek-Koreys Tarjimon Ilovasi

## O'rnatish

### 1. Kerakli dasturlar
```bash
# Node.js o'rnating: https://nodejs.org
# Expo CLI o'rnating
npm install -g expo-cli
```

### 2. Loyihani yuklab oling va o'rnating
```bash
cd triumph-translator
npm install
```

### 3. API kalitini qo'ying
`src/services/claudeApi.js` faylini oching va:
```js
const API_KEY = 'YOUR_API_KEY_HERE';
```
Yerga o'z Anthropic API kalitingizni qo'ying.
API kalitini olish: https://console.anthropic.com

### 4. Ilovani ishga tushiring
```bash
npm start
```
Terminalda QR kod chiqadi — Expo Go ilovasida skanerlang.

---

## Fayl tuzilmasi
```
triumph/
├── App.js                        # Asosiy navigatsiya
├── src/
│   ├── screens/
│   │   ├── TranslateScreen.js    # Matn tarjimasi (AI)
│   │   ├── DictionaryScreen.js   # Lug'at (AI)
│   │   ├── CameraScreen.js       # Kamera tarjimasi
│   │   └── VoiceScreen.js        # Ovoz tarjimasi
│   └── services/
│       └── claudeApi.js          # Claude API ulanishi
└── package.json
```

## Funksiyalar
- O'zbek → Koreys tarjimasi (Claude AI)
- Koreys → O'zbek tarjimasi (Claude AI)
- Lug'at: talaffuz, ma'no, misollar
- Tarjima tarixi
- Kamera tarjimasi (keyingi versiya)
- Ovozli tarjima (keyingi versiya)
