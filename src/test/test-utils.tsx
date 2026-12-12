/* eslint-disable react-refresh/only-export-components */
import { ReactElement } from 'react'
import { fireEvent, render, RenderOptions } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { PostHogProvider } from '@posthog/react'
import { MotionValue, motionValue } from 'framer-motion'

// Test providers wrapper
function AllTheProviders({ children }: { children: React.ReactNode }) {
  return (
    <PostHogProvider apiKey="test-key">
      <BrowserRouter>{children}</BrowserRouter>
    </PostHogProvider>
  )
}

// Custom render function that includes providers
function customRender(ui: ReactElement, options?: Omit<RenderOptions, 'wrapper'>) {
  return render(ui, { wrapper: AllTheProviders, ...options })
}

// Re-export everything from @testing-library/react
export * from '@testing-library/react'

// Override the default render with our custom one
export { customRender as render }

/** Unfolds every story section that is still closed, as a visitor would: with its button. */
export function openSections(container: Element) {
  container.querySelectorAll('[data-testid="story-toggle"][aria-expanded="false"]').forEach((toggle) => fireEvent.click(toggle))
}

/** Renders with the story sections open. They start closed. */
export function renderOpen(ui: ReactElement) {
  const view = customRender(ui)
  openSections(view.container)
  return view
}

/**
 * Creates a controllable MotionValue for testing
 * @param initial - Initial value for the MotionValue
 * @returns MotionValue that can be manipulated in tests
 */
export function createMockMotionValue<T>(initial: T): MotionValue<T> {
  return motionValue(initial)
}

/** Whether `second` comes after `first` in the page. */
export const follows = (first: Element, second: Element) =>
  Boolean(first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING)

/**
 * Mocks the prefers-reduced-motion media query
 * @param enabled - Whether reduced motion should be enabled
 * @returns Cleanup function to restore original matchMedia
 */
export function mockReducedMotion(enabled: boolean): () => void {
  const originalMatchMedia = window.matchMedia

  window.matchMedia = (query: string) => ({
    matches: query === '(prefers-reduced-motion: reduce)' ? enabled : false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => true,
  })

  return () => {
    window.matchMedia = originalMatchMedia
  }
}
