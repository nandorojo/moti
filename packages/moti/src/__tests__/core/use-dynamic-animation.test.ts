import '../setup'
import { renderHook, act } from '@testing-library/react-native'
import useDynamicAnimation from '../../core/use-dynamic-animation'

describe('useDynamicAnimation', () => {
  it('initializes with provided state', () => {
    const { result } = renderHook(() =>
      useDynamicAnimation(() => ({ opacity: 0 }))
    )
    expect(result.current).toBeDefined()
    expect(result.current.current).toBeDefined()
  })

  it('initializes with default state when no initializer provided', () => {
    const { result } = renderHook(() => useDynamicAnimation())
    expect(result.current).toBeDefined()
    expect(result.current.current).toEqual({})
  })

  it('returns animateTo function', () => {
    const { result } = renderHook(() =>
      useDynamicAnimation(() => ({ opacity: 0 }))
    )
    expect(typeof result.current.animateTo).toBe('function')
  })

  it('returns __state shared value', () => {
    const { result } = renderHook(() =>
      useDynamicAnimation(() => ({ opacity: 0 }))
    )
    expect(result.current.__state).toBeDefined()
    expect(result.current.__state.value).toEqual({ opacity: 0 })
  })

  it('can animateTo with a new style object', () => {
    const { result } = renderHook(() =>
      useDynamicAnimation(() => ({ opacity: 0 }))
    )
    act(() => {
      result.current.animateTo({ opacity: 1 })
    })
    expect(result.current.__state.value).toEqual({ opacity: 1 })
  })

  it('can animateTo with a function', () => {
    const { result } = renderHook(() =>
      useDynamicAnimation(() => ({ opacity: 0, scale: 1 }))
    )
    act(() => {
      result.current.animateTo((current) => ({
        ...current,
        opacity: 1,
      }))
    })
    expect(result.current.__state.value).toEqual({ opacity: 1, scale: 1 })
  })

  it('has a stable reference across re-renders', () => {
    const { result, rerender } = renderHook(() =>
      useDynamicAnimation(() => ({ opacity: 0 }))
    )
    const firstRef = result.current
    rerender({})
    expect(result.current).toBe(firstRef)
  })

  it('only calls initializer once', () => {
    const initializer = jest.fn(() => ({ opacity: 0 }))
    const { rerender } = renderHook(() =>
      useDynamicAnimation(initializer)
    )
    rerender({})
    rerender({})
    expect(initializer).toHaveBeenCalledTimes(1)
  })

  it('can animate multiple properties', () => {
    const { result } = renderHook(() =>
      useDynamicAnimation(() => ({
        opacity: 0,
        translateX: 0,
        translateY: 0,
        scale: 1,
      }))
    )
    act(() => {
      result.current.animateTo({
        opacity: 1,
        translateX: 100,
        translateY: 50,
        scale: 1.5,
      })
    })
    expect(result.current.__state.value).toEqual({
      opacity: 1,
      translateX: 100,
      translateY: 50,
      scale: 1.5,
    })
  })

  it('supports sequential animateTo calls', () => {
    const { result } = renderHook(() =>
      useDynamicAnimation(() => ({ opacity: 0 }))
    )
    act(() => {
      result.current.animateTo({ opacity: 0.5 })
    })
    expect(result.current.__state.value).toEqual({ opacity: 0.5 })

    act(() => {
      result.current.animateTo({ opacity: 1 })
    })
    expect(result.current.__state.value).toEqual({ opacity: 1 })
  })
})
