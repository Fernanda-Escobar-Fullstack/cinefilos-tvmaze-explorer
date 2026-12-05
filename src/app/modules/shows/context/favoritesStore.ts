import {createContext} from 'react'

export const FAVORITES_STORAGE_KEY = 'cinefilos.favoriteShowIds.v1'
export const LEGACY_FAVORITES_STORAGE_KEY = 'cinescope.favoriteShowIds.v1'

export interface FavoritesContextValue {
  favoriteIds: number[]
  isFavorite: (showId: number) => boolean
  toggleFavorite: (showId: number) => void
  clearFavorites: () => void
}

export const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined)
