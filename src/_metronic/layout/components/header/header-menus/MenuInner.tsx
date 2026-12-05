import {MenuItem} from './MenuItem'

export function MenuInner() {
  return <>
    <MenuItem title='My dashboard' to='/dashboard' />
    <MenuItem title='Catalog' to='/shows' />
    <MenuItem title='Favorites' to='/shows/favorites' />
  </>
}
