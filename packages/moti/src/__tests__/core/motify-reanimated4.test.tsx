/**
 * Component-level integration tests that verify the Reanimated 4 migration
 * works end-to-end through motify'd components.
 */
import '../setup'
import React from 'react'
import { View, Text } from 'react-native'
import { render } from '@testing-library/react-native'
import { motify } from '../../core'

const reanimated = require('react-native-reanimated')

const MotiView = motify(View)()
const MotiText = motify(Text)()

describe('motify component: Reanimated 4 integration', () => {
  let withClampSpy: jest.SpyInstance
  let withSpringSpy: jest.SpyInstance
  let withTimingSpy: jest.SpyInstance

  beforeEach(() => {
    withClampSpy = jest.spyOn(reanimated, 'withClamp')
    withSpringSpy = jest.spyOn(reanimated, 'withSpring')
    withTimingSpy = jest.spyOn(reanimated, 'withTiming')
  })

  afterEach(() => {
    withClampSpy.mockRestore()
    withSpringSpy.mockRestore()
    withTimingSpy.mockRestore()
  })

  it('renders and calls withSpring with energyThreshold', () => {
    const { toJSON } = render(
      <MotiView
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          type: 'spring',
          energyThreshold: 1e-8,
          stiffness: 500,
        }}
      />
    )
    expect(toJSON()).toBeTruthy()
    expect(withSpringSpy).toHaveBeenCalled()
    const [, config] = withSpringSpy.mock.calls[0]
    expect(config.energyThreshold).toBe(1e-8)
    expect(config.stiffness).toBe(500)
  })

  it('renders and calls withClamp when clampMin/clampMax set', () => {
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
    expect(withClampSpy).toHaveBeenCalled()
    const [clampConfig] = withClampSpy.mock.calls[0]
    expect(clampConfig).toEqual({ min: 0, max: 1 })
  })

  it('renders transform animations through motify', () => {
    const { toJSON } = render(
      <MotiView
        from={{ translateY: 20, scale: 0.9 }}
        animate={{ translateY: 0, scale: 1 }}
        transition={{ type: 'spring', mass: 4, damping: 120 }}
      />
    )
    expect(toJSON()).toBeTruthy()
    expect(withSpringSpy).toHaveBeenCalled()
    // Verify spring config includes Reanimated 4 keys
    const configs = withSpringSpy.mock.calls.map(
      ([, config]: any) => config
    )
    const hasCorrectConfig = configs.some(
      (c: any) => c.mass === 4 && c.damping === 120
    )
    expect(hasCorrectConfig).toBe(true)
  })

  it('uses timing for color animations automatically', () => {
    render(
      <MotiView
        from={{ backgroundColor: '#000' }}
        animate={{ backgroundColor: '#fff' }}
      />
    )
    expect(withTimingSpy).toHaveBeenCalled()
    // Should NOT use spring for colors
    expect(withSpringSpy).not.toHaveBeenCalled()
  })

  it('fires onDidAnimate through component', () => {
    const onDidAnimate = jest.fn()
    render(
      <MotiView
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onDidAnimate={onDidAnimate}
      />
    )
    expect(onDidAnimate).toHaveBeenCalled()
    const [key, completed] = onDidAnimate.mock.calls[0]
    expect(key).toBe('opacity')
    expect(completed).toBe(true)
  })

  it('works with MotiText component', () => {
    const { toJSON } = render(
      <MotiText
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ type: 'spring', energyThreshold: 1e-9 }}
      >
        Hello
      </MotiText>
    )
    expect(toJSON()).toBeTruthy()
    expect(withSpringSpy).toHaveBeenCalled()
  })

  it('merges style prop with animated styles', () => {
    const { getByTestId } = render(
      <MotiView
        testID="moti"
        style={{ backgroundColor: 'red', padding: 10 }}
        animate={{ opacity: 1 }}
      />
    )
    const node = getByTestId('moti')
    expect(node).toBeTruthy()
    // The component should have received the static style
    const props = node.props
    expect(props.style).toBeDefined()
  })

  it('handles exit with exitTransition using Reanimated 4 config', () => {
    const { toJSON } = render(
      <MotiView
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        exitTransition={{
          type: 'spring',
          energyThreshold: 1e-8,
        }}
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('handles sequence animations through component', () => {
    const withSequenceSpy = jest.spyOn(reanimated, 'withSequence')
    render(
      <MotiView
        animate={{ opacity: [0, 0.5, 1] }}
      />
    )
    expect(withSequenceSpy).toHaveBeenCalled()
    withSequenceSpy.mockRestore()
  })
})
