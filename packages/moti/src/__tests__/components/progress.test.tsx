import '../setup'
import React from 'react'
import { render } from '@testing-library/react-native'
import { MotiProgressBar } from '../../components/progress'

describe('MotiProgressBar', () => {
  it('renders with default props', () => {
    const { toJSON } = render(<MotiProgressBar progress={0.5} />)
    expect(toJSON()).toBeTruthy()
  })

  it('renders at 0% progress', () => {
    const { toJSON } = render(<MotiProgressBar progress={0} />)
    expect(toJSON()).toBeTruthy()
  })

  it('renders at 100% progress', () => {
    const { toJSON } = render(<MotiProgressBar progress={1} />)
    expect(toJSON()).toBeTruthy()
  })

  it('renders with custom height', () => {
    const { toJSON } = render(
      <MotiProgressBar progress={0.5} height={20} />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with custom colors', () => {
    const { toJSON } = render(
      <MotiProgressBar
        progress={0.5}
        color="blue"
        containerColor="gray"
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with custom border radius', () => {
    const { toJSON } = render(
      <MotiProgressBar progress={0.5} borderRadius={4} />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with custom transition', () => {
    const { toJSON } = render(
      <MotiProgressBar
        progress={0.5}
        transition={{ type: 'spring', damping: 20 }}
      />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders in light color mode', () => {
    const { toJSON } = render(
      <MotiProgressBar progress={0.5} colorMode="light" />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('renders with silenceRenderWarnings', () => {
    const { toJSON } = render(
      <MotiProgressBar progress={0.5} silenceRenderWarnings />
    )
    expect(toJSON()).toBeTruthy()
  })

  it('updates when progress changes', () => {
    const { rerender, toJSON } = render(
      <MotiProgressBar progress={0.3} />
    )
    expect(toJSON()).toBeTruthy()

    rerender(<MotiProgressBar progress={0.7} />)
    expect(toJSON()).toBeTruthy()
  })
})
