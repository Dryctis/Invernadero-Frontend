const BASE_URL = "http://localhost:3000"

const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.mensaje || `Error ${response.status}`)
  }
  return response.json()
}

export const getLatestReading = async () => {
  const response = await fetch(`${BASE_URL}/api/lecturas/ultima`)
  return handleResponse(response)
}

export const getReadingsHistory = async () => {
  const response = await fetch(`${BASE_URL}/api/lecturas`)
  return handleResponse(response)
}

export const getAiAnalysis = async () => {
  const response = await fetch(`${BASE_URL}/api/ia/analisis`)
  return handleResponse(response)
}

export const checkHealth = async () => {
  const response = await fetch(`${BASE_URL}/health`)
  return handleResponse(response)
}