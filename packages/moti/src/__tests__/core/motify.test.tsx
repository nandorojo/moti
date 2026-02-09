import '../setup'
import React from 'react'
import { View } from 'react-native'
import { render } from '@testing-library/react-native'
import { motify } from '../../core'

const MotiView = motify(View)()

describe('motify', () => {
  it('creates an animated component', () => {
    expect(MotiView).toBeDefined()
    expect(typeof MotiView).toBe('object') // forwardRef
  })

  it('renders without crashing', () => {
    const { toJSON } = render(<MotiView />)
    expect(toJSON()).toBeTruthy()
  })

  it('renders with animate prop', () => {
    const { toJSON } = render(
      <MotiView animate={{ opacity: 1 }} />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with from and animate props', () => {
    const { toJSON } = render(
      <MotiView
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with transition prop', () => {
    const { toJSON } = render(
      <MotiView
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ type: 'timing', duration: 300 }}
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with spring transition', () => {
    const { toJSON } = render(
      <MotiView
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ type: 'spring', damping: 10, stiffness: 100 }}
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with exit prop', () => {
    const { toJSON } = render(
      <MotiView
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with transform animations', () => {
    const { toJSON } = render(
      <MotiView
        from={{ translateY: 20, scale: 0.9 }}
        animate={{ translateY: 0, scale: 1 }}
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with delay prop', () => {
    const { toJSON } = render(
      <MotiView
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        delay={500}
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with loop transition', () => {
    const { toJSON } = render(
      <MotiView
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ loop: true, type: 'timing', duration: 1000 }}
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with repeat transition', () => {
    const { toJSON } = render(
      <MotiView
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ repeat: 3, repeatReverse: true }}
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with onDidAnimate callback', () => {
    const onDidAnimate = jest.fn()
    const { toJSON } = render(
      <MotiView
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onDidAnimate={onDidAnimate}
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with children', () => {
    const { getByTestId } = render(
      <MotiView testID="parent" animate={{ opacity: 1 }}>
        <View testID="child" />
      </MotiView>
    )
    expect(getByTestId('parent')).toBeTruthy()
    expect(getByTestId('child')).toBeTruthy()
  })

  it('renders with style prop alongside animated styles', () => {
    const { toJSON } = render(
      <MotiView
        style={{ backgroundColor: 'red', padding: 10 }}
        animate={{ opacity: 1 }}
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('sets display name correctly', () => {
    expect(MotiView.displayName).toBe('Moti.View')
  })

  it('renders with color animation', () => {
    const { toJSON } = render(
      <MotiView
        from={{ backgroundColor: '#000000' }}
        animate={{ backgroundColor: '#ffffff' }}
        transition={{ type: 'timing', duration: 300 }}
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with sequence animation', () => {
    const { toJSON } = render(
      <MotiView
        animate={{ opacity: [0, 1, 0.5, 1] }}
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with stylePriority set to state', () => {
    const { toJSON } = render(
      <MotiView
        animate={{ opacity: 1 }}
        stylePriority="state"
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with animateInitialState', () => {
    const { toJSON } = render(
      <MotiView
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        animateInitialState={true}
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with exitTransition', () => {
    const { toJSON } = render(
      <MotiView
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        exitTransition={{ type: 'timing', duration: 200 }}
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with decay transition', () => {
    const { toJSON } = render(
      <MotiView
        animate={{ opacity: 1 }}
        transition={{ type: 'decay' }}
      />
    )
    expect(toJSON()).toBeTruthy()
  })
})
