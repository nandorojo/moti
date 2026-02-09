/**
 * These tests verify that the Reanimated 4 migration actually works
 * by checking that Reanimated APIs are called correctly with the right
 * arguments, and that the computed animated styles are correct.
 *
 * Unlike shallow "toBeDefined()" tests, these verify actual behavior.
 */
import '../setup'
import { renderHook, act } from '@testing-library/react-native'
import { useMotify } from '../../core/use-motify'

// Get references to the mocked reanimated functions so we can spy on them
const reanimated = require('react-native-reanimated')

describe('Reanimated 4 integration: withClamp', () => {
  let withClampSpy: jest.SpyInstance

  beforeEach(() => {
    withClampSpy = jest.spyOn(reanimated, 'withClamp')
  })

  afterEach(() => {
    withClampSpy.mockRestore()
  })

  it('calls withClamp when clampMin and clampMax are set', () => {
    renderHook(() =>
      useMotify({
        from: { opacity: 0 } as any,
        animate: { opacity: 1 } as any,
        transition: { type: 'spring', clampMin: 0, clampMax: 1 },
      })
    )
    expect(withClampSpy).toHaveBeenCalled()
    const [clampConfig] = withClampSpy.mock.calls[0]
    expect(clampConfig).toEqual({ min: 0, max: 1 })
  })

  it('calls withClamp with only clampMin', () => {
    renderHook(() =>
      useMotify({
        from: { opacity: 0 } as any,
        animate: { opacity: 1 } as any,
        transition: { type: 'timing', clampMin: 0 },
      })
    )
    expect(withClampSpy).toHaveBeenCalled()
    const [clampConfig] = withClampSpy.mock.calls[0]
    expect(clampConfig.min).toBe(0)
    expect(clampConfig.max).toBeUndefined()
  })

  it('calls withClamp with only clampMax', () => {
    renderHook(() =>
      useMotify({
        from: { opacity: 0 } as any,
        animate: { opacity: 1 } as any,
        transition: { type: 'spring', clampMax: 1 },
      })
    )
    expect(withClampSpy).toHaveBeenCalled()
    const [clampConfig] = withClampSpy.mock.calls[0]
    expect(clampConfig.min).toBeUndefined()
    expect(clampConfig.max).toBe(1)
  })

  it('does NOT call withClamp when no clamp config is set', () => {
    renderHook(() =>
      useMotify({
        from: { opacity: 0 } as any,
        animate: { opacity: 1 } as any,
        transition: { type: 'spring' },
      })
    )
    expect(withClampSpy).not.toHaveBeenCalled()
  })

  it('applies withClamp to transform animations', () => {
    renderHook(() =>
      useMotify({
        from: { translateX: 0 } as any,
        animate: { translateX: 100 } as any,
        transition: { type: 'spring', clampMin: 0, clampMax: 100 },
      })
    )
    expect(withClampSpy).toHaveBeenCalled()
    const [clampConfig] = withClampSpy.mock.calls[0]
    expect(clampConfig).toEqual({ min: 0, max: 100 })
  })
})

describe('Reanimated 4 integration: spring config', () => {
  let withSpringSpy: jest.SpyInstance

  beforeEach(() => {
    withSpringSpy = jest.spyOn(reanimated, 'withSpring')
  })

  afterEach(() => {
    withSpringSpy.mockRestore()
  })

  it('passes energyThreshold to withSpring (Reanimated 4 API)', () => {
    renderHook(() =>
      useMotify({
        from: { opacity: 0 } as any,
        animate: { opacity: 1 } as any,
        transition: {
          type: 'spring',
          energyThreshold: 6e-9,
          stiffness: 900,
          damping: 120,
          mass: 4,
        },
      })
    )
    expect(withSpringSpy).toHaveBeenCalled()
    const [, springConfig] = withSpringSpy.mock.calls[0]
    expect(springConfig.energyThreshold).toBe(6e-9)
    expect(springConfig.stiffness).toBe(900)
    expect(springConfig.damping).toBe(120)
    expect(springConfig.mass).toBe(4)
  })

  it('does NOT pass restDisplacementThreshold (removed in Reanimated 4)', () => {
    renderHook(() =>
      useMotify({
        from: { opacity: 0 } as any,
        animate: { opacity: 1 } as any,
        transition: { type: 'spring', stiffness: 100, damping: 10 },
      })
    )
    expect(withSpringSpy).toHaveBeenCalled()
    const [, springConfig] = withSpringSpy.mock.calls[0]
    expect(springConfig).not.toHaveProperty('restDisplacementThreshold')
    expect(springConfig).not.toHaveProperty('restSpeedThreshold')
  })

  it('passes overshootClamping to withSpring', () => {
    renderHook(() =>
      useMotify({
        from: { opacity: 0 } as any,
        animate: { opacity: 1 } as any,
        transition: { type: 'spring', overshootClamping: true },
      })
    )
    expect(withSpringSpy).toHaveBeenCalled()
    const [, springConfig] = withSpringSpy.mock.calls[0]
    expect(springConfig.overshootClamping).toBe(true)
  })

  it('passes dampingRatio to withSpring (Reanimated 4 API)', () => {
    renderHook(() =>
      useMotify({
        from: { opacity: 0 } as any,
        animate: { opacity: 1 } as any,
        transition: { type: 'spring', dampingRatio: 0.5 } as any,
      })
    )
    expect(withSpringSpy).toHaveBeenCalled()
    const [, springConfig] = withSpringSpy.mock.calls[0]
    expect(springConfig.dampingRatio).toBe(0.5)
  })

  it('uses spring by default for non-color, non-opacity props', () => {
    renderHook(() =>
      useMotify({
        from: { width: 0 } as any,
        animate: { width: 100 } as any,
      })
    )
    expect(withSpringSpy).toHaveBeenCalled()
  })
})

describe('Reanimated 4 integration: timing config', () => {
  let withTimingSpy: jest.SpyInstance

  beforeEach(() => {
    withTimingSpy = jest.spyOn(reanimated, 'withTiming')
  })

  afterEach(() => {
    withTimingSpy.mockRestore()
  })

  it('uses timing by default for opacity', () => {
    renderHook(() =>
      useMotify({
        from: { opacity: 0 } as any,
        animate: { opacity: 1 } as any,
      })
    )
    expect(withTimingSpy).toHaveBeenCalled()
  })

  it('uses timing by default for color properties', () => {
    renderHook(() =>
      useMotify({
        from: { backgroundColor: '#000' } as any,
        animate: { backgroundColor: '#fff' } as any,
      })
    )
    expect(withTimingSpy).toHaveBeenCalled()
  })

  it('passes duration to withTiming', () => {
    renderHook(() =>
      useMotify({
        from: { opacity: 0 } as any,
        animate: { opacity: 1 } as any,
        transition: { type: 'timing', duration: 500 },
      })
    )
    expect(withTimingSpy).toHaveBeenCalled()
    const [, config] = withTimingSpy.mock.calls[0]
    expect(config.duration).toBe(500)
  })
})

describe('Reanimated 4 integration: decay config', () => {
  let withDecaySpy: jest.SpyInstance

  beforeEach(() => {
    withDecaySpy = jest.spyOn(reanimated, 'withDecay')
  })

  afterEach(() => {
    withDecaySpy.mockRestore()
  })

  it('uses withDecay when type is decay', () => {
    renderHook(() =>
      useMotify({
        animate: { opacity: 1 } as any,
        transition: { type: 'decay' },
      })
    )
    expect(withDecaySpy).toHaveBeenCalled()
  })
})

describe('Reanimated 4 integration: animated style output', () => {
  it('produces animated style with from values on initial render', () => {
    // When from is set, the initial render should show the from values
    // (the animation to the target hasn't "run" yet in real Reanimated)
    const { result } = renderHook(() =>
      useMotify({
        from: { opacity: 0 } as any,
        animate: { opacity: 1 } as any,
      })
    )
    const style = result.current.style
    expect(style).toBeDefined()
    // On initial mount with from, isMounted is false so from values are used
    expect(typeof style.opacity).toBe('number')
  })

  it('produces animated style with animate values when no from is given', () => {
    const { result } = renderHook(() =>
      useMotify({
        animate: { width: 200 } as any,
      })
    )
    const style = result.current.style
    expect(style.width).toBe(200)
  })

  it('produces transform array with correct keys', () => {
    const { result } = renderHook(() =>
      useMotify({
        animate: { translateX: 100, scale: 1.5 } as any,
      })
    )
    const style = result.current.style
    expect(style.transform).toBeDefined()
    expect(Array.isArray(style.transform)).toBe(true)
    // Each transform is a separate object in the array
    const translateX = style.transform.find(
      (t: any) => t.translateX !== undefined
    )
    const scale = style.transform.find((t: any) => t.scale !== undefined)
    expect(translateX).toEqual({ translateX: 100 })
    expect(scale).toEqual({ scale: 1.5 })
  })

  it('does not include empty transform array', () => {
    const { result } = renderHook(() =>
      useMotify({
        from: { opacity: 0 } as any,
        animate: { opacity: 1 } as any,
      })
    )
    const style = result.current.style
    // When no transforms are used, the transform array should be removed
    expect(style.transform).toBeUndefined()
  })

  it('produces correct style when no from is provided', () => {
    const { result } = renderHook(() =>
      useMotify({
        animate: { opacity: 0.5, width: 100 } as any,
      })
    )
    const style = result.current.style
    expect(style.opacity).toBe(0.5)
    expect(style.width).toBe(100)
  })
})

describe('Reanimated 4 integration: onDidAnimate callback', () => {
  it('fires onDidAnimate when animation completes', () => {
    const onDidAnimate = jest.fn()
    renderHook(() =>
      useMotify({
        from: { opacity: 0 } as any,
        animate: { opacity: 1 } as any,
        onDidAnimate,
      })
    )
    // The mock withTiming calls callback immediately with (true),
    // which triggers reanimatedOnDidAnimate -> onDidAnimate
    expect(onDidAnimate).toHaveBeenCalled()
    const [key, completed] = onDidAnimate.mock.calls[0]
    expect(key).toBe('opacity')
    expect(completed).toBe(true)
  })

  it('fires onDidAnimate for each animated property', () => {
    const onDidAnimate = jest.fn()
    renderHook(() =>
      useMotify({
        from: { opacity: 0, width: 0 } as any,
        animate: { opacity: 1, width: 100 } as any,
        onDidAnimate,
      })
    )
    // Should be called once for opacity and once for width
    expect(onDidAnimate.mock.calls.length).toBeGreaterThanOrEqual(2)
    const keys = onDidAnimate.mock.calls.map(
      ([key]: [string]) => key
    )
    expect(keys).toContain('opacity')
    expect(keys).toContain('width')
  })
})

describe('Reanimated 4 integration: delay and repeat', () => {
  let withDelaySpy: jest.SpyInstance
  let withRepeatSpy: jest.SpyInstance

  beforeEach(() => {
    withDelaySpy = jest.spyOn(reanimated, 'withDelay')
    withRepeatSpy = jest.spyOn(reanimated, 'withRepeat')
  })

  afterEach(() => {
    withDelaySpy.mockRestore()
    withRepeatSpy.mockRestore()
  })

  it('calls withDelay when delay is specified', () => {
    renderHook(() =>
      useMotify({
        from: { opacity: 0 } as any,
        animate: { opacity: 1 } as any,
        delay: 500,
      })
    )
    expect(withDelaySpy).toHaveBeenCalled()
    const [delayMs] = withDelaySpy.mock.calls[0]
    expect(delayMs).toBe(500)
  })

  it('calls withRepeat when loop is true', () => {
    renderHook(() =>
      useMotify({
        from: { opacity: 0 } as any,
        animate: { opacity: 1 } as any,
        transition: { loop: true },
      })
    )
    expect(withRepeatSpy).toHaveBeenCalled()
    const [, repeatCount] = withRepeatSpy.mock.calls[0]
    expect(repeatCount).toBe(-1) // infinite loop
  })

  it('calls withRepeat with correct count', () => {
    renderHook(() =>
      useMotify({
        from: { opacity: 0 } as any,
        animate: { opacity: 1 } as any,
        transition: { repeat: 3 },
      })
    )
    expect(withRepeatSpy).toHaveBeenCalled()
    const [, repeatCount, repeatReverse] = withRepeatSpy.mock.calls[0]
    expect(repeatCount).toBe(3)
    expect(repeatReverse).toBe(true) // default
  })

  it('passes repeatReverse=false when specified', () => {
    renderHook(() =>
      useMotify({
        from: { opacity: 0 } as any,
        animate: { opacity: 1 } as any,
        transition: { repeat: 2, repeatReverse: false },
      })
    )
    expect(withRepeatSpy).toHaveBeenCalled()
    const [, , repeatReverse] = withRepeatSpy.mock.calls[0]
    expect(repeatReverse).toBe(false)
  })

  it('does NOT call withRepeat when no repeat/loop is set', () => {
    renderHook(() =>
      useMotify({
        from: { opacity: 0 } as any,
        animate: { opacity: 1 } as any,
      })
    )
    expect(withRepeatSpy).not.toHaveBeenCalled()
  })
})

describe('Reanimated 4 integration: per-property transition', () => {
  let withTimingSpy: jest.SpyInstance
  let withSpringSpy: jest.SpyInstance

  beforeEach(() => {
    withTimingSpy = jest.spyOn(reanimated, 'withTiming')
    withSpringSpy = jest.spyOn(reanimated, 'withSpring')
  })

  afterEach(() => {
    withTimingSpy.mockRestore()
    withSpringSpy.mockRestore()
  })

  it('allows different transition types per property', () => {
    renderHook(() =>
      useMotify({
        from: { opacity: 0, width: 0 } as any,
        animate: { opacity: 1, width: 100 } as any,
        transition: {
          opacity: { type: 'timing', duration: 300 },
          width: { type: 'spring', stiffness: 200 },
        } as any,
      })
    )
    // opacity should use timing
    expect(withTimingSpy).toHaveBeenCalled()
    // width should use spring
    expect(withSpringSpy).toHaveBeenCalled()
  })
})

describe('Reanimated 4 integration: sequence animations', () => {
  let withSequenceSpy: jest.SpyInstance

  beforeEach(() => {
    withSequenceSpy = jest.spyOn(reanimated, 'withSequence')
  })

  afterEach(() => {
    withSequenceSpy.mockRestore()
  })

  it('creates sequence animation from array values', () => {
    renderHook(() =>
      useMotify({
        animate: { opacity: [0, 0.5, 1] } as any,
      })
    )
    expect(withSequenceSpy).toHaveBeenCalled()
  })
})
