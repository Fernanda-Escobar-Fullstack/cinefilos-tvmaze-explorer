import {Link} from 'react-router-dom'

export function EmptyState({title, description, action}: {title: string; description: string; action?: {label: string; to: string}}) {
  return (
    <div className='catalog-empty' role='status'>
      <h3>{title}</h3>
      <p>{description}</p>
      {action && <Link className='catalog-btn catalog-btn-primary' to={action.to}>{action.label}</Link>}
    </div>
  )
}
