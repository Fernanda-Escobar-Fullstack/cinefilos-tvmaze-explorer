import {useEffect, useState} from 'react'
import {Link} from 'react-router-dom'
import {getShowDetails} from '../api/tvmaze'
import {EmptyState} from '../components/EmptyState'
import {LoadingState} from '../components/LoadingState'
import {ShowGrid} from '../components/ShowGrid'
import {useFavorites} from '../context/useFavorites'
import {sampleShows} from '../data/sampleShows'
import type {Show} from '../models'

export function FavoritesPage() {
  const {favoriteIds, clearFavorites} = useFavorites()
  const [favoriteShows, setFavoriteShows] = useState<Show[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isOffline, setIsOffline] = useState(false)
  const [isClearConfirmationVisible, setIsClearConfirmationVisible] = useState(false)
  const key = favoriteIds.join(',')

  useEffect(() => {
    const controller = new AbortController()
    if (!favoriteIds.length) {
      setFavoriteShows([])
      setIsLoading(false)
      return () => controller.abort()
    }
    setIsLoading(true)
    setIsOffline(false)
    const loadFavorites = async () => {
      const results = await Promise.allSettled(favoriteIds.map((id) => getShowDetails(id, controller.signal)))
      if (controller.signal.aborted) return
      const completeShows = results.flatMap((result, index) => {
        if (result.status === 'fulfilled') return [result.value]
        return sampleShows.filter((show) => show.id === favoriteIds[index])
      })
      setIsOffline(results.some((result) => result.status === 'rejected'))
      setFavoriteShows(completeShows)
      setIsLoading(false)
    }
    void loadFavorites()
    return () => controller.abort()
    // key is an intentional stable snapshot of the ID list.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  return <div className='catalog-container catalog-favorites-page'>
    <Link to='/shows' className='catalog-back-link'>← Back to catalog</Link>
    <div className='catalog-section-heading catalog-favorites-heading'>
      <div><div className='catalog-section-kicker'>YOUR PERSONAL LIST</div><h1>My favorites</h1><p>Save the shows you care about and find them again anytime.</p></div>
      {favoriteIds.length > 0 && (
        isClearConfirmationVisible ? <div className='catalog-clear-confirmation' role='group' aria-label='Confirm clearing favorites'>
          <span>Remove all?</span>
          <button type='button' onClick={() => {clearFavorites(); setIsClearConfirmationVisible(false)}}>Yes, clear</button>
          <button type='button' onClick={() => setIsClearConfirmationVisible(false)}>Cancel</button>
        </div> : <button type='button' className='catalog-clear-favorites' onClick={() => setIsClearConfirmationVisible(true)}>Clear favorites</button>
      )}
    </div>
    {!favoriteIds.length ? (
      <EmptyState title='No favorites yet' description='Select the heart on any show to save it in this browser.' action={{label: 'Explore shows', to: '/shows'}} />
    ) : isLoading ? <LoadingState label='Loading favorites...'/> : (
      <>
        {isOffline && <div className='catalog-notice' role='status'>Some favorites could not be retrieved from TVmaze. A few titles may be unavailable.</div>}
        {favoriteShows.length ? <ShowGrid shows={favoriteShows}/> : <EmptyState title='We could not load your favorites' description='Check your connection and reopen this page.'/>}
      </>
    )}
  </div>
}
