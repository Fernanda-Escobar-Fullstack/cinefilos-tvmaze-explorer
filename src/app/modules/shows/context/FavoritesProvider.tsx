import {useCallback, useEffect, useMemo, useState} from 'react'
import type {ReactNode} from 'react'
import {
  FAVORITES_STORAGE_KEY,
  LEGACY_FAVORITES_STORAGE_KEY,
  FavoritesContext,
} from './favoritesStore'

function loadFavoriteIds(): number[] {
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY) || window.localStorage.getItem(LEGACY_FAVORITES_STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return [...new Set(parsed.filter((value): value is number => Number.isInteger(value) && value > 0))]
  } catch {
    return []
  }
}

// Keep favorite state independent of catalog pages and their API requests.
export function FavoritesProvider({children}: {children: ReactNode}) {
  const [favoriteIds, setFavoriteIds] = useState<number[]>(loadFavoriteIds)

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds))
    } catch {
      // Favorites still work during the session if browser storage is disabled.
    }
  }, [favoriteIds])

  const isFavorite = useCallback((showId: number) => favoriteIds.includes(showId), [favoriteIds])
  const toggleFavorite = useCallback((showId: number) => {
    setFavoriteIds((previousIds) =>
      previousIds.includes(showId)
        ? previousIds.filter((id) => id !== showId)
        : [...previousIds, showId]
    )
  }, [])
  const clearFavorites = useCallback(() => setFavoriteIds([]), [])

  const value = useMemo(
    () => ({favoriteIds, isFavorite, toggleFavorite, clearFavorites}),
    [favoriteIds, isFavorite, toggleFavorite, clearFavorites]
  )
  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}
