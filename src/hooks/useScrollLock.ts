import { useEffect } from 'react'

/**
 * Locks body scroll when a modal is open.
 * Prevents wheel events and touch events from scrolling the background page,
 * while allowing scrollable content inside modals to work normally.
 */
export default function useScrollLock(isLocked: boolean) {
  useEffect(() => {
    if (!isLocked) return

    const body = document.body
    const html = document.documentElement

    // Compute scrollbar width to prevent layout shift
    const scrollbarWidth = window.innerWidth - html.clientWidth

    const originalBodyOverflow = body.style.overflow
    const originalBodyPaddingRight = body.style.paddingRight
    const originalHtmlOverflow = html.style.overflow
    const originalHtmlOverscrollBehavior = html.style.overscrollBehavior
    const originalBodyOverscrollBehavior = body.style.overscrollBehavior
    const scrollY = window.scrollY

    // Lock body scroll
    body.style.overflow = 'hidden'
    html.style.overflow = 'hidden'
    html.style.overscrollBehavior = 'none'
    body.style.overscrollBehavior = 'none'

    // Compensate for disappearing scrollbar
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`
    }

    /**
     * Prevent wheel events from scrolling the background.
     * Allow scroll if the event originates from inside a modal's scrollable content.
     */
    const handleWheel = (e: WheelEvent) => {
      const target = e.target as HTMLElement
      // Find the closest scrollable ancestor of the target
      const scrollableModal = target.closest('.modal-scrollable')

      if (scrollableModal) {
        const el = scrollableModal as HTMLElement
        const isScrollable = el.scrollHeight > el.clientHeight

        if (isScrollable) {
          // Check if we're at the top or bottom of the scrollable area
          const atTop = el.scrollTop <= 0 && e.deltaY < 0
          const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight && e.deltaY > 0

          // If we're NOT at a scroll boundary, allow the scroll within the modal
          if (!atTop && !atBottom) {
            // Let the event propagate naturally to the scrollable element
            return
          }
          // If we ARE at a boundary, prevent default to avoid scrolling the body
          e.preventDefault()
          return
        }
      }

      // If not inside a modal scrollable area, prevent scrolling
      e.preventDefault()
    }

    /**
     * Prevent touch events from scrolling the background.
     */
    const handleTouchMove = (e: TouchEvent) => {
      const target = e.target as HTMLElement
      const scrollableModal = target.closest('.modal-scrollable')

      if (scrollableModal) {
        const el = scrollableModal as HTMLElement
        const isScrollable = el.scrollHeight > el.clientHeight
        if (isScrollable) return
      }

      e.preventDefault()
    }

    /**
     * Prevent keydown scroll (arrow keys, page up/down, space, home, end)
     */
    const handleKeyDown = (e: KeyboardEvent) => {
      const scrollKeys = [
        'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown',
        'Home', 'End', ' '
      ]
      if (scrollKeys.includes(e.key)) {
        // Only prevent if not inside a focused input/textarea
        const tagName = (e.target as HTMLElement).tagName
        if (tagName !== 'INPUT' && tagName !== 'TEXTAREA' && tagName !== 'SELECT') {
          e.preventDefault()
        }
      }
    }

    // Add listeners with { passive: false } to allow preventDefault
    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('touchmove', handleTouchMove, { passive: false })
    window.addEventListener('keydown', handleKeyDown, { passive: false })

    return () => {
      // Restore original styles
      body.style.overflow = originalBodyOverflow
      body.style.paddingRight = originalBodyPaddingRight
      html.style.overflow = originalHtmlOverflow
      html.style.overscrollBehavior = originalHtmlOverscrollBehavior
      body.style.overscrollBehavior = originalBodyOverscrollBehavior

      // Restore scroll position
      window.scrollTo(0, scrollY)

      // Remove listeners
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isLocked])
}
