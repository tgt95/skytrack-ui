import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { LineSegments2 } from 'three/examples/jsm/lines/LineSegments2.js'
import { LineSegmentsGeometry } from 'three/examples/jsm/lines/LineSegmentsGeometry.js'
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js'
import { createContourPass } from './blueprint-shaders'
import { projectBlueprintCallouts, type CalloutPartSource } from './callout-projection'
import {
  CM_TO_M,
  FPV_DRONE_PART_META,
  PROP_BASE_ROTATION_DEG,
  PROP_NAMES,
  type ProjectedCallout
} from './fpv-drone-blueprint-data'

/** Adjust CAD stroke widths (CSS px) and explode spread multiplier here. */
const BLUEPRINT_STROKE = {
  creaseWidthPx: 0.35,
  contourWidthPx: 0.6
} as const

const EXPLODE_DISTANCE_SCALE = 1.38

export interface BlueprintThemeColors {
  fillHex: string
  strokeHex: string
  guideHex: string
}

export interface DroneBlueprintStage {
  readonly partCount: number
  setExplodeFactor: (factor01: number) => void
  setTheme: (theme: BlueprintThemeColors) => void
  resize: (width: number, height: number) => void
  render: (yawOffsetDeg?: number) => void
  computeCallouts: (width: number, height: number) => ProjectedCallout[]
  dispose: () => void
}

interface PartRuntime extends CalloutPartSource {
  restPos: THREE.Vector3
  explodeOffset: THREE.Vector3
}

interface GuideRecord {
  part: PartRuntime
  localAnchor: THREE.Vector3
  assembledRootPos: THREE.Vector3
  line: THREE.Line
}

function resolveAssetUrl(relPath: string): string {
  const baseUrl = import.meta.env.BASE_URL || '/'
  return `${baseUrl}${relPath.replace(/^\/+/, '')}`.replace(/\/{2,}/g, '/')
}

/** Creates an orthographic Blueprint HLR + CAD edge + dashed-guide stage for the FPV drone. */
export async function createDroneBlueprintStage(
  container: HTMLElement,
  initialTheme: BlueprintThemeColors,
  signal?: AbortSignal
): Promise<DroneBlueprintStage> {
  const width = Math.max(1, container.clientWidth)
  const height = Math.max(1, container.clientHeight)

  const response = await fetch(resolveAssetUrl('models/fpv-drone-custom.glb'), { signal })
  if (!response.ok) throw new Error(`Failed to fetch FPV drone GLB (HTTP ${response.status})`)
  const buffer = await response.arrayBuffer()
  if (signal?.aborted) throw new DOMException('Aborted', 'AbortError')

  const loader = new GLTFLoader()
  const gltfScene = await new Promise<THREE.Group>((resolve, reject) => {
    loader.parse(
      buffer,
      '',
      (parsed) => resolve(parsed.scene),
      (err) => reject(err instanceof Error ? err : new Error(String(err)))
    )
  })
  if (signal?.aborted) throw new DOMException('Aborted', 'AbortError')

  const disposables: Array<{ dispose: () => void }> = []
  const scene = new THREE.Scene()
  const root = new THREE.Group()
  scene.add(root)

  const hlrMat = new THREE.MeshBasicMaterial({
    color: initialTheme.fillHex,
    polygonOffset: true,
    polygonOffsetFactor: 2.5,
    polygonOffsetUnits: 5.0,
    depthTest: true,
    depthWrite: true,
    toneMapped: false
  })
  const creaseMat = new LineMaterial({
    color: new THREE.Color(initialTheme.strokeHex).getHex(),
    linewidth: BLUEPRINT_STROKE.creaseWidthPx,
    worldUnits: false,
    alphaToCoverage: true,
    resolution: new THREE.Vector2(width, height),
    toneMapped: false
  })
  disposables.push(hlrMat, creaseMat)

  const containerNode =
    gltfScene.children.length === 1 && !gltfScene.children[0].name ? gltfScene.children[0] : gltfScene
  const parts: PartRuntime[] = []
  const tmpBox = new THREE.Box3()
  const propCenter = new THREE.Vector3()
  const creaseOverlays: LineSegments2[] = []

  for (const srcGroup of [...containerNode.children]) {
    const id = srcGroup.name || `part_${parts.length}`
    const meta = FPV_DRONE_PART_META[id]
    const wrapper = new THREE.Group()
    wrapper.name = id

    const metricGroup = new THREE.Group()
    metricGroup.scale.setScalar(CM_TO_M)
    metricGroup.add(srcGroup)

    const hiddenDiscs: THREE.Object3D[] = []
    const meshes: THREE.Mesh[] = []
    srcGroup.traverse((obj) => {
      const mesh = obj as THREE.Mesh
      if (!mesh.isMesh || obj.userData.__helper) return
      const mat = mesh.material as THREE.MeshStandardMaterial
      if (mat && mat.transparent && mat.opacity <= 0.02) {
        hiddenDiscs.push(mesh)
        return
      }
      meshes.push(mesh)
    })

    for (const mesh of meshes) {
      if (mesh.geometry) disposables.push(mesh.geometry)
      const prevMats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
      prevMats.forEach((m) => m?.dispose())
      mesh.material = hlrMat

      const edges = new THREE.EdgesGeometry(mesh.geometry, 22)
      const posAttr = edges.getAttribute('position')
      if (posAttr && posAttr.count > 0) {
        const segGeom = new LineSegmentsGeometry()
        segGeom.setPositions(new Float32Array(posAttr.array as Float32Array))
        const overlay = new LineSegments2(segGeom, creaseMat)
        overlay.userData.__helper = true
        overlay.renderOrder = 1
        overlay.frustumCulled = false
        mesh.add(overlay)
        creaseOverlays.push(overlay)
        disposables.push(segGeom)
      }
      edges.dispose()
    }
    hiddenDiscs.forEach((disc) => disc.parent?.remove(disc))

    metricGroup.updateMatrixWorld(true)
    const propRotRad = PROP_NAMES.has(id) ? THREE.MathUtils.degToRad(PROP_BASE_ROTATION_DEG[id] ?? 0) : 0
    if (PROP_NAMES.has(id) && Math.abs(propRotRad) > 1e-5) {
      tmpBox.setFromObject(metricGroup)
      tmpBox.getCenter(propCenter)
      const spinPivot = new THREE.Group()
      spinPivot.position.set(propCenter.x, 0, propCenter.z)
      spinPivot.rotation.y = propRotRad
      metricGroup.position.set(-propCenter.x, 0, -propCenter.z)
      spinPivot.add(metricGroup)
      wrapper.add(spinPivot)
    } else {
      wrapper.add(metricGroup)
    }

    root.add(wrapper)
    const off = meta?.explodeOffset ?? [0, 0.02, 0]
    parts.push({
      id,
      label: meta?.label ?? id,
      wrapper,
      restPos: wrapper.position.clone(),
      explodeOffset: new THREE.Vector3(off[0], off[1], off[2]),
      calloutAnchor: meta?.calloutAnchor ? new THREE.Vector3(...meta.calloutAnchor) : undefined
    })
  }

  root.updateMatrixWorld(true)
  const assembledBounds = new THREE.Box3()
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh
    if (!mesh.isMesh || obj.userData.__helper) return
    tmpBox.setFromObject(mesh)
    if (!tmpBox.isEmpty()) assembledBounds.union(tmpBox)
  })
  if (!assembledBounds.isEmpty()) {
    const yShift = -assembledBounds.min.y
    root.position.y += yShift
    root.updateMatrixWorld(true)
    assembledBounds.translate(new THREE.Vector3(0, yShift, 0))
  }

  const sphere = new THREE.Sphere()
  assembledBounds.getBoundingSphere(sphere)
  const boundRadius = Math.max(0.05, sphere.radius || 0.25)
  const boundsCenter = new THREE.Vector3()
  assembledBounds.getCenter(boundsCenter)

  const dashMat = new THREE.LineDashedMaterial({
    color: initialTheme.guideHex,
    dashSize: boundRadius * 0.032,
    gapSize: boundRadius * 0.022,
    transparent: true,
    opacity: 0.78,
    depthTest: true,
    toneMapped: false
  })
  disposables.push(dashMat)

  const guideGroup = new THREE.Group()
  guideGroup.userData.__helper = true
  root.add(guideGroup)

  const guides: GuideRecord[] = []
  for (const part of parts) {
    const meta = FPV_DRONE_PART_META[part.id]
    const anchors = meta?.guideAnchors ?? (meta?.calloutAnchor ? [meta.calloutAnchor] : undefined)
    if (!anchors) continue
    for (const [ax, ay, az] of anchors) {
      const localAnchor = new THREE.Vector3(ax, ay, az)
      const worldStart = localAnchor.clone()
      part.wrapper.localToWorld(worldStart)
      const assembledRootPos = root.worldToLocal(worldStart)

      const lineGeom = new THREE.BufferGeometry()
      lineGeom.setAttribute(
        'position',
        new THREE.BufferAttribute(
          new Float32Array([
            assembledRootPos.x,
            assembledRootPos.y,
            assembledRootPos.z,
            assembledRootPos.x,
            assembledRootPos.y,
            assembledRootPos.z
          ]),
          3
        )
      )
      const line = new THREE.Line(lineGeom, dashMat)
      line.userData.__helper = true
      line.renderOrder = 2
      line.frustumCulled = false
      line.visible = false
      guideGroup.add(line)
      disposables.push(lineGeom)
      guides.push({ part, localAnchor, assembledRootPos, line })
    }
  }

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setSize(width, height)
  renderer.setClearColor(0x000000, 0)
  renderer.domElement.className = 'block h-full w-full'
  container.appendChild(renderer.domElement)

  const orthoCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.005, 30)
  const updateCameraFraming = (w: number, h: number, yawOffsetDeg: number) => {
    const aspect = Math.max(0.4, w / Math.max(1, h))
    const dist = (boundRadius * 3.05) / Math.min(1, Math.pow(Math.max(0.55, aspect), 0.7))
    const az = THREE.MathUtils.degToRad(110.1 + yawOffsetDeg)
    const el = THREE.MathUtils.degToRad(16.2)
    orthoCam.position.set(
      boundsCenter.x + Math.sin(az) * Math.cos(el) * dist,
      boundsCenter.y + Math.sin(el) * dist,
      boundsCenter.z + Math.cos(az) * Math.cos(el) * dist
    )
    orthoCam.lookAt(boundsCenter)
    const halfH = Math.max(boundRadius * 1.06, (boundRadius * 1.16) / Math.max(0.6, aspect))
    orthoCam.left = -halfH * aspect
    orthoCam.right = halfH * aspect
    orthoCam.top = halfH
    orthoCam.bottom = -halfH
    orthoCam.near = Math.max(0.002, boundRadius * 0.015)
    orthoCam.far = Math.max(10, boundRadius * 35)
    orthoCam.updateProjectionMatrix()
  }
  updateCameraFraming(width, height, 0)

  const getContourBufferSize = (cssW: number, cssH: number) => {
    const scale = Math.max(2, (window.devicePixelRatio || 1) * 1.5)
    return {
      rtW: Math.min(3840, Math.max(1, Math.round(cssW * scale))),
      rtH: Math.min(3840, Math.max(1, Math.round(cssH * scale)))
    }
  }
  const { rtW: bw, rtH: bh } = getContourBufferSize(width, height)
  const { rt: normalDepthRT, normalDepthMat, contourMat, contourScene, contourCam, disposables: passDisposables } =
    createContourPass(bw, bh, initialTheme.strokeHex, orthoCam.near, orthoCam.far, boundRadius)
  disposables.push(...passDisposables)

  let currentExplode = 0
  const endWorld = new THREE.Vector3()
  const offsetVec = new THREE.Vector3()

  const refreshGuides = () => {
    root.updateMatrixWorld(true)
    const show = currentExplode > 0.008
    for (const rec of guides) {
      if (!show) {
        rec.line.visible = false
        continue
      }
      endWorld.copy(rec.localAnchor)
      rec.part.wrapper.localToWorld(endWorld)
      const endRoot = root.worldToLocal(endWorld)
      if (rec.assembledRootPos.distanceTo(endRoot) < 1e-4) {
        rec.line.visible = false
        continue
      }
      const posAttr = rec.line.geometry.getAttribute('position') as THREE.BufferAttribute
      posAttr.setXYZ(0, rec.assembledRootPos.x, rec.assembledRootPos.y, rec.assembledRootPos.z)
      posAttr.setXYZ(1, endRoot.x, endRoot.y, endRoot.z)
      posAttr.needsUpdate = true
      rec.line.computeLineDistances()
      rec.line.visible = true
    }
  }

  return {
    partCount: parts.length,
    setExplodeFactor: (factor01: number) => {
      currentExplode = THREE.MathUtils.clamp(factor01, 0, 1)
      for (const p of parts) {
        offsetVec.copy(p.explodeOffset).multiplyScalar(currentExplode * EXPLODE_DISTANCE_SCALE)
        p.wrapper.position.copy(p.restPos).add(offsetVec)
      }
      refreshGuides()
    },
    setTheme: (theme: BlueprintThemeColors) => {
      hlrMat.color.set(theme.fillHex)
      creaseMat.color.set(theme.strokeHex)
      dashMat.color.set(theme.guideHex)
      contourMat.uniforms.uColor.value.set(theme.strokeHex)
    },
    resize: (w: number, h: number) => {
      const safeW = Math.max(1, Math.round(w))
      const safeH = Math.max(1, Math.round(h))
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      renderer.setSize(safeW, safeH)
      creaseMat.resolution.set(safeW, safeH)
      const { rtW, rtH } = getContourBufferSize(safeW, safeH)
      normalDepthRT.setSize(rtW, rtH)
      updateCameraFraming(safeW, safeH, 0)
    },
    render: (yawOffsetDeg = 0) => {
      const w = renderer.domElement.clientWidth || width
      const h = renderer.domElement.clientHeight || height
      updateCameraFraming(w, h, yawOffsetDeg)

      creaseOverlays.forEach((obj) => (obj.visible = false))
      guideGroup.visible = false
      scene.overrideMaterial = normalDepthMat
      renderer.setRenderTarget(normalDepthRT)
      renderer.setClearColor(0x8080ff, 0)
      renderer.clear()
      renderer.render(scene, orthoCam)

      scene.overrideMaterial = null
      renderer.setRenderTarget(null)
      renderer.setClearColor(0x000000, 0)
      creaseOverlays.forEach((obj) => (obj.visible = true))
      guideGroup.visible = true
      refreshGuides()

      renderer.autoClear = true
      renderer.clear()
      renderer.render(scene, orthoCam)

      const rtScale = normalDepthRT.width / Math.max(1, w)
      contourMat.uniforms.uResolution.value.set(normalDepthRT.width, normalDepthRT.height)
      contourMat.uniforms.uNear.value = orthoCam.near
      contourMat.uniforms.uFar.value = orthoCam.far
      contourMat.uniforms.uStepPx.value = Math.max(1, rtScale * BLUEPRINT_STROKE.contourWidthPx)
      renderer.autoClear = false
      renderer.render(contourScene, contourCam)
      renderer.autoClear = true
    },
    computeCallouts: (vw: number, vh: number) => {
      root.updateMatrixWorld(true)
      return projectBlueprintCallouts(parts, boundsCenter, orthoCam, vw, vh)
    },
    dispose: () => {
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      renderer.domElement.remove()
    }
  }
}
