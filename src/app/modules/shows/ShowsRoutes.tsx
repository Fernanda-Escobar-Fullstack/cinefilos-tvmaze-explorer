import {Navigate, Route, Routes} from 'react-router-dom'
import {ShowsLayout} from './ShowsLayout'
import {ShowsPage} from './pages/ShowsPage'
import {ShowDetailsPage} from './pages/ShowDetailsPage'
import {FavoritesPage} from './pages/FavoritesPage'
import {AlternateEpisodesPage} from './pages/AlternateEpisodesPage'

export function ShowsRoutes() {
  return <Routes>
    <Route element={<ShowsLayout />}>
      <Route index element={<ShowsPage />}/>
      <Route path='favorites' element={<FavoritesPage />}/>
      <Route path='alternate-order' element={<Navigate to='/shows/180/alternate-lists/1' replace />}/>
      <Route path=':showId/alternate-lists/:listId' element={<AlternateEpisodesPage />}/>
      <Route path=':showId' element={<ShowDetailsPage />}/>
      <Route path='*' element={<Navigate to='/shows' replace />}/>
    </Route>
  </Routes>
}
