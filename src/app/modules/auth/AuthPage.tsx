import {Navigate, Route, Routes} from 'react-router-dom'
import {Login} from './components/Login'
import {AuthLayout} from './AuthLayout'

/** Only the demo sign-in is available; the template has no user backend. */
const AuthPage = () => <Routes>
  <Route element={<AuthLayout />}>
    <Route path='login' element={<Login />} />
    <Route path='*' element={<Navigate to='/auth/login' replace/>} />
  </Route>
</Routes>

export {AuthPage}
