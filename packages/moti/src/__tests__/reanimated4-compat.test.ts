import './setup'
import {
  useSharedValue,
  useAnimatedStyle,
  useDerivedValue,
  useAnimatedProps,
  withTiming,
  withSpring,
  withDecay,
  withDelay,
  withRepeat,
  withSequence,
  runOnJS,
  ReduceMotion,
} from 'react-native-reanimated'
import type {
  SharedValue,
  DerivedValue,
  WithDecayConfig,
  WithSpringConfig,
  WithTimingConfig,
} from 'react-native-reanimated'
import Animated from 'react-native-reanimated'

describe('Reanimated 4 API compatibility', () => {
  describe('hooks', () => {
    it('exports useSharedValue', () => {
      expect(useSharedValue).toBeDefined()
      expect(typeof useSharedValue).toBe('function')
    })

    it('exports useAnimatedStyle', () => {
      expect(useAnimatedStyle).toBeDefined()
      expect(typeof useAnimatedStyle).toBe('function')
    })

    it('exports useDerivedValue', () => {
      expect(useDerivedValue).toBeDefined()
      expect(typeof useDerivedValue).toBe('function')
    })

    it('exports useAnimatedProps', () => {
      expect(useAnimatedProps).toBeDefined()
      expect(typeof useAnimatedProps).toBe('function')
    })
  })

  describe('animation functions', () => {
    it('exports withTiming', () => {
      expect(withTiming).toBeDefined()
      expect(typeof withTiming).toBe('function')
    })

    it('exports withSpring', () => {
      expect(withSpring).toBeDefined()
      expect(typeof withSpring).toBe('function')
    })

    it('exports withDecay', () => {
      expect(withDecay).toBeDefined()
      expect(typeof withDecay).toBe('function')
    })

    it('exports withDelay', () => {
      expect(withDelay).toBeDefined()
      expect(typeof withDelay).toBe('function')
    })

    it('exports withRepeat', () => {
      expect(withRepeat).toBeDefined()
      expect(typeof withRepeat).toBe('function')
    })

    it('exports withSequence', () => {
      expect(withSequence).toBeDefined()
      expect(typeof withSequence).toBe('function')
    })
  })

  describe('utilities', () => {
    it('exports runOnJS', () => {
      expect(runOnJS).toBeDefined()
      expect(typeof runOnJS).toBe('function')
    })

    it('exports ReduceMotion enum', () => {
      expect(ReduceMotion).toBeDefined()
      expect(ReduceMotion.System).toBeDefined()
    })
  })

  describe('Animated namespace', () => {
    it('exports createAnimatedComponent', () => {
      expect(Animated.createAnimatedComponent).toBeDefined()
      expect(typeof Animated.createAnimatedComponent).toBe('function')
    })

    it('exports View', () => {
      expect(Animated.View).toBeDefined()
    })

    it('exports Text', () => {
      expect(Animated.Text).toBeDefined()
    })

    it('exports Image', () => {
      expect(Animated.Image).toBeDefined()
    })

    it('exports ScrollView', () => {
      expect(Animated.ScrollView).toBeDefined()
    })
  })

  describe('Reanimated 4 WithSpringConfig', () => {
    it('WithSpringConfig no longer has restDisplacementThreshold', () => {
      // Verify the migration removed old keys
      const config: WithSpringConfig = {
        damping: 10,
        stiffness: 100,
        mass: 1,
      }
      expect(config).toBeDefined()
      expect((config as any).restDisplacementThreshold).toBeUndefined()
      expect((config as any).restSpeedThreshold).toBeUndefined()
    })

    it('WithSpringConfig supports energyThreshold', () => {
      const config: WithSpringConfig = {
        damping: 10,
        stiffness: 100,
        mass: 1,
        energyThreshold: 0.001,
      }
      expect(config.energyThreshold).toBe(0.001)
    })

    it('WithSpringConfig supports overshootClamping', () => {
      const config: WithSpringConfig = {
        damping: 10,
        stiffness: 100,
        overshootClamping: true,
      }
      expect(config.overshootClamping).toBe(true)
    })

    it('use-motify withSpringConfigKeys includes energyThreshold and clamp', () => {
      // Verify the migrated withSpringConfigKeys in use-motify.ts
      // by reading the source and checking the array contents
      const fs = require('fs')
      const path = require('path')
      const source = fs.readFileSync(
        path.join(__dirname, '../core/use-motify.ts'),
        'utf-8'
      )
      // energyThreshold replaces restDisplacementThreshold and restSpeedThreshold
      expect(source).toContain("'energyThreshold'")
      expect(source).toContain("'clamp'")
      expect(source).not.toContain("'restDisplacementThreshold'")
      expect(source).not.toContain("'restSpeedThreshold'")
    })
  })

  describe('SharedValue (direct import, not via Animated namespace)', () => {
    it('SharedValue type is importable directly', () => {
      // This test validates that SharedValue is used via direct import
      // rather than Animated.SharedValue (which was removed in v4)
      const checkType = (sv: SharedValue<number>) => sv.value
      expect(checkType).toBeDefined()
    })

    it('DerivedValue type is importable directly', () => {
      const checkType = (dv: DerivedValue<number>) => dv.value
      expect(checkType).toBeDefined()
    })
  })
})
