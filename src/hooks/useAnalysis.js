import { useState, useEffect, useCallback } from "react"
import { getAiAnalysis } from "../services/api"

const useAnalysis = () => {
  const [analysis, setAnalysis] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchAnalysis = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      const response = await getAiAnalysis()
      setAnalysis(response)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAnalysis()
  }, [fetchAnalysis])

  return { analysis, isLoading, error, refetch: fetchAnalysis }
}

export default useAnalysis