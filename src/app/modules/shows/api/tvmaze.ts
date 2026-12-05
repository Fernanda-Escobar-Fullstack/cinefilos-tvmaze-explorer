import axios from 'axios'
import type {AlternateEpisode, AlternateList, Show, ShowSearchResult} from '../models'

// Only public, non-secret configuration belongs in Vite client environment variables.
const apiBaseUrl = import.meta.env.VITE_TVMAZE_API_URL || 'https://api.tvmaze.com'

const tvmazeClient = axios.create({
  baseURL: apiBaseUrl,
  timeout: 12000,
  headers: {Accept: 'application/json'},
})

/** TVmaze's /shows endpoint is indexed by API page (not UI page). */
export async function getShows(signal?: AbortSignal): Promise<Show[]> {
  const response = await tvmazeClient.get<Show[]>('/shows', {
    params: {page: 0},
    signal,
  })
  return Array.isArray(response.data) ? response.data : []
}

/** Searches the entire TVmaze catalog, not only locally loaded cards. */
export async function searchShows(query: string, signal?: AbortSignal): Promise<Show[]> {
  const response = await tvmazeClient.get<ShowSearchResult[]>('/search/shows', {
    params: {q: query},
    signal,
  })
  return Array.isArray(response.data)
    ? response.data.map((result) => result.show).filter((show) => show && Number.isInteger(show.id))
    : []
}

export async function getShowDetails(showId: number, signal?: AbortSignal): Promise<Show> {
  const response = await tvmazeClient.get<Show>(`/shows/${showId}`, {signal})
  return response.data
}

/** Retrieves every alternate ordering available for a show, such as its DVD release. */
export async function getShowAlternateLists(showId: number, signal?: AbortSignal): Promise<AlternateList[]> {
  const response = await tvmazeClient.get<AlternateList[]>(`/shows/${showId}/alternatelists`, {signal})
  return Array.isArray(response.data) ? response.data : []
}

/** Keeps the API's alternate order while embedding the complete original episode records. */
export async function getAlternateEpisodes(listId: number, signal?: AbortSignal): Promise<AlternateEpisode[]> {
  const response = await tvmazeClient.get<AlternateEpisode[]>(`/alternatelists/${listId}/alternateepisodes`, {
    params: {embed: 'episodes'},
    signal,
  })
  return Array.isArray(response.data) ? response.data : []
}
