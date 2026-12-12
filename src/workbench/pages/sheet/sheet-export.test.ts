import { afterEach, describe, expect, it, vi } from 'vitest'
import { downloadSheetRowPng } from './sheet-export'

afterEach(() => {
  document.body.replaceChildren()
  vi.restoreAllMocks()
})

describe('downloadSheetRowPng', () => {
  it('captures a PNG and triggers a local download with the requested filename', async () => {
    let downloadedFilename = ''
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) {
      downloadedFilename = this.download
    })
    const node = document.createElement('div')
    const renderPng = vi.fn().mockResolvedValue('data:image/png;base64,ZmFrZQ==')

    await downloadSheetRowPng(node, 'button-dark', renderPng)

    expect(renderPng).toHaveBeenCalledWith(node)
    expect(click).toHaveBeenCalledOnce()
    expect(downloadedFilename).toBe('button-dark.png')
  })

  it('rejects renderer failures and invalid output without starting a download', async () => {
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
    const node = document.createElement('div')

    await expect(downloadSheetRowPng(node, 'button', async () => 'data:image/jpeg;base64,ZmFrZQ==')).rejects.toThrow(
      'PNG capture did not return a PNG data URL'
    )
    await expect(
      downloadSheetRowPng(node, 'button', async () => Promise.reject(new Error('capture failed')))
    ).rejects.toThrow('capture failed')
    expect(click).not.toHaveBeenCalled()
  })
})
