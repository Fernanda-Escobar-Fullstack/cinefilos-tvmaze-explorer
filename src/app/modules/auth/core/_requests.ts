import type {AuthModel, UserModel} from './_models'

/**
 * Demo-only authentication. No production API, registration, or password reset
 * is available in this portfolio project. Never treat this token as secure.
 */
const DEMO_EMAIL = 'maria@cinefilos.dev'
const DEMO_PASSWORD = 'Cinefilos2026'
const DEMO_TOKEN = 'cinefilos-demo-only-token'

const DEMO_USER: UserModel = {
  id: 1,
  username: 'maria.escobar',
  password: undefined,
  email: DEMO_EMAIL,
  first_name: 'María Fernanda',
  last_name: 'Escobar Zambrana',
  fullname: 'María Fernanda Escobar Zambrana',
  roles: [1],
  pic: 'media/avatars/blank.png',
  language: 'es',
}

export async function login(email: string, password: string): Promise<{data: AuthModel}> {
  if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
    return {data: {api_token: DEMO_TOKEN}}
  }
  throw new Error('Invalid demo credentials')
}

export async function getUserByToken(token: string): Promise<{data: UserModel}> {
  if (token !== DEMO_TOKEN) throw new Error('Invalid demo session')
  return {data: DEMO_USER}
}
