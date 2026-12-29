import { describe, expect, it } from 'vitest'
import { blockmapRedirect } from '../blockmapUrl.ts'

describe('blockmapRedirect', () => {
  it('sends a numbered release blockmap to the updates release', () => {
    expect(blockmapRedirect('https://github.com/TurboNZL/turboconfig-loader/releases/download/v2026.12.8/turboconfig-loader-2026.12.8-win-x64.exe.blockmap', 'TurboNZL', 'TurboConfig-Loader'))
      .toBe('https://github.com/TurboNZL/turboconfig-loader/releases/download/updates/turboconfig-loader-2026.12.8-win-x64.exe.blockmap')
  })
  it('leaves installers, feeds and other repositories alone', () => {
    const r = (u: string) => blockmapRedirect(u, 'TurboNZL', 'turboconfig-loader')
    expect(r('https://github.com/TurboNZL/turboconfig-loader/releases/download/v2026.12.8/a.exe')).toBeNull()
    expect(r('https://github.com/TurboNZL/turboconfig-loader/releases/download/updates/latest.yml')).toBeNull()
    expect(r('https://github.com/Other/thing/releases/download/v1/a.blockmap')).toBeNull()
  })
})
