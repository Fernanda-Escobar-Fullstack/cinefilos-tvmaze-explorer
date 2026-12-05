import type {Show} from '../models'
import {ShowCard} from './ShowCard'

export function ShowGrid({shows}: {shows: Show[]}) {
  return <div className='catalog-grid'>{shows.map((show) => <ShowCard show={show} key={show.id}/>)}</div>
}
