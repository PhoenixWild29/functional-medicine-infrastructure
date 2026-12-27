/**
 * @jest-environment node
 *
 * isInAppPath: the one check for a destination that came from outside the
 * page. It resolves the value as a browser does, so a value that only looks
 * like a path is refused.
 */

import { OFF_SITE_PATHS } from '@/__tests__/helpers/off-site-paths'
import { isInAppPath } from '../in-app-path'

it.each([
  '/',
  '/dashboard',
  '/new-prescription?x=1',
  '/ops/pipeline?order=a#notes',
  '/login?redirectTo=%2F%2Fevil.example',
  '/dashboard?back=https://evil.example/',
  '/help/a%20topic',
])('%j is in the app', path => {
  expect(isInAppPath(path)).toBe(true)
})

it.each(OFF_SITE_PATHS)('%j is refused', path => {
  expect(isInAppPath(path)).toBe(false)
})

it.each([undefined, null, 42, {}, ['/dashboard'], '', 'dashboard', '?x=1'])('%j is not a path', value => {
  expect(isInAppPath(value)).toBe(false)
})
