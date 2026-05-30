import { useState, useEffect, useCallback } from "react"
import { getLatestReading, getReadingsHistory } from "../services/api"

const POLLING_INTERVAL = 60 * 60 * 1000

const useReadings = () => {
  const [latestReading, setLatestReading] = useState(null)
  const [history, setHistory] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchData = useCallback(async () => {
    try {
      setError(null)
      const [latestResponse, historyResponse] = await Promise.all([
        getLatestReading(),
        getReadingsHistory(),
      ])
      setLatestReading(latestResponse.data)
      setHistory(historyResponse.data)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, POLLING_INTERVAL)
    return () => clearInterval(interval)
  }, [fetchData])

  return { latestReading, history, isLoading, error, refetch: fetchData }
}

export default useReadings