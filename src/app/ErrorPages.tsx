import { Link } from 'react-router-dom'
import { EmptyState } from '@/components/Status'

export function NotFound() {
  return (
    <EmptyState title="Page not found">
      <Link to="/" className="text-primary underline">
        Back to the gallery
      </Link>
    </EmptyState>
  )
}

export function RouteError() {
  return (
    <EmptyState title="Something went wrong">
      Reload the page, or{' '}
      <a href="/" className="text-primary underline">
        go to the gallery
      </a>
      .
    </EmptyState>
  )
}
