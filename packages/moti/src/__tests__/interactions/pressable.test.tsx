import '../setup'
import React from 'react'
import { render } from '@testing-library/react-native'
import { View } from 'react-native'
import { MotiPressable } from '../../interactions/pressable/pressable'

describe('MotiPressable', () => {
  it('renders without crashing', () => {
    const { toJSON } = render(
      <MotiPressable
        animate={({ pressed }) => {
          'worklet'
          return {
            opacity: pressed ? 0.5 : 1,
          }
        }}
      >
        <View />
      </MotiPressable>
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with static animate prop', () => {
    const { toJSON } = render(
      <MotiPressable animate={{ opacity: 1 }}>
        <View />
      </MotiPressable>
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with from and exit props', () => {
    const { toJSON } = render(
      <MotiPressable
        from={{ opacity: 0 }}
        exit={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <View />
      </MotiPressable>
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with transition prop as function', () => {
    const { toJSON } = render(
      <MotiPressable
        animate={({ pressed }) => {
          'worklet'
          return { opacity: pressed ? 0.5 : 1 }
        }}
        transition={({ pressed }) => {
          'worklet'
          return {
            type: pressed ? 'timing' as const : 'spring' as const,
          }
        }}
      >
        <View />
      </MotiPressable>
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with id prop', () => {
    const { toJSON } = render(
      <MotiPressable
        id="test-pressable"
        animate={{ opacity: 1 }}
      >
        <View />
      </MotiPressable>
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with disabled prop', () => {
    const { toJSON } = render(
      <MotiPressable
        disabled={true}
        animate={{ opacity: 1 }}
      >
        <View />
      </MotiPressable>
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with containerStyle', () => {
    const { toJSON } = render(
      <MotiPressable
        animate={{ opacity: 1 }}
        containerStyle={{ padding: 10 }}
      >
        <View />
      </MotiPressable>
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with accessibility props', () => {
    const { toJSON } = render(
      <MotiPressable
        animate={{ opacity: 1 }}
        accessibilityLabel="Press me"
        accessibilityHint="Triggers an action"
        accessibilityRole="button"
        accessible={true}
      >
        <View />
      </MotiPressable>
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with event handlers', () => {
    const onPress = jest.fn()
    const onPressIn = jest.fn()
    const onPressOut = jest.fn()
    const onLongPress = jest.fn()

    const { toJSON } = render(
      <MotiPressable
        animate={{ opacity: 1 }}
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        onLongPress={onLongPress}
      >
        <View />
      </MotiPressable>
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with children as function', () => {
    const { toJSON } = render(
      <MotiPressable animate={{ opacity: 1 }}>
        {(interaction) => <View testID="child" />}
      </MotiPressable>
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with testID', () => {
    const { toJSON } = render(
      <MotiPressable
        animate={{ opacity: 1 }}
        testID="my-pressable"
      >
        <View />
      </MotiPressable>
    )
    expect(toJSON()).toBeTruthy()
  })
})
