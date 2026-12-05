import {useEffect, useState} from 'react'
import {Link} from 'react-router-dom'
import type {Show} from '../models'
import {stripHtml} from '../utils'

type FeaturedCarouselProps = {
  shows: Show[]
}

/** A manually controlled showcase. The featured entries always come from the loaded catalog. */
export function FeaturedCarousel({shows}: FeaturedCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [unavailableImages, setUnavailableImages] = useState<number[]>([])

  useEffect(() => setActiveIndex(0), [shows])

  if (!shows.length) return null

  const currentIndex = Math.min(activeIndex, shows.length - 1)
  const featuredShow = shows[currentIndex]
  const poster = unavailableImages.includes(featuredShow.id)
    ? null
    : featuredShow.image?.original || featuredShow.image?.medium
  const year = featuredShow.premiered?.slice(0, 4)
  const rating = featuredShow.rating?.average
  const summary = stripHtml(featuredShow.summary)

  const changeSlide = (direction: number) => {
    setActiveIndex((index) => (index + direction + shows.length) % shows.length)
  }

  return (
    <section className='catalog-featured' aria-label='Featured selection' aria-roledescription='carousel'>
      <div className='catalog-featured-backdrop' aria-hidden='true'>
        {poster && <img src={poster} alt='' onError={() => setUnavailableImages((ids) => [...ids, featuredShow.id])}/>}
      </div>
      <div className='catalog-featured-shade' aria-hidden='true'/>
      <div className='catalog-featured-inner'>
        <div className='catalog-featured-copy' aria-live='polite' aria-atomic='true'>
          <span className='catalog-featured-kicker'>NOW FEATURING</span>
          <h1>{featuredShow.name}</h1>
          <div className='catalog-featured-meta'>
            {year && <span>{year}</span>}
            {featuredShow.genres?.slice(0, 2).map((genre) => <span key={genre}>{genre}</span>)}
            {typeof rating === 'number' && <span>{rating.toFixed(1)} / 10</span>}
          </div>
          {summary && <p>{summary}</p>}
          <div className='catalog-featured-actions'>
            <Link className='catalog-btn catalog-btn-primary' to={`/shows/${featuredShow.id}`}>View details</Link>
            <a className='catalog-btn catalog-btn-quiet' href='#catalog-results'>Browse titles</a>
          </div>
        </div>
        <div className='catalog-featured-poster' aria-hidden='true'>
          {poster ? <img src={poster} alt='' onError={() => setUnavailableImages((ids) => [...ids, featuredShow.id])}/> : <span>{featuredShow.name}</span>}
        </div>
      </div>
      {shows.length > 1 && (
        <div className='catalog-featured-controls'>
          <div className='catalog-featured-dots' role='group' aria-label='Choose featured title'>
            {shows.map((show, index) => (
              <button
                key={show.id}
                type='button'
                className={index === currentIndex ? 'is-active' : ''}
                aria-label={`Show ${show.name}`}
                aria-current={index === currentIndex ? 'true' : undefined}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>
          <div className='catalog-featured-arrows'>
            <button type='button' onClick={() => changeSlide(-1)} aria-label='Previous title'>
              <svg viewBox='0 0 24 24' aria-hidden='true'><path d='m14 5-7 7 7 7'/></svg>
            </button>
            <button type='button' onClick={() => changeSlide(1)} aria-label='Next title'>
              <svg viewBox='0 0 24 24' aria-hidden='true'><path d='m10 5 7 7-7 7'/></svg>
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
