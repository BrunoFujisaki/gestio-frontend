import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router'

const initialLocationKey = 'default'

export function useGoBack(fallbackPath: string) {
  const navigate = useNavigate()
  const { key } = useLocation()

  return useCallback(() => {
    if (key === initialLocationKey) {
      void navigate(fallbackPath, { replace: true })
      return
    }
    void navigate(-1)
  }, [fallbackPath, key, navigate])
}
