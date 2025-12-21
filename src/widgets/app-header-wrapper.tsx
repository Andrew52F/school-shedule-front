import { getProfileAction } from "@/src/features/auth/actions/get-profile-action"
import { getAccessTokenServer } from "@/src/shared/utils/cookies-server"
import { AppHeader } from "./app-header"

export async function AppHeaderWrapper() {
  const accessToken = await getAccessTokenServer()
  let profile = null

  if (accessToken) {
    const result = await getProfileAction()
    if (result.success && result.data) {
      profile = result.data
    }
  }

  return <AppHeader profile={profile} />
}

