import { profileMock } from '@/features/profile/data/profileMock'

const PROFILE_DELAY_MS = 180

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export const profileService = {
  async getProfile() {
    await wait(PROFILE_DELAY_MS)
    return { ...profileMock, stats: { ...profileMock.stats } }
  },
}
