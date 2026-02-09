/**
 * Strict Reanimated 4 Migration Validation Tests
 *
 * These tests perform deep source-level verification that the moti codebase
 * has been correctly migrated from Reanimated 3 to Reanimated 4.
 *
 * IMPORTANT: These tests are intentionally strict. They read source files
 * directly and verify exact patterns to catch any regression or incomplete
 * migration. Every Reanimated 3 -> 4 breaking change must be covered here.
 */
import './setup'
import * as fs from 'fs'
import * as path from 'path'
import React from 'react'
import { View } from 'react-native'
import { render } from '@testing-library/react-native'
import { renderHook } from '@testing-library/react-native'
import * as Moti from '../index'
import { useMotify } from '../core/use-motify'
import { motify } from '../core'
import type { TransitionConfig } from '../core/types'

// Helper: Read a source file relative to the src directory
const readSrc = (relativePath: string) =>
  fs.readFileSync(path.join(__dirname, '..', relativePath), 'utf-8')

// ============================================================
// Section 1: Source-level migration verification
// ============================================================
describe('[STRICT] Source-level Reanimated 3→4 migration verification', () => {
  describe('Removed Reanimated 3 APIs must not appear anywhere in source', () => {
    const sourceFiles = [
      'core/use-motify.ts',
      'core/motify.tsx',
      'core/types.ts',
      'core/use-animator/index.ts',
      'core/use-dynamic-animation/index.ts',
      'core/index.ts',
      'interactions/pressable/pressable.tsx',
      'interactions/pressable/context.tsx',
      'interactions/pressable/types.ts',
      'interactions/pressable/use-pressable.ts',
      'interactions/pressable/use-pressables.ts',
      'interactions/pressable/use-moti-pressable-animated-props.ts',
      'interactions/pressable/use-moti-pressable-interpolate.ts',
      'interactions/pressable/use-moti-pressable-transition.ts',
      'interactions/pressable/hoverable-context.tsx',
      'skeleton/skeleton-new.tsx',
      'svg/motify-svg.tsx',
    ]

    it.each(sourceFiles)(
      '%s must not reference restDisplacementThreshold',
      (file) => {
        const source = readSrc(file)
        expect(source).not.toContain('restDisplacementThreshold')
      }
    )

    it.each(sourceFiles)(
      '%s must not reference restSpeedThreshold',
      (file) => {
        const source = readSrc(file)
        expect(source).not.toContain('restSpeedThreshold')
      }
    )

    it.each(sourceFiles)(
      '%s must not use Animated.SharedValue (removed in v4)',
      (file) => {
        const source = readSrc(file)
        expect(source).not.toMatch(/Animated\.SharedValue/)
      }
    )
  })

  describe('Reanimated 4 spring config migration in use-motify.ts', () => {
    const source = readSrc('core/use-motify.ts')

    it('must include energyThreshold in withSpringConfigKeys', () => {
      // Extract the withSpringConfigKeys array from source
      const match = source.match(
        /const withSpringConfigKeys[^=]*=\s*\[([\s\S]*?)\]/
      )
      expect(match).not.toBeNull()
      const keys = match![1]
      expect(keys).toContain("'energyThreshold'")
    })

    it('must include clamp in withSpringConfigKeys', () => {
      const match = source.match(
        /const withSpringConfigKeys[^=]*=\s*\[([\s\S]*?)\]/
      )
      expect(match).not.toBeNull()
      const keys = match![1]
      expect(keys).toContain("'clamp'")
    })

    it('must include dampingRatio in withSpringConfigKeys', () => {
      const match = source.match(
        /const withSpringConfigKeys[^=]*=\s*\[([\s\S]*?)\]/
      )
      expect(match).not.toBeNull()
      const keys = match![1]
      expect(keys).toContain("'dampingRatio'")
    })

    it('must NOT include restDisplacementThreshold in withSpringConfigKeys', () => {
      const match = source.match(
        /const withSpringConfigKeys[^=]*=\s*\[([\s\S]*?)\]/
      )
      expect(match).not.toBeNull()
      const keys = match![1]
      expect(keys).not.toContain('restDisplacementThreshold')
    })

    it('must NOT include restSpeedThreshold in withSpringConfigKeys', () => {
      const match = source.match(
        /const withSpringConfigKeys[^=]*=\s*\[([\s\S]*?)\]/
      )
      expect(match).not.toBeNull()
      const keys = match![1]
      expect(keys).not.toContain('restSpeedThreshold')
    })

    it('withSpringConfigKeys must have exactly 10 keys', () => {
      const match = source.match(
        /const withSpringConfigKeys[^=]*=\s*\[([\s\S]*?)\]/
      )
      expect(match).not.toBeNull()
      const keys = match![1].match(/'[a-zA-Z]+'/g)
      expect(keys).not.toBeNull()
      expect(keys!.length).toBe(10)
      const expectedKeys = [
        "'stiffness'",
        "'overshootClamping'",
        "'energyThreshold'",
        "'velocity'",
        "'reduceMotion'",
        "'mass'",
        "'damping'",
        "'duration'",
        "'dampingRatio'",
        "'clamp'",
      ]
      expect(keys!.sort()).toEqual(expectedKeys.sort())
    })

    it('must import withClamp from react-native-reanimated', () => {
      expect(source).toContain('withClamp')
      // Verify it's in an import statement
      const importMatch = source.match(
        /import\s*\{[\s\S]*?withClamp[\s\S]*?\}\s*from\s*'react-native-reanimated'/
      )
      expect(importMatch).not.toBeNull()
    })

    it('animationConfig must return shouldClamp, clampMin, clampMax', () => {
      expect(source).toContain('shouldClamp')
      expect(source).toContain('clampMin')
      expect(source).toContain('clampMax')
      // Verify they're in the return statement of animationConfig
      const returnMatch = source.match(
        /return\s*\{[\s\S]*?shouldClamp[\s\S]*?clampMin[\s\S]*?clampMax[\s\S]*?\}/
      )
      expect(returnMatch).not.toBeNull()
    })

    it('must apply withClamp to regular animations', () => {
      // Verify withClamp is used with the shouldClamp check
      expect(source).toMatch(/if\s*\(shouldClamp\)\s*\{[\s\S]*?withClamp/)
    })

    it('must apply withClamp to transform animations', () => {
      expect(source).toMatch(
        /if\s*\(transformShouldClamp\)\s*\{[\s\S]*?withClamp/
      )
    })
  })

  describe('Keyframe import in motify.tsx', () => {
    const source = readSrc('core/motify.tsx')

    it('must import Keyframe from react-native-reanimated', () => {
      const importMatch = source.match(
        /import\s+[\s\S]*?Keyframe[\s\S]*?from\s+'react-native-reanimated'/
      )
      expect(importMatch).not.toBeNull()
    })

    it('must use Keyframe in entering prop type', () => {
      expect(source).toMatch(/entering\?[\s\S]*?Keyframe/)
    })

    it('must use Keyframe in exiting prop type', () => {
      expect(source).toMatch(/exiting\?[\s\S]*?Keyframe/)
    })

    it('must import BaseAnimationBuilder', () => {
      expect(source).toContain('BaseAnimationBuilder')
    })

    it('must import EntryExitAnimationFunction', () => {
      expect(source).toContain('EntryExitAnimationFunction')
    })

    it('must import LayoutAnimationFunction', () => {
      expect(source).toContain('LayoutAnimationFunction')
    })
  })

  describe('SharedValue import patterns (v4 requires direct import)', () => {
    const filesUsingSharedValue = [
      'core/types.ts',
      'interactions/pressable/context.tsx',
      'interactions/pressable/types.ts',
      'interactions/pressable/use-moti-pressable-transition.ts',
      'interactions/pressable/use-moti-pressable-interpolate.ts',
      'interactions/pressable/hoverable-context.tsx',
      'skeleton/skeleton-new.tsx',
    ]

    it.each(filesUsingSharedValue)(
      '%s imports SharedValue directly (not via Animated namespace)',
      (file) => {
        const source = readSrc(file)
        if (source.includes('SharedValue')) {
          // Must be a direct import, not Animated.SharedValue
          expect(source).not.toMatch(/Animated\.SharedValue/)
          expect(source).toMatch(
            /import\s+(?:type\s+)?\{[\s\S]*?SharedValue[\s\S]*?\}\s+from\s+'react-native-reanimated'/
          )
        }
      }
    )
  })

  describe('colorKeys consistency with isColor worklet', () => {
    const colorKeysSource = readSrc('core/constants/color-keys.ts')
    const useMotifySource = readSrc('core/use-motify.ts')

    it('colorKeys must include shadowColor', () => {
      expect(colorKeysSource).toContain("'shadowColor'")
    })

    it('isColor worklet must recognize shadowColor', () => {
      expect(useMotifySource).toMatch(/shadowColor:\s*true/)
    })

    it('colorKeys array must match all keys in isColor worklet', () => {
      // Extract keys from colorKeys array
      const colorKeysMatch = colorKeysSource.match(
        /colorKeys\s*=\s*\[([\s\S]*?)\]/
      )
      expect(colorKeysMatch).not.toBeNull()
      const exportedKeys = colorKeysMatch![1]
        .match(/'([^']+)'/g)!
        .map((k) => k.replace(/'/g, ''))
        .sort()

      // Extract keys from isColor worklet
      const isColorMatch = useMotifySource.match(
        /const isColor[\s\S]*?const keys[^=]*=\s*\{([\s\S]*?)\}/
      )
      expect(isColorMatch).not.toBeNull()
      const workletKeys = isColorMatch![1]
        .match(/(\w+):\s*true/g)!
        .map((k) => k.replace(/:\s*true/, ''))
        .sort()

      // Every key in the worklet should be in colorKeys
      for (const key of workletKeys) {
        expect(exportedKeys).toContain(key)
      }
    })
  })
})

// ============================================================
// Section 2: Public API export verification
// ============================================================
describe('[STRICT] Moti public API exports for Reanimated 4', () => {
  it('must export useReducedMotion', () => {
    expect(Moti.useReducedMotion).toBeDefined()
    expect(typeof Moti.useReducedMotion).toBe('function')
  })

  it('useReducedMotion must return a boolean', () => {
    // The mock returns false
    const { result } = renderHook(() => Moti.useReducedMotion())
    expect(typeof result.current).toBe('boolean')
  })

  it('must export motify', () => {
    expect(Moti.motify).toBeDefined()
    expect(typeof Moti.motify).toBe('function')
  })

  it('must export useAnimationState', () => {
    expect(Moti.useAnimationState).toBeDefined()
    expect(typeof Moti.useAnimationState).toBe('function')
  })

  it('must export useDynamicAnimation', () => {
    expect(Moti.useDynamicAnimation).toBeDefined()
    expect(typeof Moti.useDynamicAnimation).toBe('function')
  })

  it('must export useMotify', () => {
    expect(Moti.useMotify).toBeDefined()
    expect(typeof Moti.useMotify).toBe('function')
  })

  it('must export colorKeys with shadowColor', () => {
    expect(Moti.colorKeys).toBeDefined()
    expect(Array.isArray(Moti.colorKeys)).toBe(true)
    expect(Moti.colorKeys).toContain('shadowColor')
    expect(Moti.colorKeys).toContain('backgroundColor')
    expect(Moti.colorKeys).toContain('color')
  })

  it('must export all component aliases', () => {
    expect(Moti.View).toBeDefined()
    expect(Moti.MotiView).toBeDefined()
    expect(Moti.Text).toBeDefined()
    expect(Moti.MotiText).toBeDefined()
    expect(Moti.Image).toBeDefined()
    expect(Moti.MotiImage).toBeDefined()
    expect(Moti.ScrollView).toBeDefined()
    expect(Moti.MotiScrollView).toBeDefined()
    expect(Moti.SafeAreaView).toBeDefined()
    expect(Moti.MotiSafeAreaView).toBeDefined()
    expect(Moti.MotiProgressBar).toBeDefined()

    expect(Moti.View).toBe(Moti.MotiView)
    expect(Moti.Text).toBe(Moti.MotiText)
    expect(Moti.Image).toBe(Moti.MotiImage)
  })
})

// ============================================================
// Section 3: TransitionConfig type validation
// ============================================================
describe('[STRICT] TransitionConfig type shape for Reanimated 4', () => {
  const typesSource = readSrc('core/types.ts')

  it('TransitionConfigWithoutRepeats must include clampMin', () => {
    expect(typesSource).toContain('clampMin?: number')
  })

  it('TransitionConfigWithoutRepeats must include clampMax', () => {
    expect(typesSource).toContain('clampMax?: number')
  })

  it('TransitionConfigWithoutRepeats must include delay', () => {
    expect(typesSource).toContain('delay?: number')
  })

  it('TransitionConfig must support spring type', () => {
    expect(typesSource).toContain("type?: 'spring'")
  })

  it('TransitionConfig must support timing type', () => {
    expect(typesSource).toContain("type: 'timing'")
  })

  it('TransitionConfig must support decay type', () => {
    expect(typesSource).toContain("type: 'decay'")
  })

  it('TransitionConfig must support no-animation type', () => {
    expect(typesSource).toContain("type: 'no-animation'")
  })

  it('must use WithSpringConfig from reanimated (not custom)', () => {
    expect(typesSource).toMatch(
      /import\s+type\s*\{[\s\S]*?WithSpringConfig[\s\S]*?\}\s*from\s*'react-native-reanimated'/
    )
  })

  it('must use WithTimingConfig from reanimated (not custom)', () => {
    expect(typesSource).toMatch(
      /import\s+type\s*\{[\s\S]*?WithTimingConfig[\s\S]*?\}\s*from\s*'react-native-reanimated'/
    )
  })

  it('must use WithDecayConfig from reanimated (not custom)', () => {
    expect(typesSource).toMatch(
      /import\s+type\s*\{[\s\S]*?WithDecayConfig[\s\S]*?\}\s*from\s*'react-native-reanimated'/
    )
  })

  it('OrDerivedValue type must handle Reanimated 4 DerivedValue contravariance', () => {
    // Reanimated 4's DerivedValue has a deprecated set method causing contravariance issues
    // The type must use Readonly<Omit<SharedValue<T>, 'set'>> to workaround
    expect(typesSource).toMatch(
      /type OrDerivedValue.*=.*DerivedValue.*Readonly.*Omit.*SharedValue.*'set'/
    )
  })
})

// ============================================================
// Section 4: withClamp integration tests
// ============================================================
describe('[STRICT] withClamp integration with useMotify', () => {
  it('renders with clampMin and clampMax transition config', () => {
    const MotiView = motify(View)()
    const { toJSON } = render(
      <MotiView
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          type: 'spring',
          clampMin: 0,
          clampMax: 1,
        }}
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with only clampMin', () => {
    const MotiView = motify(View)()
    const { toJSON } = render(
      <MotiView
        from={{ translateX: 0 } as any}
        animate={{ translateX: 100 } as any}
        transition={{
          type: 'spring',
          clampMin: 0,
        }}
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with only clampMax', () => {
    const MotiView = motify(View)()
    const { toJSON } = render(
      <MotiView
        from={{ translateY: 0 } as any}
        animate={{ translateY: 200 } as any}
        transition={{
          type: 'timing',
          clampMax: 200,
        }}
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with clamp and per-style transition', () => {
    const MotiView = motify(View)()
    const { toJSON } = render(
      <MotiView
        from={{ opacity: 0, scale: 0.5 } as any}
        animate={{ opacity: 1, scale: 1 } as any}
        transition={{
          type: 'spring',
          opacity: {
            type: 'timing',
            duration: 300,
            clampMin: 0,
            clampMax: 1,
          },
        } as any}
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('useMotify accepts clampMin/clampMax without error', () => {
    const { result } = renderHook(() =>
      useMotify({
        animate: { opacity: 1 } as any,
        from: { opacity: 0 } as any,
        transition: {
          type: 'spring',
          clampMin: 0,
          clampMax: 1,
        },
      })
    )
    expect(result.current).toBeDefined()
    expect(result.current.style).toBeDefined()
  })
})

// ============================================================
// Section 5: Reanimated 4 new spring defaults awareness
// ============================================================
describe('[STRICT] Reanimated 4 spring default config awareness', () => {
  it('useMotify with spring transition accepts new v4 config keys', () => {
    const { result } = renderHook(() =>
      useMotify({
        animate: { opacity: 1 } as any,
        transition: {
          type: 'spring',
          stiffness: 900,
          damping: 120,
          mass: 4,
          energyThreshold: 6e-9,
          overshootClamping: false,
        },
      })
    )
    expect(result.current.style).toBeDefined()
  })

  it('useMotify with dampingRatio spring config', () => {
    const { result } = renderHook(() =>
      useMotify({
        animate: { opacity: 1 } as any,
        transition: {
          type: 'spring',
          dampingRatio: 0.5,
          duration: 550,
        } as any,
      })
    )
    expect(result.current.style).toBeDefined()
  })

  it('useMotify with energyThreshold per-property', () => {
    const { result } = renderHook(() =>
      useMotify({
        animate: { opacity: 1, scale: 1.5 } as any,
        transition: {
          type: 'spring',
          opacity: {
            type: 'spring',
            energyThreshold: 1e-6,
          },
        } as any,
      })
    )
    expect(result.current.style).toBeDefined()
  })
})

// ============================================================
// Section 6: motify component rendering with Reanimated 4
// ============================================================
describe('[STRICT] motify component with Reanimated 4 features', () => {
  const MotiView = motify(View)()

  it('renders a basic animation', () => {
    const { toJSON } = render(
      <MotiView
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with ReduceMotion transition config', () => {
    const { toJSON } = render(
      <MotiView
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          type: 'timing',
          duration: 300,
          reduceMotion: 'system' as any,
        }}
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with all spring v4 config props', () => {
    const { toJSON } = render(
      <MotiView
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          type: 'spring',
          mass: 4,
          damping: 120,
          stiffness: 900,
          overshootClamping: false,
          energyThreshold: 6e-9,
          velocity: 0,
        }}
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with exit and exitTransition', () => {
    const { toJSON } = render(
      <MotiView
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        exitTransition={{ type: 'timing', duration: 200 }}
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with transform animations', () => {
    const { toJSON } = render(
      <MotiView
        from={{ translateX: -100, scale: 0.5 } as any}
        animate={{ translateX: 0, scale: 1 } as any}
        transition={{ type: 'spring', mass: 4 }}
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('sets displayName correctly', () => {
    expect(MotiView.displayName).toBe('Moti.View')
  })
})

// ============================================================
// Section 7: No stale Reanimated 3 patterns anywhere in codebase
// ============================================================
describe('[STRICT] No stale Reanimated 3 patterns in source files', () => {
  const allSourceFiles = [
    'core/use-motify.ts',
    'core/motify.tsx',
    'core/types.ts',
    'core/index.ts',
    'core/constants/color-keys.ts',
    'core/constants/index.ts',
    'core/constants/package-name.ts',
    'core/use-animator/index.ts',
    'core/use-dynamic-animation/index.ts',
    'interactions/pressable/pressable.tsx',
    'interactions/pressable/context.tsx',
    'interactions/pressable/types.ts',
    'interactions/pressable/use-pressable.ts',
    'interactions/pressable/use-pressables.ts',
    'interactions/pressable/use-moti-pressable-animated-props.ts',
    'interactions/pressable/use-moti-pressable-interpolate.ts',
    'interactions/pressable/use-moti-pressable-transition.ts',
    'interactions/pressable/hoverable-context.tsx',
    'skeleton/skeleton-new.tsx',
    'svg/motify-svg.tsx',
    'index.tsx',
  ]

  it.each(allSourceFiles)(
    '%s must not reference isReanimated3 (removed API)',
    (file) => {
      const source = readSrc(file)
      expect(source).not.toContain('isReanimated3')
    }
  )

  it.each(allSourceFiles)(
    '%s must not import from "react-native-reanimated/src" (internal path)',
    (file) => {
      const source = readSrc(file)
      expect(source).not.toContain("from 'react-native-reanimated/src")
      expect(source).not.toContain('from "react-native-reanimated/src')
    }
  )

  it('use-motify.ts must not import TransformsStyle from react-native', () => {
    const source = readSrc('core/use-motify.ts')
    expect(source).not.toContain('TransformsStyle')
  })

  // Read package.json once for all package metadata tests
  const pkg = require('../../package.json')

  it('package.json description references Reanimated 4', () => {
    expect(pkg.description).toContain('Reanimated 4')
    expect(pkg.description).not.toContain('Reanimated 2')
    expect(pkg.description).not.toContain('Reanimated 3')
  })

  it('package.json devDependencies uses reanimated ^4.0.0', () => {
    const reanimatedVersion = pkg.devDependencies['react-native-reanimated']
    expect(reanimatedVersion).toBeDefined()
    expect(reanimatedVersion).toMatch(/^\^4\./)
  })
})

// ============================================================
// Section 8: Improvements adopted from PR #389 (aleclarson)
// ============================================================
describe('[STRICT] Improvements from PR #389 cross-check', () => {
  const useMotifySource = readSrc('core/use-motify.ts')
  const typesSource = readSrc('core/types.ts')

  describe('Transforms type derived from ViewStyle', () => {
    it('Transforms type must be derived from ViewStyle transform', () => {
      // PR #389 improved this to derive from ViewStyle['transform'] instead of
      // individual imports like PerspectiveTransform, RotateTransform etc.
      expect(typesSource).toContain("ViewStyle['transform']")
    })

    it('must not import individual transform types from react-native', () => {
      expect(typesSource).not.toContain('PerspectiveTransform')
      expect(typesSource).not.toContain('RotateTransform')
      expect(typesSource).not.toContain('ScaleTransform')
      expect(typesSource).not.toContain('TranslateXTransform')
      expect(typesSource).not.toContain('SkewXTransform')
    })

    it('must export Mutable helper type used for Transforms', () => {
      expect(typesSource).toContain('type Mutable<T>')
    })
  })

  describe('isColor worklet type safety', () => {
    it('isColor keys must use Record<string, boolean> type annotation', () => {
      expect(useMotifySource).toMatch(
        /const keys:\s*Record<string,\s*boolean>\s*=/
      )
    })
  })

  describe('hasInlineOnDidAnimate type guard', () => {
    it('must define hasInlineOnDidAnimate helper function', () => {
      expect(useMotifySource).toContain('const hasInlineOnDidAnimate')
    })

    it('hasInlineOnDidAnimate must be a proper type guard', () => {
      // It should use type narrowing with 'value is' return type
      expect(useMotifySource).toMatch(
        /hasInlineOnDidAnimate[\s\S]*?:\s*value\s+is/
      )
    })

    it('must use hasInlineOnDidAnimate in the animation loop', () => {
      expect(useMotifySource).toContain('if (hasInlineOnDidAnimate(value))')
    })
  })

  describe('isTransform must include matrix', () => {
    it('isTransform must recognize matrix transform', () => {
      const transformsMatch = useMotifySource.match(
        /const isTransform[\s\S]*?const transforms[^=]*=\s*\{([\s\S]*?)\}/
      )
      expect(transformsMatch).not.toBeNull()
      expect(transformsMatch![1]).toContain('matrix')
    })
  })

  describe('decay config must include rubberBandEffect', () => {
    it('withDecay configKeys must include rubberBandEffect', () => {
      // PR #389 added rubberBandEffect as a new Reanimated 4 decay config option
      expect(useMotifySource).toContain("'rubberBandEffect'")
    })

    it('withDecay configKeys must not have duplicate velocityFactor', () => {
      // The original code had 'velocityFactor' listed twice in the decay config
      const count = (useMotifySource.match(/'velocityFactor'/g) || []).length
      expect(count).toBe(1)
    })
  })

  describe('final object must use proper Record type', () => {
    it('final must be typed as Record<string, any>', () => {
      expect(useMotifySource).toMatch(
        /const final:\s*Record<string,\s*any>\s*&\s*\{\s*transform\??\s*:\s*Transforms\[\]/
      )
    })
  })
})

// ============================================================
// Section 9: Example app configuration validation
// ============================================================
describe('[STRICT] Example apps must be updated for Reanimated 4', () => {
  // __dirname is packages/moti/src/__tests__, go up 4 levels to repo root
  const repoRoot = path.join(__dirname, '..', '..', '..', '..')

  it('examples/sample/package.json uses reanimated ^4.0.0', () => {
    const samplePkg = JSON.parse(
      fs.readFileSync(
        path.join(repoRoot, 'examples/sample/package.json'),
        'utf-8'
      )
    )
    const version = samplePkg.dependencies['react-native-reanimated']
    expect(version).toBeDefined()
    expect(version).toMatch(/\^4\./)
  })

  it('examples/with-next/package.json uses reanimated ^4.0.0', () => {
    const nextPkg = JSON.parse(
      fs.readFileSync(
        path.join(repoRoot, 'examples/with-next/package.json'),
        'utf-8'
      )
    )
    const version = nextPkg.dependencies['react-native-reanimated']
    expect(version).toBeDefined()
    expect(version).toMatch(/\^4\./)
  })

  it('examples/sample/package.json uses moti >=0.30.0', () => {
    const samplePkg = JSON.parse(
      fs.readFileSync(
        path.join(repoRoot, 'examples/sample/package.json'),
        'utf-8'
      )
    )
    const version = samplePkg.dependencies['moti']
    expect(version).toBeDefined()
    // Should be ^0.30.0 or higher
    expect(version).toMatch(/\^0\.3[0-9]/)
  })

  it('examples/sample source files must not use deprecated Reanimated 3 APIs', () => {
    const sampleSrcDir = path.join(repoRoot, 'examples/sample/src')
    const files = fs.readdirSync(sampleSrcDir).filter((f: string) =>
      f.endsWith('.tsx') || f.endsWith('.ts')
    )
    for (const file of files) {
      const source = fs.readFileSync(path.join(sampleSrcDir, file), 'utf-8')
      expect(source).not.toContain('Animated.SharedValue')
      expect(source).not.toContain('restDisplacementThreshold')
      expect(source).not.toContain('restSpeedThreshold')
      expect(source).not.toContain('isReanimated3')
    }
  })

  it('examples/with-next/App.tsx must not use deprecated Reanimated 3 APIs', () => {
    const source = fs.readFileSync(
      path.join(repoRoot, 'examples/with-next/App.tsx'),
      'utf-8'
    )
    expect(source).not.toContain('Animated.SharedValue')
    expect(source).not.toContain('restDisplacementThreshold')
    expect(source).not.toContain('restSpeedThreshold')
    expect(source).not.toContain('isReanimated3')
  })
})
