import {useEffect, useState} from 'react'
import {Link, NavLink, Outlet, useLocation} from 'react-router-dom'
import {ThemeToggle} from './components/ThemeToggle'
import {FavoritesProvider} from './context/FavoritesProvider'
import {useCatalogTheme} from './hooks/useCatalogTheme'
import {useAuth} from '../auth'
import './styles/shows.css'

function CatalogLayoutContent() {
  const {theme, toggleTheme} = useCatalogTheme()
  const {currentUser} = useAuth()
  const location = useLocation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => setIsMenuOpen(false), [location.pathname])

  return (
    <div className='catalog-shell' data-theme={theme}>
      <header className='catalog-header'>
        <div className='catalog-container catalog-header-inner'>
          <Link to='/shows' className='catalog-brand' aria-label='Cinefilos, go to home'>Cinefilos</Link>
          <div className='catalog-header-actions'>
            <button
              type='button'
              className='catalog-menu-toggle'
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              aria-controls='catalog-main-navigation'
              onClick={() => setIsMenuOpen((value) => !value)}
            >
              <span/><span/><span/>
            </button>
            <nav id='catalog-main-navigation' aria-label='Main navigation' className={`catalog-nav${isMenuOpen ? ' is-open' : ''}`}>
              <NavLink to='/shows' end className={({isActive}) => isActive ? 'is-active' : ''}>Explore</NavLink>
              <NavLink to='/shows/favorites' className={({isActive}) => isActive ? 'is-active' : ''}>Favorites</NavLink>
              <NavLink to='/shows/alternate-order' className={({isActive}) => isActive ? 'is-active' : ''}>DVD Order</NavLink>
              <Link to={currentUser ? '/logout' : '/auth/login'} className='catalog-login-link'>{currentUser ? 'Log out' : 'Sign in'}</Link>
            </nav>
            <ThemeToggle theme={theme} onToggle={toggleTheme}/>
          </div>
        </div>
      </header>
      <main id='main-content' className='catalog-main'><Outlet /></main>
      <footer className='catalog-footer'>
        <div className='catalog-container catalog-footer-inner'>
          <div className='catalog-footer-identity'><strong>Cinefilos</strong><span>Designed and developed by María Fernanda Escobar Zambrana</span></div>
          <div className='catalog-footer-data'>TV data provided by <a href='https://www.tvmaze.com/' target='_blank' rel='noreferrer'>TVmaze</a> · <a href='https://www.tvmaze.com/api' target='_blank' rel='noreferrer'>About the data</a></div>
        </div>
      </footer>
    </div>
  )
}

export function ShowsLayout() {
  return <FavoritesProvider><CatalogLayoutContent /></FavoritesProvider>
}
