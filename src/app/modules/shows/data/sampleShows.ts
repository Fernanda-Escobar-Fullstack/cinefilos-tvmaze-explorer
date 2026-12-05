import type {Show} from '../models'

/** Clearly labeled offline examples, never presented as live TVmaze responses. */
export const sampleShows: Show[] = [
  {
    id: 2,
    name: 'Person of Interest',
    genres: ['Action', 'Crime', 'Science-Fiction'],
    language: 'English',
    status: 'Ended',
    premiered: '2011-09-22',
    rating: {average: 8.8},
    image: {medium: 'https://static.tvmaze.com/uploads/images/medium_portrait/163/407679.jpg', original: ''},
    summary: 'Un antiguo agente y un misterioso millonario intentan prevenir delitos con ayuda de una inteligencia artificial.',
  },
  {
    id: 3,
    name: 'Bitten',
    genres: ['Drama', 'Horror', 'Romance'],
    language: 'English',
    status: 'Ended',
    premiered: '2014-01-11',
    rating: {average: 7.4},
    image: {medium: 'https://static.tvmaze.com/uploads/images/medium_portrait/0/15.jpg', original: ''},
    summary: 'Una mujer que intenta vivir lejos de su pasado sobrenatural debe regresar a su comunidad.',
  },
  {
    id: 4,
    name: 'Arrow',
    genres: ['Drama', 'Action', 'Science-Fiction'],
    language: 'English',
    status: 'Ended',
    premiered: '2012-10-10',
    rating: {average: 7.4},
    image: {medium: 'https://static.tvmaze.com/uploads/images/medium_portrait/143/358967.jpg', original: ''},
    summary: 'Tras sobrevivir en una isla, Oliver Queen regresa a su ciudad para combatir el crimen.',
  },
]
