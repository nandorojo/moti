---
id: motify
title: motify()
---

```ts
import { motify } from 'moti'

const MotifiedComponent = motify(MyComponent)()
```

A higher-order component that turns any React Native class component into an animated `moti` component.

You can now animate like you normally would:

```tsx
// height sequence animation
<MotifiedComponent animate={{ height: [50, 100] }} />
```

Under the hood, `motify` runs `Animated.createAnimatedComponent` for you, so don't pass an `Animated.View`.

Instead, just pass a normal `View` (or its equivalent).

Notice that `motify()` returns a function. At the moment, the function it returns doesn't take any arguments. But I like this composition pattern, so I built the API this way to account for using the returned function in the future.

## Context

`motify` is the function that Moti uses under the hood to create its primitives.

This is the component file in `moti`:

```tsx
import { motify } from '../moti'
import {
  View as RView,
  Text as RText,
  Image as RImage,
  ScrollView as RScrollView,
} from 'react-native'

export const View = motify(RView)()
export const Text = motify(RText)()
export const Image = motify(RImage)()
export const ScrollView = motify(RScrollView)()
```

That should be all you need for any custom usage.

## Animating `SafeAreaView`

Moti doesn't ship a `SafeAreaView` primitive. React Native's own `SafeAreaView` is deprecated, and the project [recommends using `react-native-safe-area-context`](https://github.com/th3rdwave/react-native-safe-area-context) instead.

You can create your own animated version the same way Moti builds its own primitives:

```tsx
import { motify } from 'moti'
import { SafeAreaView } from 'react-native-safe-area-context'

export const MotiSafeAreaView = motify(SafeAreaView)()
```

Install the dependency first if you haven't already:

```bash
yarn add react-native-safe-area-context
```

- Fernando Rojo
