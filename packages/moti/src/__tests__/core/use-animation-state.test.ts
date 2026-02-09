import '../setup'
import { renderHook, act } from '@testing-library/react-native'
import useAnimationState from '../../core/use-animator'

describe('useAnimationState', () => {
  const variants = {
    from: { opacity: 0 },
    to: { opacity: 1 },
    pressed: { opacity: 0.7 },
    hidden: { opacity: 0, scale: 0.9 },
  }

  it('auto-transitions to "to" variant on mount when both from and to exist', () => {
    const { result } = renderHook(() => useAnimationState(variants))
    expect(result.current).toBeDefined()
    // After mount, useEffect transitions from 'from' to 'to'
    expect(result.current.current).toBe('to')
  })

  it('has a stable reference', () => {
    const { result, rerender } = renderHook(() =>
      useAnimationState(variants)
    )
    const firstRef = result.current
    rerender({})
    expect(result.current).toBe(firstRef)
  })

  it('can transition to another state', () => {
    const { result } = renderHook(() => useAnimationState(variants))
    act(() => {
      result.current.transitionTo('pressed')
    })
    expect(result.current.current).toBe('pressed')
  })

  it('can transition using a function', () => {
    const { result } = renderHook(() => useAnimationState(variants))
    // After mount, current is 'to'
    act(() => {
      result.current.transitionTo((current) => {
        expect(current).toBe('to')
        return 'hidden'
      })
    })
    expect(result.current.current).toBe('hidden')
  })

  it('exposes __state shared value', () => {
    const { result } = renderHook(() => useAnimationState(variants))
    expect(result.current.__state).toBeDefined()
    // After mount, __state reflects the 'to' variant
    expect(result.current.__state.value).toEqual(variants.to)
  })

  it('updates __state when transitioning', () => {
    const { result } = renderHook(() => useAnimationState(variants))
    act(() => {
      result.current.transitionTo('pressed')
    })
    expect(result.current.__state.value).toEqual(variants.pressed)
  })

  it('supports custom from key', () => {
    const customVariants = {
      initial: { opacity: 0 },
      visible: { opacity: 1 },
    }
    const { result } = renderHook(() =>
      useAnimationState(customVariants, {
        from: 'initial' as keyof typeof customVariants,
        to: 'visible' as keyof typeof customVariants,
      })
    )
    // With custom from/to, it auto-transitions to 'visible' on mount
    expect(result.current.current).toBe('visible')
  })

  it('handles variants without from/to keys', () => {
    const stateVariants = {
      open: { opacity: 1, height: 100 },
      closed: { opacity: 0, height: 0 },
    }
    const { result } = renderHook(() =>
      useAnimationState(stateVariants, {
        from: 'closed' as any,
        to: undefined as any,
      })
    )
    expect(result.current.current).toBe('closed')
    act(() => {
      result.current.transitionTo('open' as any)
    })
    expect(result.current.current).toBe('open')
  })

  it('handles multiple transitions', () => {
    const { result } = renderHook(() => useAnimationState(variants))
    act(() => {
      result.current.transitionTo('pressed')
    })
    expect(result.current.current).toBe('pressed')

    act(() => {
      result.current.transitionTo('hidden')
    })
    expect(result.current.current).toBe('hidden')

    act(() => {
      result.current.transitionTo('from')
    })
    expect(result.current.current).toBe('from')
  })

  it('transitions back and forth', () => {
    const { result } = renderHook(() => useAnimationState(variants))
    act(() => { result.current.transitionTo('from') })
    expect(result.current.current).toBe('from')

    act(() => { result.current.transitionTo('to') })
    expect(result.current.current).toBe('to')

    act(() => { result.current.transitionTo('from') })
    expect(result.current.current).toBe('from')
  })
})
