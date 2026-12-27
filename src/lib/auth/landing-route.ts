// ============================================================
// Landing route — where a signed-in user goes by default
// ============================================================
//
// One source of truth for the post-login redirect (/login) and the root
// "/" redirect. The clinic admin lands on the Practice dashboard; providers
// and medical assistants on /dashboard; ops on the pipeline. The sidebar
// "Dashboard" link is untouched and still opens /dashboard for everyone.

import { isInAppPath } from './in-app-path'

export function defaultLandingRoute(appRole: string | undefined): string {
  if (appRole === 'ops_admin')    return '/ops/pipeline'
  if (appRole === 'clinic_admin') return '/practice'
  if (appRole === 'pharmacy_admin') return '/pharmacy/onboarding'
  return '/dashboard'
}

// An in-app path only (./in-app-path). A bare "/" is not a destination: it
// is the root redirect, so the role default applies.
function safeReturnTo(target: string | null | undefined): string | null {
  return isInAppPath(target) && target !== '/' ? target : null
}

/** A safe ?redirectTo / ?next target wins; otherwise the role default. */
export function postLoginDestination(
  appRole: string | undefined,
  returnTo: string | null | undefined,
): string {
  return safeReturnTo(returnTo) ?? defaultLandingRoute(appRole)
}
