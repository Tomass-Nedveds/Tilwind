import { isArrayOf, isDeadline, isProject, isRecord } from './guards'
import type { CurrentWeather, Deadline, Project } from './types'

const PROJECTS_URL = '/api/projects.json'
const DEADLINES_URL = '/api/deadlines.json'
const WEATHER_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=56.95&longitude=24.11&current=temperature_2m,wind_speed_10m,weather_code&timezone=Europe%2FRiga'

const TIMEOUT_MS = 8000

async function getJson(url: string, signal: AbortSignal): Promise<unknown> {
  let response: Response
  try {
    response = await fetch(url, { signal: AbortSignal.any([signal, AbortSignal.timeout(TIMEOUT_MS)]) })
  } catch (error) {
    if (error instanceof DOMException && error.name === 'TimeoutError') {
      throw new Error('The server took too long to respond.')
    }
    throw new Error('Network error: could not reach the server.')
  }

  if (!response.ok) {
    throw new Error(`The server responded with status ${response.status}.`)
  }

  try {
    const data: unknown = await response.json()
    return data
  } catch {
    throw new Error('The server did not return valid JSON.')
  }
}

export async function fetchProjects(signal: AbortSignal): Promise<Project[]> {
  const data = await getJson(PROJECTS_URL, signal)
  if (!isArrayOf(data, isProject)) {
    throw new Error('Projects came back in an unexpected format.')
  }
  return data
}

export async function fetchDeadlines(signal: AbortSignal): Promise<Deadline[]> {
  const data = await getJson(DEADLINES_URL, signal)
  if (!isArrayOf(data, isDeadline)) {
    throw new Error('Deadlines came back in an unexpected format.')
  }
  return data
}

export async function fetchWeather(signal: AbortSignal): Promise<CurrentWeather> {
  const data = await getJson(WEATHER_URL, signal)
  if (!isRecord(data) || !isRecord(data.current)) {
    throw new Error('Weather came back in an unexpected format.')
  }

  const { time, temperature_2m, wind_speed_10m, weather_code } = data.current
  if (
    typeof time !== 'string' ||
    typeof temperature_2m !== 'number' ||
    typeof wind_speed_10m !== 'number' ||
    typeof weather_code !== 'number'
  ) {
    throw new Error('Weather came back in an unexpected format.')
  }

  return {
    time,
    temperature: temperature_2m,
    windSpeed: wind_speed_10m,
    weatherCode: weather_code,
  }
}
