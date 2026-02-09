import './setup'
import * as Moti from '../index'

describe('Moti public API exports', () => {
  describe('core exports', () => {
    it('exports motify', () => {
      expect(Moti.motify).toBeDefined()
      expect(typeof Moti.motify).toBe('function')
    })

    it('exports AnimatePresence', () => {
      expect(Moti.AnimatePresence).toBeDefined()
    })

    it('exports useAnimationState', () => {
      expect(Moti.useAnimationState).toBeDefined()
      expect(typeof Moti.useAnimationState).toBe('function')
    })

    it('exports useDynamicAnimation', () => {
      expect(Moti.useDynamicAnimation).toBeDefined()
      expect(typeof Moti.useDynamicAnimation).toBe('function')
    })

    it('exports useMotify', () => {
      expect(Moti.useMotify).toBeDefined()
      expect(typeof Moti.useMotify).toBe('function')
    })

    it('exports PackageName', () => {
      expect(Moti.PackageName).toBe('moti')
    })

    it('exports colorKeys', () => {
      expect(Moti.colorKeys).toBeDefined()
      expect(Array.isArray(Moti.colorKeys)).toBe(true)
      expect(Moti.colorKeys).toContain('backgroundColor')
      expect(Moti.colorKeys).toContain('color')
      expect(Moti.colorKeys).toContain('shadowColor')
    })

    it('exports useReducedMotion (Reanimated 4)', () => {
      expect(Moti.useReducedMotion).toBeDefined()
      expect(typeof Moti.useReducedMotion).toBe('function')
    })
  })

  describe('component exports', () => {
    it('exports View component', () => {
      expect(Moti.View).toBeDefined()
    })

    it('exports MotiView component', () => {
      expect(Moti.MotiView).toBeDefined()
    })

    it('exports Text component', () => {
      expect(Moti.Text).toBeDefined()
    })

    it('exports MotiText component', () => {
      expect(Moti.MotiText).toBeDefined()
    })

    it('exports Image component', () => {
      expect(Moti.Image).toBeDefined()
    })

    it('exports MotiImage component', () => {
      expect(Moti.MotiImage).toBeDefined()
    })

    it('exports ScrollView component', () => {
      expect(Moti.ScrollView).toBeDefined()
    })

    it('exports MotiScrollView component', () => {
      expect(Moti.MotiScrollView).toBeDefined()
    })

    it('exports SafeAreaView component', () => {
      expect(Moti.SafeAreaView).toBeDefined()
    })

    it('exports MotiSafeAreaView component', () => {
      expect(Moti.MotiSafeAreaView).toBeDefined()
    })

    it('exports MotiProgressBar component', () => {
      expect(Moti.MotiProgressBar).toBeDefined()
    })

    it('View and MotiView are the same component', () => {
      expect(Moti.View).toBe(Moti.MotiView)
    })

    it('Text and MotiText are the same component', () => {
      expect(Moti.Text).toBe(Moti.MotiText)
    })

    it('Image and MotiImage are the same component', () => {
      expect(Moti.Image).toBe(Moti.MotiImage)
    })
  })
})
