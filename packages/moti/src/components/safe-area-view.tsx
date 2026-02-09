import type { ComponentType } from 'react'
import { ViewStyle } from 'react-native'

let SafeAreaViewComponent: ComponentType<any>

try {
  // Prefer react-native-safe-area-context (required for RN 0.81+)
  SafeAreaViewComponent =
    require('react-native-safe-area-context').SafeAreaView
} catch {
  // Fallback to react-native's SafeAreaView (deprecated in RN 0.81)
  SafeAreaViewComponent = require('react-native').SafeAreaView
}

import { motify } from '../core'

export const SafeAreaView = motify<
  React.ComponentProps<typeof SafeAreaViewComponent>,
  any,
  ViewStyle
>(SafeAreaViewComponent)()
