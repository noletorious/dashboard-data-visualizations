import { Suspense } from 'react'
import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router-dom'
import { NoletoriousMark } from '@/components/NoletoriousMark'
import { Loading } from '@/components/Status'
import { industries } from '@/industries/registry'
import { cn } from '@/lib/utils'
import { ThemeControls } from './ThemeControls'

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-border bg-card text-card-foreground">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <NoletoriousMark />
            <Link to="/" className="text-lg font-semibold">
              Dashboards
            </Link>
          </div>
          <ThemeControls />
        </div>
        <nav aria-label="Industries" className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 pb-2">
          {industries.map((industry) => (
            <NavLink
              key={industry.id}
              to={`/${industry.id}`}
              className={({ isActive }) =>
                cn(
                  'whitespace-nowrap rounded-md px-3 py-1.5 text-sm',
                  isActive ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted'
                )
              }
            >
              {industry.title}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8">
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>
      <ScrollRestoration />
    </div>
  )
}
