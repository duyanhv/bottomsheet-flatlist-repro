# @expo/ui ModalBottomSheet — RN scroll views can't scroll on Android

Minimal reproduction: a React Native scrollable list (`BottomSheetFlatList`, which is a
re-export of `FlatList`) placed inside an `@expo/ui` Jetpack Compose `ModalBottomSheet`
**cannot scroll at all on Android** — vertical drag gestures never reach the list.

## Environment

| | |
|---|---|
| `expo` | SDK 56 (`~56.0.6`) |
| `@expo/ui` | `56.0.14` |
| `react-native` | `0.85.3` |
| Platform | Android (physical device + emulator) |

## Steps to reproduce

1. `npm install`
2. Run on Android — either:
   - **Dev build (reliable):** `npx expo run:android` (compiles `@expo/ui@56.0.14` natively), or
   - **Expo Go (SDK 56):** `npx expo start` and open on an Android device.
3. Tap **Open Sheet with FlatList**.
4. Try to drag/scroll the list of 50 rows.

## Expected

Dragging on the list scrolls the rows. When the list is at the top, continuing to drag down
hands the gesture off to the sheet (collapse/dismiss) — standard nested-scroll behavior.

`@expo/ui`'s community bottom-sheet docs explicitly list `BottomSheetFlatList` /
`BottomSheetScrollView` as supported and state that "native platform sheets handle scroll
coordination automatically."

## Actual (Android)

The list does not move at all. The vertical gesture is consumed by the sheet (or dropped at
the Compose↔View boundary) and never reaches the `FlatList`.

## Likely root cause

`RNHostView` embeds the RN view tree into Compose via `AndroidView`, but it does not install
the Compose↔View nested-scroll bridge
(`Modifier.nestedScroll(rememberNestedScrollInteropConnection())`), and it overrides
`requestDisallowInterceptTouchEvent` as a no-op. So the RN scroll container's gesture is never
negotiated with the Material3 `ModalBottomSheet`'s nested-scroll connection.

See `App.js` for the full repro.
