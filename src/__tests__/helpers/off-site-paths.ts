// Values that must never be followed as an in-app path
// (src/lib/auth/in-app-path.ts). Shared by the tests of every place that
// takes a destination from outside the page.
export const OFF_SITE_PATHS: ReadonlyArray<string> = [
  'https://evil.example/',
  'javascript:alert(1)',
  '//evil.example',
  '/\\evil.example',
  '/\t/evil.example',
  '/\n/evil.example',
  '/\r\\evil.example',
  '\t//evil.example',
  '/.//evil.example',
  '/./\\evil.example',
  '/dashboard/..//evil.example',
]
