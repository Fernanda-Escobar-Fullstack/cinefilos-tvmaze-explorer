import {FC, Suspense} from 'react'
import {Navigate, Route, Routes} from 'react-router-dom'
import TopBarProgress from 'react-topbar-progress-indicator'
import {getCSSVariableValue} from '../../_metronic/assets/ts/_utils'
import {WithChildren} from '../../_metronic/helpers'

const PrivateRoutes = () => (
  <Routes>
    <Route path='auth/*' element={<Navigate to='/shows' replace />} />
    <Route path='dashboard' element={<Navigate to='/shows' replace />} />
    <Route path='*' element={<Navigate to='/shows' replace />} />
  </Routes>
)

/** Keeps lazy-loaded routes visually responsive when new modules are added. */
const SuspensedView: FC<WithChildren> = ({children}) => {
  const baseColor = getCSSVariableValue('--bs-primary')
  TopBarProgress.config({barColors: {'0': baseColor}, barThickness: 1, shadowBlur: 5})
  return <Suspense fallback={<TopBarProgress />}>{children}</Suspense>
}

export {PrivateRoutes, SuspensedView}
