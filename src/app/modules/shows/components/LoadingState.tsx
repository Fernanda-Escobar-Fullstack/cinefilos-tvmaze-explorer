export function LoadingState({label = 'Loading shows...'}: {label?: string}) {
  return (
    <div className='catalog-loading' role='status' aria-live='polite'>
      <div className='catalog-grid' aria-hidden='true'>
        {Array.from({length: 8}, (_, index) => <div className='catalog-skeleton' key={index}>
          <div className='catalog-skeleton-poster'/><div className='catalog-skeleton-line'/><div className='catalog-skeleton-line short'/>
        </div>)}
      </div>
      <span className='visually-hidden'>{label}</span>
    </div>
  )
}
