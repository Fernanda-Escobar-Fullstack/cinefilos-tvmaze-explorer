import {useEffect, useState} from 'react'
import {Link, useParams} from 'react-router-dom'
import {getShowAlternateLists, getShowDetails} from '../api/tvmaze'
import {FavoriteButton} from '../components/FavoriteButton'
import {sampleShows} from '../data/sampleShows'
import {formatDate, stripHtml} from '../utils'
import type {AlternateList, Show} from '../models'

function getAlternateListLabel(list: AlternateList): string {
  if (list.dvd_release) return 'View DVD order'
  if (list.streaming_premiere) return 'View streaming order'
  if (list.broadcast_premiere) return 'View broadcast order'
  if (list.country_premiere) return 'View country release order'
  if (list.language_premiere) return 'View language release order'
  return `View edition ${list.id}`
}

export function ShowDetailsPage() {
  const {showId} = useParams()
  const numericId = Number(showId)
  const isValidId = Number.isSafeInteger(numericId) && numericId > 0
  const [show, setShow] = useState<Show | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [requestVersion, setRequestVersion] = useState(0)
  const [alternateLists, setAlternateLists] = useState<AlternateList[]>([])

  useEffect(() => {
    if (!isValidId) {
      setIsLoading(false)
      setShow(null)
      setErrorMessage('This show address is not valid.')
      return
    }
    const controller = new AbortController()
    setIsLoading(true)
    setErrorMessage('')
    void getShowDetails(numericId, controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) setShow(result)
      })
      .catch(() => {
        if (controller.signal.aborted) return
        const offlineShow = sampleShows.find((item) => item.id === numericId)
        if (offlineShow) setShow(offlineShow)
        setErrorMessage(offlineShow ? 'Could not connect to TVmaze. You are viewing local preview data.' : 'We could not load the details. Check your connection and try again.')
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false)
      })
    return () => controller.abort()
  }, [numericId, isValidId, requestVersion])

  useEffect(() => {
    if (!isValidId) return
    const controller = new AbortController()
    void getShowAlternateLists(numericId, controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) setAlternateLists(result)
      })
      .catch(() => {
        if (!controller.signal.aborted) setAlternateLists([])
      })
    return () => controller.abort()
  }, [numericId, isValidId])

  return <div className='catalog-container catalog-detail-page'>
    <Link to='/shows' className='catalog-back-link'>← Back to catalog</Link>
    {isLoading ? <div className='catalog-detail-loading' role='status'>Loading show details...</div> : show ? (
      <>
        {errorMessage && <div className='catalog-notice' role='alert'>{errorMessage}</div>}
        <div className='catalog-detail'>
          <div className='catalog-detail-poster'>
            {show.image?.original || show.image?.medium ? <img src={show.image.original || show.image.medium} alt={`${show.name} poster`} /> : <div className='catalog-no-poster'>No image available</div>}
          </div>
          <div className='catalog-detail-body'>
            <span className='catalog-section-kicker'>SHOW PROFILE</span>
            <h1>{show.name}</h1>
            <div className='catalog-detail-meta'>
              <span>{show.premiered?.slice(0, 4) || 'No date'}</span>
              <span>{show.language || 'Language unavailable'}</span>
              {show.rating?.average != null && <span>★ {show.rating.average.toFixed(1)} / 10</span>}
            </div>
            <div className='catalog-genres catalog-detail-genres'>{show.genres?.length ? show.genres.map((genre) => <span key={genre}>{genre}</span>) : <span>No genre</span>}</div>
            <h2>Synopsis</h2>
            <p className='catalog-detail-summary'>{stripHtml(show.summary) || 'This show does not have a synopsis yet.'}</p>
            <div className='catalog-detail-facts'>
              <div><span>Premiered</span><strong>{formatDate(show.premiered)}</strong></div>
              <div><span>Status</span><strong>{show.status || 'Unavailable'}</strong></div>
              <div><span>Average runtime</span><strong>{show.averageRuntime || show.runtime ? `${show.averageRuntime || show.runtime} min` : 'Unavailable'}</strong></div>
              <div><span>Network / platform</span><strong>{show.network?.name || show.webChannel?.name || 'Unavailable'}</strong></div>
            </div>
            <div className='catalog-detail-actions'>
              <div className='catalog-detail-favorite'><FavoriteButton showId={show.id}/><span>Save or remove from favorites</span></div>
              {show.url && <a className='catalog-btn catalog-btn-secondary' href={show.url} target='_blank' rel='noreferrer'>View on TVmaze ↗</a>}
            </div>
          </div>
        </div>
        {alternateLists.length > 0 && <section className='catalog-alternate-callout' aria-labelledby='alternate-orders-heading'>
          <div><span className='catalog-section-kicker'>MORE WAYS TO WATCH</span><h2 id='alternate-orders-heading'>Discover this show's release editions</h2><p>Explore official DVD, streaming, or broadcast sequences and compare them with the original TV order.</p></div>
          <div className='catalog-alternate-links'>{alternateLists.map((list) => <Link className='catalog-btn catalog-btn-secondary' to={`/shows/${show.id}/alternate-lists/${list.id}`} key={list.id}>{getAlternateListLabel(list)} →</Link>)}</div>
        </section>}
      </>
    ) : (
      <div className='catalog-empty' role='alert'>
        <h2>Details unavailable</h2>
        <p>{errorMessage}</p>
        {isValidId && <button type='button' className='catalog-btn catalog-btn-primary' onClick={() => setRequestVersion((value) => value + 1)}>Try again</button>}
      </div>
    )}
  </div>
}
