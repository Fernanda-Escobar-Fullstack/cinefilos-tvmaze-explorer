import {MouseEvent} from 'react'
import {useFavorites} from '../context/useFavorites'

export function FavoriteButton({showId}: {showId: number}) {
  const {isFavorite, toggleFavorite} = useFavorites()
  const active = isFavorite(showId)

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    event.stopPropagation()
    toggleFavorite(showId)
  }

  return (
    <button
      className={`catalog-favorite${active ? ' is-active' : ''}`}
      type='button'
      onClick={handleClick}
      aria-pressed={active}
      aria-label={active ? 'Remove from favorites' : 'Add to favorites'}
      title={active ? 'Remove from favorites' : 'Add to favorites'}
    >
      <svg viewBox='0 0 24 24' width='20' height='20' fill={active ? 'currentColor' : 'none'} aria-hidden='true'>
        <path d='M20.8 8.5c0 5-8.8 10.3-8.8 10.3S3.2 13.5 3.2 8.5a4.6 4.6 0 0 1 8.8-1.9 4.6 4.6 0 0 1 8.8 1.9Z' stroke='currentColor' strokeWidth='1.7' strokeLinejoin='round'/>
      </svg>
    </button>
  )
}
