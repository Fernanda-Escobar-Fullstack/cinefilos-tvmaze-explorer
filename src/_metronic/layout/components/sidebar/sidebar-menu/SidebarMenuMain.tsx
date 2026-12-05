import {SidebarMenuItem} from './SidebarMenuItem'

const SidebarMenuMain = () => <>
  <SidebarMenuItem to='/dashboard' icon='element-11' title='My dashboard' fontIcon='bi-app-indicator'/>
  <div className='menu-item'><div className='menu-content pt-8 pb-2'>
    <span className='menu-section text-muted text-uppercase fs-8 ls-1'>Public site</span>
  </div></div>
  <SidebarMenuItem to='/shows' icon='screen' title='Catalog' fontIcon='bi-film'/>
  <SidebarMenuItem to='/shows/favorites' icon='heart' title='Favorites' fontIcon='bi-heart'/>
</>

export {SidebarMenuMain}
