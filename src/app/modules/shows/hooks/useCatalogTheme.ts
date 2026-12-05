import {useEffect, useState} from 'react'

export type CatalogTheme = 'dark' | 'light'

const THEME_STORAGE_KEY = 'cinefilos.catalogTheme.v1'

function getInitialTheme(): CatalogTheme {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

// Keep the catalog appearance stable across search, navigation, and reloads.
export function useCatalogTheme() {
  const [theme, setTheme] = useState<CatalogTheme>(getInitialTheme)

  useEffect(() => {
    const root = document.documentElement
    const previousTheme = root.getAttribute('data-bs-theme')
    root.setAttribute('data-bs-theme', theme)

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // The theme toggle remains usable when storage is unavailable.
    }

    return () => {
      if (previousTheme === null) root.removeAttribute('data-bs-theme')
      else root.setAttribute('data-bs-theme', previousTheme)
    }
  }, [theme])

  const toggleTheme = () => setTheme((current) => current === 'dark' ? 'light' : 'dark')
  return {theme, toggleTheme}
}
