import * as THREE from 'three'
import type { ProjectedCallout } from './fpv-drone-blueprint-data'

export interface CalloutPartSource {
  id: string
  label: string
  wrapper: THREE.Group
  calloutAnchor?: THREE.Vector3
}

/** Projects 3D callout anchors onto collision-relaxed left/right 45-degree rails. */
export function projectBlueprintCallouts(
  parts: CalloutPartSource[],
  boundsCenter: THREE.Vector3,
  camera: THREE.Camera,
  vw: number,
  vh: number
): ProjectedCallout[] {
  if (vw < 120 || vh < 120) return []
  const centerNdc = boundsCenter.clone().project(camera)
  const centerX = (centerNdc.x + 1) * 0.5 * vw
  const raw: Array<{ id: string; label: string; anchorX: number; anchorY: number }> = []
  const v = new THREE.Vector3()

  for (const p of parts) {
    if (!p.calloutAnchor) continue
    v.copy(p.calloutAnchor)
    p.wrapper.localToWorld(v)
    v.project(camera)
    if (v.z < -1 || v.z > 1) continue
    const sx = (v.x + 1) * 0.5 * vw
    const sy = (-v.y + 1) * 0.5 * vh
    if (sx < 16 || sx > vw - 16 || sy < 16 || sy > vh - 16) continue
    raw.push({ id: p.id, label: p.label.toUpperCase(), anchorX: sx, anchorY: sy })
  }
  if (!raw.length) return []

  const relax = (
    items: Array<{ id: string; label: string; anchorX: number; anchorY: number }>,
    side: 'left' | 'right'
  ): ProjectedCallout[] => {
    if (!items.length) return []
    const sorted = [...items].sort((a, b) => a.anchorY - b.anchorY)
    const minGap = 26
    const topPad = 48
    const botPad = Math.max(topPad + 20, vh - 68)
    const ys = sorted.map((it) => THREE.MathUtils.clamp(it.anchorY, topPad, botPad))
    for (let i = 1; i < ys.length; i++) ys[i] = Math.max(ys[i], ys[i - 1] + minGap)
    if (ys[ys.length - 1] > botPad) {
      ys[ys.length - 1] = botPad
      for (let i = ys.length - 2; i >= 0; i--) ys[i] = Math.max(topPad, Math.min(ys[i], ys[i + 1] - minGap))
    }
    const leftRailMin = Math.min(126, vw * 0.15)
    const leftRailMax = Math.max(leftRailMin, Math.min(148, vw * 0.175))
    const rightRailMax = Math.max(vw - 82, vw * 0.86)
    const rightRailMin = Math.min(rightRailMax, vw * 0.84)
    const shelfX =
      side === 'left'
        ? THREE.MathUtils.clamp(Math.min(...sorted.map((i) => i.anchorX)) - 36, leftRailMin, leftRailMax)
        : THREE.MathUtils.clamp(Math.max(...sorted.map((i) => i.anchorX)) + 36, rightRailMin, rightRailMax)

    return sorted.map((it, idx) => {
      const labelY = ys[idx]
      const dy = labelY - it.anchorY
      const sign = side === 'right' ? 1 : -1
      const diag = Math.min(Math.abs(dy), Math.max(8, Math.abs(shelfX - it.anchorX) - 10))
      return {
        id: it.id,
        label: it.label,
        side,
        anchorX: it.anchorX,
        anchorY: it.anchorY,
        elbowX: it.anchorX + sign * diag,
        elbowY: it.anchorY + Math.sign(dy) * diag,
        shelfX,
        labelY
      }
    })
  }

  return [
    ...relax(
      raw.filter((c) => c.anchorX < centerX),
      'left'
    ),
    ...relax(
      raw.filter((c) => c.anchorX >= centerX),
      'right'
    )
  ]
}
