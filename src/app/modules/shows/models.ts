/** Fields consumed from the public TVmaze Shows API. */
export interface ShowImage {
  medium: string
  original: string
}

export interface ShowRating {
  average: number | null
}

export interface ShowNetwork {
  name: string
  country?: {name: string; code: string; timezone?: string} | null
}

export interface Show {
  id: number
  name: string
  genres: string[]
  language: string | null
  status: string
  type?: string | null
  premiered: string | null
  ended?: string | null
  runtime?: number | null
  averageRuntime?: number | null
  rating: ShowRating
  image: ShowImage | null
  summary: string | null
  officialSite?: string | null
  url?: string
  network?: ShowNetwork | null
  webChannel?: ShowNetwork | null
}

export interface ShowSearchResult {
  score: number
  show: Show
}

export interface Episode {
  id: number
  url: string
  name: string
  season: number | null
  number: number | null
  type: string
  airdate: string | null
  runtime: number | null
  rating: ShowRating
  image: ShowImage | null
  summary: string | null
}

export interface AlternateEpisode {
  id: number
  name: string
  season: number | null
  number: number | null
  type: string
  runtime: number | null
  _embedded?: {episodes?: Episode[]}
}

export interface AlternateList {
  id: number
  url: string
  dvd_release: boolean
  verbatim_order: boolean
  country_premiere: boolean
  language_premiere: boolean
  broadcast_premiere: boolean
  streaming_premiere: boolean
  language: string | null
  network: ShowNetwork | null
  webChannel: ShowNetwork | null
}
