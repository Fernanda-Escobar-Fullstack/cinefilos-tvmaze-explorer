import {FC} from 'react'
import {BrowserRouter, Navigate, Route, Routes} from 'react-router-dom'
import {App} from '../App'
import {AuthPage, Logout, useAuth} from '../modules/auth'
import {ErrorsPage} from '../modules/errors/ErrorsPage'
import {ShowsRoutes} from '../modules/shows'
import {PrivateRoutes} from './PrivateRoutes'

const {BASE_URL} = import.meta.env

/** Public routes always stay accessible, including after demo sign-in. */
const AppRoutes: FC = () => {
  const {currentUser} = useAuth()
  return (
    <BrowserRouter basename={BASE_URL}>
      <Routes>
        <Route element={<App />}>
          <Route path='shows/*' element={<ShowsRoutes />} />
          <Route path='cartelera/*' element={<Navigate to='/shows' replace />} />
          <Route path='error/*' element={<ErrorsPage />} />
          <Route path='logout' element={<Logout />} />
          {currentUser ? (
            <>
              <Route path='/*' element={<PrivateRoutes />} />
              <Route index element={<Navigate to='/shows' replace />} />
            </>
          ) : (
            <>
              <Route path='auth/*' element={<AuthPage />} />
              <Route path='dashboard' element={<Navigate to='/auth/login' replace />} />
              <Route path='*' element={<Navigate to='/shows' replace />} />
            </>
          )}
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export {AppRoutes}
