import { describe, it, expect, afterEach, vi } from 'vitest'
import { render, screen, fireEvent } from '../../test/test-utils'
import { mockReducedMotion } from '../../test/test-utils'
import { ScrollSequence } from './ScrollSequence'

describe('ScrollSequence', () => {
  let cleanup: (() => void) | undefined

  afterEach(() => {
    if (cleanup) {
      cleanup()
      cleanup = undefined
    }
  })

  const mockVideoConfig = {
    webmSrc: '/test-video.webm',
    mp4Src: '/test-video.mp4',
    posterSrc: '/test-poster.jpg',
    fallbackSrc: '/test-fallback.jpg',
  }

  const mockOpeningContent = (
    <div data-testid="mock-opening-content">
      <h1>Opening Content</h1>
    </div>
  )

  it('renders 130vh container for sticky scroll', () => {
    const { container } = render(
      <ScrollSequence
        videoConfig={mockVideoConfig}
        openingContent={mockOpeningContent}
      />
    )

    const scrollContainer = container.firstChild as HTMLElement
    expect(scrollContainer).toBeTruthy()
    expect(scrollContainer.style.height).toBe('130vh')
  })

  it('renders sticky inner at top: 0', () => {
    const { container } = render(
      <ScrollSequence
        videoConfig={mockVideoConfig}
        openingContent={mockOpeningContent}
      />
    )

    const scrollContainer = container.firstChild as HTMLElement
    const stickyInner = scrollContainer.firstChild as HTMLElement
    expect(stickyInner.style.position).toBe('sticky')
    expect(stickyInner.style.top).toBe('0px')
    expect(stickyInner.style.height).toBe('100vh')
  })

  it('renders children: video and opening content', () => {
    render(
      <ScrollSequence
        videoConfig={mockVideoConfig}
        openingContent={mockOpeningContent}
      />
    )

    expect(screen.getByTestId('video-container')).toBeInTheDocument()
    expect(screen.getByTestId('opening-content')).toBeInTheDocument()
    expect(screen.getByText('Opening Content')).toBeInTheDocument()
  })

  it('adds data-testid attributes for E2E', () => {
    render(
      <ScrollSequence
        videoConfig={mockVideoConfig}
        openingContent={mockOpeningContent}
      />
    )

    expect(screen.getByTestId('scroll-sequence-container')).toBeInTheDocument()
    expect(screen.getByTestId('video-container')).toBeInTheDocument()
    expect(screen.getByTestId('opening-content')).toBeInTheDocument()
  })

  it('respects reduced motion preference', () => {
    cleanup = mockReducedMotion(true)

    render(
      <ScrollSequence
        videoConfig={mockVideoConfig}
        openingContent={mockOpeningContent}
      />
    )

    // Component should render without animations
    expect(screen.getByTestId('scroll-sequence-container')).toBeInTheDocument()
    expect(screen.getByTestId('video-container')).toBeInTheDocument()
    expect(screen.getByTestId('opening-content')).toBeInTheDocument()
  })

  it('reports when the opening clip has played to the end', () => {
    const onVideoEnded = vi.fn()
    render(
      <ScrollSequence
        videoConfig={mockVideoConfig}
        openingContent={mockOpeningContent}
        onVideoEnded={onVideoEnded}
      />
    )

    const video = screen.getByTestId('video-container').querySelector('video') as HTMLVideoElement
    expect(onVideoEnded).not.toHaveBeenCalled()
    fireEvent.ended(video)
    expect(onVideoEnded).toHaveBeenCalledTimes(1)
  })

  it('treats a still image as already ended under reduced motion', () => {
    cleanup = mockReducedMotion(true)
    const onVideoEnded = vi.fn()
    render(
      <ScrollSequence
        videoConfig={mockVideoConfig}
        openingContent={mockOpeningContent}
        onVideoEnded={onVideoEnded}
      />
    )

    expect(onVideoEnded).toHaveBeenCalled()
  })
})
