import { useEffect, useState } from 'react'
import { profileService } from '@/features/profile/services/profileService'

export function useProfile() {
  const [profile, setProfile] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadProfile() {
      try {
        const data = await profileService.getProfile()
        if (active) {
          setProfile(data)
        }
      } catch {
        if (active) {
          setError('No fue posible cargar el perfil. Intenta nuevamente.')
        }
      } finally {
        if (active) {
          setIsLoading(false)
        }
      }
    }

    loadProfile()

    return () => {
      active = false
    }
  }, [])

  const isEmpty = !isLoading && !error && !profile

  return { profile, isLoading, error, isEmpty }
}
