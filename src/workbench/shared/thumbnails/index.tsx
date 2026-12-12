import { DataDisplayThumbnail } from '@/workbench/shared/thumbnails/data-display'
import { FormThumbnail } from '@/workbench/shared/thumbnails/forms'
import { NavigationThumbnail } from '@/workbench/shared/thumbnails/navigation-overlays'
import { OverlayThumbnail } from '@/workbench/shared/thumbnails/overlay-preview'
import { ComponentPlaceholder } from '@/workbench/shared/thumbnails/shell-preview'
import type { DemoMeta } from '@/workbench/shared/demo'

export function ThumbnailPreview({ demo }: { demo: DemoMeta }) {
  return (
    FormThumbnail({ demo }) ??
    DataDisplayThumbnail({ demo }) ??
    NavigationThumbnail({ demo }) ??
    (demo.id === 'alert' ? demo.variants[0]?.render() : null) ??
    (demo.group === 'Overlays' ? <OverlayThumbnail demo={demo} /> : null) ??
    (demo.id === 'dropzone' ? demo.variants[0]?.render() : null) ??
    (demo.group === 'UI shell' ? <ComponentPlaceholder demo={demo} /> : null) ??
    demo.variants[0]?.render()
  )
}
