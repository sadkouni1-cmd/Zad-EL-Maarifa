# Zad EL Maarifa

Act as an expert Senior Full-Stack & Mobile Developer specializing in React, TypeScript, Tailwind CSS, Vite, and Capacitor for Android.

Build a complete, production-ready Islamic Quiz (QCM) mobile application designed specifically to be compiled into a native Android APK/AAB using Capacitor and Android Studio, and easily deployed via GitHub (`npm install` and `npm run build`).

### 1. Tech Stack & Project Configuration:
- **Framework:** React (Vite) + TypeScript + Tailwind CSS.
- **Icons:** Lucide React (`lucide-react`).
- **Mobile Wrapper:** Pre-configured for `@capacitor/core`, `@capacitor/cli`, and `@capacitor/android`.
- **RTL & Arabic Support:** Strict `dir="rtl"` and `lang="ar"` in `index.html`, using clean Arabic typography (e.g., Google Fonts 'Cairo' or 'Tajawal').
- **Capacitor Readiness:** Ensure `vite.config.ts` uses relative base paths (`base: './'`) and outputs to `dist` so `npx cap sync android` works out of the box without white-screen issues. Include a ready-to-use `capacitor.config.ts` file (with `appId: 'com.islamicquiz.app'`, `appName: 'مسابقة الثقافة الإسلامية'`, `webDir: 'dist'`).

### 2. Core App Features & Game Mechanics:
- **Categories (الأقسام الدينية):**
  1. **الأنبياء والرسل** (Prophets & Messengers - e.g., أعمار الأنبياء، أول نبي، من لقب بكليم الله، المعجزات).
  2. **القرآن الكريم** (The Holy Quran - عدد السور، السور المكية والمدنية، معاني الكلمات).
  3. **السيرة النبوية والصحابة** (Seerah & Companions - الغزوات، الخلفاء الراشدون، أحداث السيرة).
  4. **أركان الإسلام والفقه** (Islamic Pillars & Fiqh - الصلاة، الزكاة، الصيام، الحج).
- **Progressive Levels System (نظام المراحل التدرجي):**
  - Each category has multiple sequential levels (Level 1, Level 2, Level 3, etc.).
  - Level 1 is unlocked initially. A user must score at least **70%** in the current level to unlock the next level.
  - Display star ratings (1 to 3 stars) per completed level based on score.
- **QCM Gameplay Interface:**
  - Modern, serene Islamic UI (Emerald Green `#065f46`, Gold `#d97706`, Soft Cream `#fdfbf7`, Dark Mode support).
  - Clean question card, 4 interactive QCM option buttons, progress bar (e.g., 3/10), and optional countdown timer.
  - Instant visual feedback (Green for correct, Red for wrong + highlighting the right answer) and Web Audio API synthesized sound effects (no external broken MP3 links).
  - **Lifelines (وسائل المساعدة):** "حذف إجابتين" (50/50) and "تخطي السؤال" (Skip) using earned points/coins.
- **Persistent Local Progress (حفظ المراحل):**
  - Save all user progress (unlocked levels per category, stars earned, total points, sound toggle) automatically to `localStorage` so progress persists across app restarts on Android.

### 3. Deliverables Required in Output:
1. Complete folder structure (`package.json`, `vite.config.ts`, `capacitor.config.ts`, `index.html`, `src/...`).
2. A rich local database file (`src/data/questions.ts`) containing at least 20-30 accurate Arabic Islamic QCM questions distributed across all 4 categories and multiple levels.
3. Full, clean, bug-free source code for all components (Home/Categories, Levels Grid, Quiz Screen, Result Modal).
4. Exact terminal commands at the end to initialize Capacitor, build (`npm install && npm run build`), add Android (`npx cap add android`), and open in Android Studio (`npx cap open android`).

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://crescent-quiz-journey.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/5a237c39-ac75-48f8-9fe2-22e79da4e02a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
1. بناء الويب والمزامنة مع أندرويد
   PowerShell
   cd "E:\project\new app\Zad-EL-Maarifa-main"
   npm run build
   npx cap sync android
2. استخراج ملف APK عبر Gradle
   PowerShell
   cd "E:\project\new app\Zad-EL-Maarifa-main\android"
   .\gradlew.bat assembleDebug
   Copy-Item ".\app\build\outputs\apk\debug\app-debug.apk" -Destination "E:\project\Zad-EL-Maarifa-debug.apk" -Force
3. بديل سريع عبر Android Studio
   PowerShell
   cd "E:\project\new app\Zad-EL-Maarifa-main"
   npx cap open android