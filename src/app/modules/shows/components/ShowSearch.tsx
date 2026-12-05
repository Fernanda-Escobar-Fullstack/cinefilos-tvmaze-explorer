import {FormEvent} from 'react'

type ShowSearchProps = {
  value: string
  onChange: (value: string) => void
  onClear: () => void
}

export function ShowSearch({value, onChange, onClear}: ShowSearchProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => event.preventDefault()

  return (
    <form className='catalog-search' role='search' onSubmit={handleSubmit}>
      <label className='catalog-search-label' htmlFor='show-search-input'>Search shows</label>
      <div className='catalog-search-field'>
        <svg width='20' height='20' viewBox='0 0 24 24' fill='none' aria-hidden='true'>
          <circle cx='10.8' cy='10.8' r='6.7' stroke='currentColor' strokeWidth='1.8'/>
          <path d='m16 16 4.1 4.1' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round'/>
        </svg>
        <input
          id='show-search-input'
          type='search'
          autoComplete='off'
          placeholder='Search for a show by name...'
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        {value && <button type='button' className='catalog-clear' onClick={onClear} aria-label='Clear search'>Clear</button>}
      </div>
    </form>
  )
}
