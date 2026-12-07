interface NoletoriousMarkProps {
  className?: string
  size?: number
}

/** Noletorious logo linking to noletorious.com. Light logo on light theme, dark logo on dark theme. */
export function NoletoriousMark({ className = '', size = 28 }: NoletoriousMarkProps) {
  return (
    <a
      href="https://noletorious.com"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Noletorious (opens noletorious.com)"
      title="Noletorious"
      className={`inline-flex shrink-0 items-center justify-center rounded-md transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${className}`}
    >
      <img src="/noletorious-logo-light.svg" alt="" width={size} height={size} className="dark:hidden" />
      <img src="/noletorious-logo-dark.svg" alt="" width={size} height={size} className="hidden dark:block" />
    </a>
  )
}
