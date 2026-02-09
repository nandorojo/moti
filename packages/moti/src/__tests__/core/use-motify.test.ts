import '../setup'
import React from 'react'
import { View } from 'react-native'
import { render } from '@testing-library/react-native'
import { renderHook } from '@testing-library/react-native'
import { useMotify } from '../../core/use-motify'

describe('useMotify', () => {
  const defaultProps = {
    animate: { opacity: 1 } as any,
    from: { opacity: 0 } as any,
  }

  it('returns a style object', () => {
    const { result } = renderHook(() => useMotify(defaultProps))
    expect(result.current).toBeDefined()
    expect(result.current.style).toBeDefined()
  })

  it('handles undefined animate prop', () => {
    const { result } = renderHook(() =>
      useMotify({ animate: undefined })
    )
    expect(result.current.style).toBeDefined()
  })

  it('handles empty animate prop', () => {
    const { result } = renderHook(() =>
      useMotify({ animate: {} as any })
    )
    expect(result.current.style).toBeDefined()
  })

  it('handles from as false', () => {
    const { result } = renderHook(() =>
      useMotify({
        animate: { opacity: 1 } as any,
        from: false,
      })
    )
    expect(result.current.style).toBeDefined()
  })

  it('handles transition with type timing', () => {
    const { result } = renderHook(() =>
      useMotify({
        animate: { opacity: 1 } as any,
        transition: { type: 'timing', duration: 300 },
      })
    )
    expect(result.current.style).toBeDefined()
  })

  it('handles transition with type spring', () => {
    const { result } = renderHook(() =>
      useMotify({
        animate: { opacity: 1 } as any,
        transition: { type: 'spring', damping: 10, stiffness: 100 },
      })
    )
    expect(result.current.style).toBeDefined()
  })

  it('handles transition with type decay', () => {
    const { result } = renderHook(() =>
      useMotify({
        animate: { opacity: 1 } as any,
        transition: { type: 'decay' },
      })
    )
    expect(result.current.style).toBeDefined()
  })

  it('handles no-animation type', () => {
    const { result } = renderHook(() =>
      useMotify({
        animate: { opacity: 1 } as any,
        transition: { type: 'no-animation' },
      })
    )
    expect(result.current.style).toBeDefined()
  })

  it('handles delay prop', () => {
    const { result } = renderHook(() =>
      useMotify({
        ...defaultProps,
        delay: 500,
      })
    )
    expect(result.current.style).toBeDefined()
  })

  it('handles per-style transition config', () => {
    const { result } = renderHook(() =>
      useMotify({
        animate: { opacity: 1, scale: 1 } as any,
        transition: {
          type: 'timing',
          opacity: { type: 'timing', duration: 200 },
          scale: { type: 'spring' },
        } as any,
      })
    )
    expect(result.current.style).toBeDefined()
  })

  it('handles loop transition', () => {
    const { result } = renderHook(() =>
      useMotify({
        ...defaultProps,
        transition: { loop: true, type: 'timing', duration: 1000 },
      })
    )
    expect(result.current.style).toBeDefined()
  })

  it('handles repeat and repeatReverse', () => {
    const { result } = renderHook(() =>
      useMotify({
        ...defaultProps,
        transition: { repeat: 3, repeatReverse: false },
      })
    )
    expect(result.current.style).toBeDefined()
  })

  it('handles exit styles', () => {
    const { result } = renderHook(() =>
      useMotify({
        animate: { opacity: 1 } as any,
        exit: { opacity: 0 },
      })
    )
    expect(result.current.style).toBeDefined()
  })

  it('handles exit as function', () => {
    const { result } = renderHook(() =>
      useMotify({
        animate: { opacity: 1 } as any,
        exit: (custom) => ({ opacity: 0 }),
      })
    )
    expect(result.current.style).toBeDefined()
  })

  it('handles stylePriority state', () => {
    const { result } = renderHook(() =>
      useMotify({
        ...defaultProps,
        stylePriority: 'state',
      })
    )
    expect(result.current.style).toBeDefined()
  })

  it('handles stylePriority animate', () => {
    const { result } = renderHook(() =>
      useMotify({
        ...defaultProps,
        stylePriority: 'animate',
      })
    )
    expect(result.current.style).toBeDefined()
  })

  it('handles onDidAnimate callback', () => {
    const onDidAnimate = jest.fn()
    const { result } = renderHook(() =>
      useMotify({
        ...defaultProps,
        onDidAnimate,
      })
    )
    expect(result.current.style).toBeDefined()
  })

  it('handles animateInitialState', () => {
    const { result } = renderHook(() =>
      useMotify({
        ...defaultProps,
        animateInitialState: true,
      })
    )
    expect(result.current.style).toBeDefined()
  })

  it('handles transform animations', () => {
    const { result } = renderHook(() =>
      useMotify({
        animate: {
          translateX: 100,
          translateY: 50,
          scale: 1.5,
          rotate: '45deg',
        } as any,
      })
    )
    expect(result.current.style).toBeDefined()
  })
})
