import { ViewStyle } from 'react-native'
import {
  SafeAreaView as RNSafeAreaView,
  type SafeAreaViewProps,
} from 'react-native-safe-area-context'

import { motify } from '../core'

export const SafeAreaView = motify<SafeAreaViewProps, any, ViewStyle>(
  RNSafeAreaView
)()
