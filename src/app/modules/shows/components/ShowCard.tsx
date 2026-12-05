import {useState} from 'react'
import {Link} from 'react-router-dom'
import type {Show} from '../models'
import {FavoriteButton} from './FavoriteButton'
import {stripHtml} from '../utils'

export function ShowCard({show}: {show: Show}) {
  const poster = show.image?.medium || show.image?.original
  const [imageUnavailable, setImageUnavailable] = useState(!poster)
  const rating = typeof show.rating?.average === 'number' ? show.rating.average.toFixed(1) : null
  const year = show.premiered?.slice(0, 4)

  return (
    <article className='catalog-card'>
      <div className='catalog-card-media'>
        <Link to={`/shows/${show.id}`} className='catalog-poster-link' aria-label={`View details for ${show.name}`}>
          {poster && !imageUnavailable ? (
            <img src={poster} alt={`${show.name} poster`} loading='lazy' onError={() => setImageUnavailable(true)} />
          ) : (
            <div className='catalog-no-poster' aria-label='Poster unavailable'>No image available</div>
          )}
          <span className='catalog-card-overlay'>View details</span>
        </Link>
        <FavoriteButton showId={show.id}/>
        {rating && <div className='catalog-rating' aria-label={`Rating ${rating} out of 10`}>★ {rating}</div>}
      </div>
      <div className='catalog-card-content'>
        <div className='catalog-card-meta'>{year || 'No date'} <span aria-hidden='true'>·</span> {show.language || 'Language unavailable'}</div>
        <h3><Link to={`/shows/${show.id}`}>{show.name}</Link></h3>
        <div className='catalog-genres'>
          {show.genres?.length ? show.genres.slice(0, 2).map((genre) => <span key={genre}>{genre}</span>) : <span>No genre</span>}
        </div>
        <p className='catalog-summary'>{stripHtml(show.summary) || 'No synopsis available.'}</p>
      </div>
    </article>
  )
}
