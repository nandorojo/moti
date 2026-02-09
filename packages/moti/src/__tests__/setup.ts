/* eslint-disable @typescript-eslint/no-empty-function */

const NOOP = () => {}
const ID = <T>(t: T) => t
const IMMEDIATE_CALLBACK_INVOCATION = <T>(callback: () => T) => callback()

jest.mock('react-native-reanimated', () => {
  const { View, Text, Image, Animated, processColor } = require('react-native')

  const ReduceMotion = {
    System: 'system',
    Always: 'always',
    Never: 'never',
  }

  // useSharedValue mock preserves mutable .value semantics for testing.
  // Note: This simplified mock does not trigger Reanimated's UI-thread
  // reactivity, but is sufficient for unit testing component behavior.
  const useSharedValue = (init: any) => {
    const ref = { value: init }
    return ref
  }

  return {
    __esModule: true,
    default: {
      View,
      Text,
      Image,
      ScrollView: Animated.ScrollView,
      FlatList: Animated.FlatList,
      createAnimatedComponent: (comp: any) => comp,
      addWhitelistedUIProps: NOOP,
      addWhitelistedNativeProps: NOOP,
    },
    useSharedValue,
    useAnimatedStyle: IMMEDIATE_CALLBACK_INVOCATION,
    useDerivedValue: (fn: () => any) => ({ value: fn() }),
    useAnimatedProps: IMMEDIATE_CALLBACK_INVOCATION,
    useAnimatedReaction: NOOP,
    useAnimatedRef: () => ({ current: null }),
    useAnimatedScrollHandler: () => NOOP,
    withTiming: (toValue: any, _config?: any, cb?: any) => {
      cb?.(true)
      return toValue
    },
    withSpring: (toValue: any, _config?: any, cb?: any) => {
      cb?.(true)
      return toValue
    },
    withDecay: (_config?: any, cb?: any) => {
      if (typeof cb === 'function') cb(true)
      return 0
    },
    withDelay: (_delay: number, anim: any) => anim,
    withRepeat: ID,
    withSequence: (...args: any[]) => args[0] ?? 0,
    withClamp: (_clampConfig: any, anim: any) => anim,
    cancelAnimation: NOOP,
    runOnJS: ID,
    runOnUI: ID,
    useReducedMotion: () => false,
    processColor,
    ReduceMotion,
    Easing: {
      linear: ID,
      ease: ID,
      quad: ID,
      cubic: ID,
      poly: ID,
      sin: ID,
      circle: ID,
      exp: ID,
      elastic: ID,
      back: ID,
      bounce: ID,
      bezier: () => ID,
      in: ID,
      out: ID,
      inOut: ID,
    },
    Extrapolation: {
      EXTEND: 'extend',
      CLAMP: 'clamp',
      IDENTITY: 'identity',
    },
    interpolate: NOOP,
    // Layout animation mocks
    BaseAnimationBuilder: class {
      static duration() { return this }
      static delay() { return this }
      static springify() { return this }
      static damping() { return this }
      static stiffness() { return this }
      static withInitialValues() { return this }
      static randomDelay() { return this }
      static withCallback() { return this }
      static reduceMotion() { return this }
      build() { return () => ({ initialValues: {}, animations: {} }) }
    },
    EntryExitAnimationFunction: undefined,
    LayoutAnimationFunction: undefined,
    Keyframe: class {
      duration() { return this }
      delay() { return this }
      withCallback() { return this }
      reduceMotion() { return this }
      build() { return () => ({ initialValues: {}, animations: {} }) }
    },
    FadeIn: { duration: () => ({ delay: () => ({}) }) },
    FadeOut: { duration: () => ({ delay: () => ({}) }) },
    Layout: { duration: () => ({}) },
    SensorType: { ROTATION: 3, ACCELEROMETER: 1, GYROSCOPE: 2, GRAVITY: 4, MAGNETIC_FIELD: 5 },
    IOSReferenceFrame: { Auto: 0, XArbitraryZVertical: 1, XMagneticNorthZVertical: 2, XTrueNorthZVertical: 3 },
    InterfaceOrientation: { PORTRAIT: 1, LANDSCAPE_LEFT: 2, LANDSCAPE_RIGHT: 3, PORTRAIT_UPSIDE_DOWN: 4 },
    KeyboardState: { UNKNOWN: 0, OPENING: 1, OPEN: 2, CLOSING: 3, CLOSED: 4 },
    isSharedValue: () => false,
    makeMutable: ID,
  }
})

jest.mock('framer-motion', () => {
  const React = require('react')
  return {
    AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
    PresenceContext: React.createContext(null),
    usePresence: () => [true, () => {}],
  }
})
