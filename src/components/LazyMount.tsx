import { Component, Suspense, useEffect, useRef, useState } from 'react'
import { ErrorState, Loading } from './Status'

class Boundary extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? <ErrorState message="This chart failed to load" /> : this.props.children
  }
}

/** Render children only once they come near the screen, so heavy chart code waits. */
export function LazyMount({ children, height = 300 }: { children: React.ReactNode; height?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!ref.current || visible) return
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { rootMargin: '200px' }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [visible])

  return (
    <div ref={ref} style={{ minHeight: height }}>
      {visible && (
        <Boundary>
          <Suspense fallback={<Loading />}>{children}</Suspense>
        </Boundary>
      )}
    </div>
  )
}
