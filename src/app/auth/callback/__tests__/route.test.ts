/**
 * @jest-environment node
 *
 * GET /auth/callback: after the code is exchanged, ?next (or ?redirectTo)
 * is followed only when it is a path in the app; anything else goes to the
 * root, which redirects by role.
 */

import { OFF_SITE_PATHS } from '@/__tests__/helpers/off-site-paths'

const exchangeMock = jest.fn()
jest.mock('@/lib/supabase/server', () => ({
  createRouteHandlerClient: jest.fn(async () => ({ auth: { exchangeCodeForSession: (c: string) => exchangeMock(c) } })),
}))

import { GET } from '../route'

const APP = 'https://app.compoundiq.test'
const locationFor = async (params: Record<string, string>) => {
  const res = await GET(new Request(`${APP}/auth/callback?${new URLSearchParams(params)}`))
  return res.headers.get('location')
}

beforeEach(() => { exchangeMock.mockReset().mockResolvedValue({ error: null }) })

it.each(['next', 'redirectTo'])('follows ?%s to a path in the app', async name => {
  await expect(locationFor({ code: 'c', [name]: '/reset-password' })).resolves.toBe(`${APP}/reset-password`)
})

it.each(OFF_SITE_PATHS)('goes to the root for %j', async next => {
  await expect(locationFor({ code: 'c', next })).resolves.toBe(`${APP}/`)
})

it('goes to the root with no destination', async () => {
  await expect(locationFor({ code: 'c' })).resolves.toBe(`${APP}/`)
})

it('goes back to sign-in when the code is missing or refused', async () => {
  await expect(locationFor({ next: '/dashboard' })).resolves.toBe(`${APP}/login?error=auth_callback_failed`)
  exchangeMock.mockResolvedValue({ error: { message: 'expired' } })
  await expect(locationFor({ code: 'c', next: '/dashboard' })).resolves.toBe(`${APP}/login?error=auth_callback_failed`)
})
