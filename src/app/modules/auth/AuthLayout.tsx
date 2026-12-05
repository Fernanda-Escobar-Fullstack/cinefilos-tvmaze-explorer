import {useEffect} from 'react'
import {Link, Outlet} from 'react-router-dom'

const AuthLayout = () => {
  useEffect(() => {
    const root = document.getElementById('root')
    if (root) root.style.height = '100%'
    return () => {if (root) root.style.height = 'auto'}
  }, [])

  return <div className='d-flex flex-column flex-lg-row min-vh-100 auth-responsive-shell'>
    <div className='auth-form-panel'>
      <div className='auth-topbar'>
        <Link to='/shows' className='auth-brand'>Cinefilos<span>.</span></Link>
        <Link to='/shows' className='auth-catalog-link'>Browse catalog <span aria-hidden='true'>↗</span></Link>
      </div>
      <div className='auth-form-stage'><div className='auth-card'><Outlet/></div></div>
      <div className='auth-disclaimer'>Cinefilos · Your personal TV catalog</div>
    </div>
    <aside className='auth-showcase'>
      <div className='auth-showcase-glow auth-showcase-glow-one'/>
      <div className='auth-showcase-glow auth-showcase-glow-two'/>
      <div className='auth-showcase-grid'/>
      <div className='auth-showcase-content'>
        <span className='auth-eyebrow'>WATCH · SAVE · DISCOVER</span>
        <h2 className='auth-showcase-brand'>Cinefilos<span>.</span></h2>
        <p>Your series, favorites, and release orders — all in one place.</p>
      </div>
      <div className='auth-showcase-orbit' aria-hidden='true'><span>C</span></div>
      <div className='auth-showcase-credit'>CURATED FOR STORY LOVERS</div>
    </aside>
  </div>
}

export {AuthLayout}
