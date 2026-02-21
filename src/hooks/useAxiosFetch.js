import { useState, useEffect, useCallback } from 'react'
import axiosClient from '../api/axiosClient'

/**
 * Example hook for data fetching with Axios.
 * For production, consider react-query or RTK Query instead.
 */
export function useAxiosFetch(url, options = {}) {
  const { enabled = true, ...axiosOptions } = options
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [refetchTrigger, setRefetchTrigger] = useState(0)

  const refetch = useCallback(() => {
    setRefetchTrigger((t) => t + 1)
  }, [])

  useEffect(() => {
    if (!url || !enabled) return

    const controller = new AbortController()
    setLoading(true)
    setError(null)

    axiosClient
      .get(url, { signal: controller.signal, ...axiosOptions })
      .then((res) => {
        setData(res.data)
        setError(null)
      })
      .catch((err) => {
        if (err.name !== 'CanceledError') setError(err)
      })
      .finally(() => setLoading(false))

    return () => controller.abort()
  }, [url, enabled, refetchTrigger])

  return { data, loading, error, refetch }
}
