import type {CatalogTheme} from '../hooks/useCatalogTheme'

type ThemeToggleProps = {
  theme: CatalogTheme
  onToggle: () => void
}

// Only the catalog appearance is changed; no search or navigation state is reset.
export function ThemeToggle({theme, onToggle}: ThemeToggleProps) {
  const isDark = theme === 'dark'

  return (
    <button
      type='button'
      className='catalog-theme-toggle'
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? (
        <svg viewBox='0 0 24 24' aria-hidden='true' focusable='false'>
          <circle cx='12' cy='12' r='4'/>
          <path d='M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42'/>
        </svg>
      ) : (
        <svg viewBox='0 0 24 24' aria-hidden='true' focusable='false'>
          <path d='M20.5 14a8.7 8.7 0 0 1-10.5-10.5A9 9 0 1 0 20.5 14Z'/>
        </svg>
      )}
      <span>{isDark ? 'Light' : 'Dark'}</span>
    </button>
  )
}
