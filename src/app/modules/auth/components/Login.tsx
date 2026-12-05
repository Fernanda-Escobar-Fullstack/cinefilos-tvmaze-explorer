import {useState} from 'react'
import {Link, useNavigate} from 'react-router-dom'
import {useFormik} from 'formik'
import * as Yup from 'yup'
import clsx from 'clsx'
import {getUserByToken, login} from '../core/_requests'
import {useAuth} from '../core/Auth'

const loginSchema = Yup.object().shape({
  email: Yup.string().email('Enter a valid email address.').required('Email is required.'),
  password: Yup.string().required('Password is required.'),
})

export function Login() {
  const [isLoading, setIsLoading] = useState(false)
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)
  const {saveAuth, setCurrentUser} = useAuth()
  const navigate = useNavigate()

  const formik = useFormik({
    initialValues: {email: 'maria@cinefilos.dev', password: 'Cinefilos2026'},
    validationSchema: loginSchema,
    onSubmit: async (values, {setStatus, setSubmitting}) => {
      setIsLoading(true)
      try {
        const {data: demoAuth} = await login(values.email, values.password)
        const {data: demoUser} = await getUserByToken(demoAuth.api_token)
        saveAuth(demoAuth)
        setCurrentUser(demoUser)
        navigate('/shows', {replace: true})
      } catch {
        saveAuth(undefined)
        setStatus('The email or password is incorrect.')
      } finally {
        setSubmitting(false)
        setIsLoading(false)
      }
    },
  })

  return <form className='auth-login-form' onSubmit={formik.handleSubmit} noValidate id='demo-login-form'>
    <div className='auth-login-heading'>
      <span className='auth-login-kicker'><i/> WELCOME BACK</span>
      <h1>Sign in</h1>
      <p>Access your Cinefilos catalog and saved favorites.</p>
    </div>
    {formik.status && <div className='auth-login-error' role='alert'>{formik.status}</div>}
    <div className='auth-field'>
      <label htmlFor='demo-email'>Email address</label>
      <div className={clsx('auth-input-wrap', {'is-invalid': formik.touched.email && formik.errors.email})}>
        <span className='auth-input-icon' aria-hidden='true'>@</span>
      <input id='demo-email' type='email' autoComplete='username' {...formik.getFieldProps('email')}
        aria-invalid={Boolean(formik.touched.email && formik.errors.email)}/>
      </div>
      {formik.touched.email && formik.errors.email && <div className='auth-field-error'>{formik.errors.email}</div>}
    </div>
    <div className='auth-field'>
      <label htmlFor='demo-password'>Password</label>
      <div className={clsx('auth-input-wrap', {'is-invalid': formik.touched.password && formik.errors.password})}>
        <span className='auth-input-icon auth-lock-icon' aria-hidden='true'>◆</span>
        <input id='demo-password' type={isPasswordVisible ? 'text' : 'password'} autoComplete='current-password' {...formik.getFieldProps('password')}
          aria-invalid={Boolean(formik.touched.password && formik.errors.password)}/>
        <button type='button' className='auth-password-toggle' onClick={() => setIsPasswordVisible((value) => !value)} aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}>
          {isPasswordVisible ? 'Hide' : 'Show'}
        </button>
      </div>
      {formik.touched.password && formik.errors.password && <div className='auth-field-error'>{formik.errors.password}</div>}
    </div>
    <button type='submit' className='auth-submit' disabled={formik.isSubmitting || !formik.isValid || isLoading}>
      <span>{isLoading ? 'Signing in…' : 'Sign in'}</span><span aria-hidden='true'>→</span>
    </button>
    <div className='auth-back-link'><Link to='/shows'>← Back to public catalog</Link></div>
  </form>
}
