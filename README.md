# repro: in-layout sheet expands to full height on native-stack exit (Android)

Minimal reproduction for a bug in [`@swmansion/react-native-bottom-sheet`](https://github.com/software-mansion-labs/react-native-bottom-sheet).

When an **in-layout** `<BottomSheet>` lives on a screen inside `@react-navigation/native-stack`, popping that screen on **Android** makes the sheet **expand from its detent to ~full height** at the start of the exit transition, then slide out expanded. It ignores its own `detents`. **iOS is unaffected.**

The whole reproduction is in [`App.tsx`](./App.tsx): a 2-screen native-stack; screen B renders a bare `<BottomSheet index={1} detents={[220, 480]}>`. No reanimated, no `wrapNativeView`, fixed pixel detents.

## Run

```sh
npm install
npx expo run:android   # a native module, so a dev/prod build is required (not Expo Go)
```

Then: tap **Go to Screen B** → sheet sits at the 480px detent → press back → watch the sheet.

## What you see

| Before back (stable at 480px detent) | During exit (expands to ~full height) |
| --- | --- |
| ![before](./repro-media/before-480px-detent.png) | ![during](./repro-media/during-exit-full-height.png) |

Screen recording of the exit transition: [`repro-media/exit-transition.mp4`](./repro-media/exit-transition.mp4)

## Environment

- `@swmansion/react-native-bottom-sheet` 0.15.3
- `react-native-screens` 4.25.2
- `@react-navigation/native-stack` 7.18.4
- react-native 0.85.3, React 19.2.3, Expo SDK 56, New Architecture (Fabric, bridgeless)
- Android emulator, Pixel 8, API 35
