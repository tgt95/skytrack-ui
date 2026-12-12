export type PngRenderer = (node: HTMLElement) => Promise<string>

/** Capture one row and start a local PNG download. Capture failures reject to the caller. */
export async function downloadSheetRowPng(node: HTMLElement, filename: string, renderPng: PngRenderer) {
  const dataUrl = await renderPng(node)
  if (!dataUrl.startsWith('data:image/png')) {
    throw new Error('PNG capture did not return a PNG data URL')
  }

  const link = document.createElement('a')
  link.href = dataUrl
  link.download = filename.toLowerCase().endsWith('.png') ? filename : `${filename}.png`
  link.hidden = true
  document.body.append(link)
  link.click()
  link.remove()
}
