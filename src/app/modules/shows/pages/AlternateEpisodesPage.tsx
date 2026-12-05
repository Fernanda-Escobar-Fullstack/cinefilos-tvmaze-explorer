import {useEffect, useMemo, useState} from 'react'
import {Link, useNavigate, useParams} from 'react-router-dom'
import {getAlternateEpisodes, getShowAlternateLists, getShowDetails} from '../api/tvmaze'
import {formatDate, stripHtml} from '../utils'
import type {AlternateEpisode, AlternateList, Show} from '../models'

function getListLabel(list: AlternateList): string {
  if (list.dvd_release) return 'DVD edition'
  if (list.streaming_premiere) return 'Streaming release'
  if (list.broadcast_premiere) return 'Broadcast order'
  if (list.country_premiere) return 'Country premiere'
  if (list.language_premiere) return 'Language premiere'
  if (list.verbatim_order) return 'Source order'
  return `Release edition ${list.id}`
}

function formatEpisodeCode(season: number | null, number: number | null): string {
  if (season == null || number == null) return 'Special'
  return `S${String(season).padStart(2, '0')} · E${String(number).padStart(2, '0')}`
}

function EpisodeCard({alternateEpisode, position}: {alternateEpisode: AlternateEpisode; position: number}) {
  const originals = alternateEpisode._embedded?.episodes ?? []
  const primaryEpisode = originals[0]
  const image = originals.find((episode) => episode.image)?.image
  const summary = originals.map((episode) => stripHtml(episode.summary)).filter(Boolean).join(' ')
  const originalCodes = originals.map((episode) => formatEpisodeCode(episode.season, episode.number)).join(' + ')
  const episodeUrl = primaryEpisode?.url

  return (
    <article className='alternate-episode-card'>
      <div className='alternate-episode-image'>
        {image ? <img src={image.original || image.medium} alt='' loading='lazy'/> : <div className='alternate-episode-placeholder' aria-hidden='true'>CINEFILOS</div>}
        <span className='alternate-position' aria-label={`Position ${position}`}>{String(position).padStart(2, '0')}</span>
      </div>
      <div className='alternate-episode-content'>
        <div className='alternate-episode-codes'>
          <span>{formatEpisodeCode(alternateEpisode.season, alternateEpisode.number)} on DVD</span>
          {originalCodes && <span>{originalCodes} on TV</span>}
        </div>
        <h2>{alternateEpisode.name || primaryEpisode?.name || 'Untitled episode'}</h2>
        <div className='alternate-episode-facts'>
          {(alternateEpisode.runtime || primaryEpisode?.runtime) && <span>{alternateEpisode.runtime || primaryEpisode?.runtime} min</span>}
          {primaryEpisode?.airdate && <span>Aired {formatDate(primaryEpisode.airdate)}</span>}
          {primaryEpisode?.rating?.average != null && <span>★ {primaryEpisode.rating.average.toFixed(1)}</span>}
        </div>
        <p>{summary || 'TVmaze does not have a synopsis for this episode yet.'}</p>
        {originals.length > 1 && <p className='alternate-merge-note'>This edition combines {originals.length} episodes from the original broadcast.</p>}
        {episodeUrl && <a href={episodeUrl} target='_blank' rel='noreferrer' className='alternate-episode-link'>View episode on TVmaze <span aria-hidden='true'>↗</span></a>}
      </div>
    </article>
  )
}

export function AlternateEpisodesPage() {
  const {showId, listId} = useParams()
  const navigate = useNavigate()
  const numericShowId = Number(showId)
  const numericListId = Number(listId)
  const hasValidIds = Number.isSafeInteger(numericShowId) && numericShowId > 0 && Number.isSafeInteger(numericListId) && numericListId > 0
  const [show, setShow] = useState<Show | null>(null)
  const [lists, setLists] = useState<AlternateList[]>([])
  const [episodes, setEpisodes] = useState<AlternateEpisode[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [requestVersion, setRequestVersion] = useState(0)

  useEffect(() => {
    if (!hasValidIds) {
      setIsLoading(false)
      setErrorMessage('This release edition address is not valid.')
      return
    }

    const controller = new AbortController()
    setIsLoading(true)
    setErrorMessage('')
    Promise.all([
      getShowDetails(numericShowId, controller.signal),
      getShowAlternateLists(numericShowId, controller.signal),
      getAlternateEpisodes(numericListId, controller.signal),
    ])
      .then(([loadedShow, loadedLists, loadedEpisodes]) => {
        if (controller.signal.aborted) return
        setShow(loadedShow)
        setLists(loadedLists)
        setEpisodes(loadedEpisodes)
      })
      .catch(() => {
        if (!controller.signal.aborted) setErrorMessage('We could not load this episode order. Check your connection and try again.')
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false)
      })

    return () => controller.abort()
  }, [hasValidIds, numericListId, numericShowId, requestVersion])

  const selectedList = useMemo(() => lists.find((list) => list.id === numericListId), [lists, numericListId])
  const totalRuntime = useMemo(() => episodes.reduce((total, episode) => total + (episode.runtime ?? episode._embedded?.episodes?.reduce((sum, item) => sum + (item.runtime ?? 0), 0) ?? 0), 0), [episodes])

  if (isLoading) {
    return <div className='catalog-container alternate-page'><div className='alternate-loading' role='status'><span className='alternate-loader'/><strong>Preparing the DVD order…</strong><span>Matching each episode with its original TV broadcast.</span></div></div>
  }

  if (errorMessage || !show) {
    return <div className='catalog-container alternate-page'><Link to='/shows' className='catalog-back-link'>← Back to catalog</Link><div className='catalog-empty' role='alert'><h1>We could not open this edition</h1><p>{errorMessage || 'The requested show is unavailable.'}</p>{hasValidIds && <button className='catalog-btn catalog-btn-primary' type='button' onClick={() => setRequestVersion((value) => value + 1)}>Try again</button>}</div></div>
  }

  return (
    <div className='alternate-page'>
      <div className='catalog-container'>
        <Link to={`/shows/${show.id}`} className='catalog-back-link'>← Back to {show.name}</Link>
        <section className='alternate-hero' aria-labelledby='alternate-title'>
          <div className='alternate-hero-copy'>
            <span className='catalog-section-kicker'>OFFICIAL RELEASE EDITION</span>
            <h1 id='alternate-title'>{show.name}: DVD Order</h1>
            <p>Watch the story in its official home-release sequence and see how every chapter compares with the original TV broadcast.</p>
            <div className='alternate-stats' aria-label='Edition summary'>
              <div><strong>{episodes.length}</strong><span>episodes</span></div>
              <div><strong>{Math.round(totalRuntime / 60)} h</strong><span>total runtime</span></div>
              <div><strong>{selectedList ? getListLabel(selectedList) : 'Release order'}</strong><span>edition type</span></div>
            </div>
          </div>
          <div className='alternate-hero-art' aria-hidden='true'>
            {show.image?.original || show.image?.medium ? <img src={show.image.original || show.image.medium} alt=''/> : <span>{show.name}</span>}
            <div className='alternate-hero-number'>01</div>
          </div>
        </section>

        {lists.length > 1 && <div className='alternate-list-picker'><label htmlFor='alternate-list'>Edition</label><select id='alternate-list' value={numericListId} onChange={(event) => navigate(`/shows/${show.id}/alternate-lists/${event.target.value}`)}>{lists.map((list) => <option value={list.id} key={list.id}>{getListLabel(list)}</option>)}</select></div>}

        <div className='alternate-intro'>
          <div><span className='catalog-section-kicker'>COMPLETE DVD SEQUENCE</span><h2>The journey, episode by episode</h2></div>
          <p>The large number marks the DVD position. Each label compares this edition with the episode's original TV slot.</p>
        </div>

        {episodes.length ? <div className='alternate-episode-list'>{episodes.map((episode, index) => <EpisodeCard alternateEpisode={episode} position={index + 1} key={episode.id}/>)}</div> : <div className='catalog-empty' role='status'><h2>This edition is empty</h2><p>TVmaze has no episodes associated with this release edition.</p></div>}

        <div className='alternate-attribution'>Data and release order provided by <a href='https://www.tvmaze.com/api' target='_blank' rel='noreferrer'>TVmaze</a>. Cinefilos preserves the selected edition's exact sequence.</div>
      </div>
    </div>
  )
}
