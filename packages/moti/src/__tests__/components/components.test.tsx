import '../setup'
import React from 'react'
import { render } from '@testing-library/react-native'
import {
  View as MotiView,
  Text as MotiText,
  Image as MotiImage,
  ScrollView as MotiScrollView,
  MotiView as MotiViewNamed,
  MotiText as MotiTextNamed,
  MotiImage as MotiImageNamed,
  MotiScrollView as MotiScrollViewNamed,
} from '../../components'

describe('Moti Components', () => {
  describe('MotiView', () => {
    it('is defined', () => {
      expect(MotiView).toBeDefined()
    })

    it('renders without props', () => {
      const { toJSON } = render(<MotiView />)
      expect(toJSON()).toBeTruthy()
    })

    it('renders with animate prop', () => {
      const { toJSON } = render(
        <MotiView animate={{ opacity: 1 }} />
      )
      expect(toJSON()).toBeTruthy()
    })

    it('renders with from and animate', () => {
      const { toJSON } = render(
        <MotiView from={{ opacity: 0 }} animate={{ opacity: 1 }} />
      )
      expect(toJSON()).toBeTruthy()
    })

    it('is same as named export MotiView', () => {
      expect(MotiView).toBe(MotiViewNamed)
    })
  })

  describe('MotiText', () => {
    it('is defined', () => {
      expect(MotiText).toBeDefined()
    })

    it('renders with text content', () => {
      const { toJSON } = render(
        <MotiText animate={{ opacity: 1 }}>Hello</MotiText>
      )
      expect(toJSON()).toBeTruthy()
    })

    it('is same as named export MotiText', () => {
      expect(MotiText).toBe(MotiTextNamed)
    })
  })

  describe('MotiImage', () => {
    it('is defined', () => {
      expect(MotiImage).toBeDefined()
    })

    it('renders with source', () => {
      const { toJSON } = render(
        <MotiImage
          source={{ uri: 'https://example.com/image.png' }}
          animate={{ opacity: 1 }}
        />
      )
      expect(toJSON()).toBeTruthy()
    })

    it('is same as named export MotiImage', () => {
      expect(MotiImage).toBe(MotiImageNamed)
    })
  })

  describe('MotiScrollView', () => {
    it('is defined', () => {
      expect(MotiScrollView).toBeDefined()
    })

    it('is same as named export MotiScrollView', () => {
      expect(MotiScrollView).toBe(MotiScrollViewNamed)
    })
  })
})
