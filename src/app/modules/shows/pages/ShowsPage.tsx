import {useEffect, useMemo, useState} from 'react'
import {getShows, searchShows} from '../api/tvmaze'
import {FeaturedCarousel} from '../components/FeaturedCarousel'
import {ShowSearch} from '../components/ShowSearch'
import {ShowGrid} from '../components/ShowGrid'
import {EmptyState} from '../components/EmptyState'
import {LoadingState} from '../components/LoadingState'
import {Pagination} from '../components/Pagination'
import {sampleShows} from '../data/sampleShows'
import type {Show} from '../models'

const PAGE_SIZE = 20
const FEATURED_LIMIT = 5

export function ShowsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [shows, setShows] = useState<Show[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isOfflinePreview, setIsOfflinePreview] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [requestVersion, setRequestVersion] = useState(0)
  const [page, setPage] = useState(1)

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setDebouncedQuery(searchQuery.trim()), 350)
    return () => window.clearTimeout(timeoutId)
  }, [searchQuery])

  useEffect(() => {
    const controller = new AbortController()
    const loadShows = async () => {
      setIsLoading(true)
      setHasError(false)
      try {
        const loadedShows = debouncedQuery
          ? await searchShows(debouncedQuery, controller.signal)
          : await getShows(controller.signal)
        if (!controller.signal.aborted) {
          setShows(loadedShows)
          setIsOfflinePreview(false)
        }
      } catch {
        if (!controller.signal.aborted) {
          setHasError(true)
          setIsOfflinePreview(true)
          setShows(debouncedQuery
            ? sampleShows.filter((show) => show.name.toLocaleLowerCase().includes(debouncedQuery.toLocaleLowerCase()))
            : sampleShows)
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }
    void loadShows()
    return () => controller.abort()
  }, [debouncedQuery, requestVersion])

  useEffect(() => setPage(1), [debouncedQuery])

  const isSearching = searchQuery.trim() !== debouncedQuery || isLoading
  const featuredShows = useMemo(() => shows.filter((show) => show.image?.original || show.image?.medium).slice(0, FEATURED_LIMIT), [shows])
  const pageCount = Math.max(1, Math.ceil(shows.length / PAGE_SIZE))
  const visibleShows = useMemo(() => shows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), [shows, page])

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage)
    document.getElementById('catalog-results')?.scrollIntoView({behavior: 'smooth', block: 'start'})
  }

  const showFeatured = !searchQuery.trim() && !debouncedQuery

  return (
    <div className='catalog-container'>
      {showFeatured && (
        isLoading ? (
          <div className='catalog-featured-placeholder' role='status' aria-label='Loading featured titles'/>
        ) : <FeaturedCarousel shows={featuredShows}/>
      )}

      <section className='catalog-discovery' id='catalog-results' aria-labelledby='shows-heading'>
        <div className='catalog-section-heading'>
          <div>
            <span className='catalog-section-kicker'>{debouncedQuery ? 'SEARCH' : 'CATALOG'}</span>
            <h2 id='shows-heading'>{debouncedQuery ? 'Search results' : 'Explore titles'}</h2>
          </div>
        </div>

        <ShowSearch value={searchQuery} onChange={setSearchQuery} onClear={() => {setSearchQuery(''); setDebouncedQuery('')}} />

        {hasError && (
          <div className='catalog-notice' role='alert'>
            <div><strong>Could not connect to TVmaze.</strong><span> You are viewing a {debouncedQuery ? 'filtered ' : ''}local preview. Results may be limited.</span></div>
            <button type='button' onClick={() => setRequestVersion((value) => value + 1)}>Try again</button>
          </div>
        )}
        {isOfflinePreview && <div className='catalog-sample-label'>OFFLINE PREVIEW</div>}

        {isSearching ? (
          <LoadingState label={debouncedQuery ? 'Searching shows...' : 'Loading shows...'}/>
        ) : shows.length ? (
          <>
            <ShowGrid shows={visibleShows}/>
            <Pagination page={page} pageCount={pageCount} onPageChange={handlePageChange}/>
            {!debouncedQuery && !isOfflinePreview && <p className='catalog-api-caption'>Looking for a specific title? Search the complete TVmaze catalog.</p>}
          </>
        ) : (
          <EmptyState
            title='No matches found'
            description={debouncedQuery ? `There are no results for “${debouncedQuery}”. Try another title.` : 'There are no titles to display yet.'}
          />
        )}
      </section>
    </div>
  )
}
