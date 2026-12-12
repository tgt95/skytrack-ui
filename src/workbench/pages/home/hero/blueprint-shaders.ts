import * as THREE from 'three'

export const NORMAL_DEPTH_VERT = /* glsl */ `
  varying vec3 vViewNormal;
  void main() {
    vec4 localPos = vec4(position, 1.0);
    vec3 nrm = normal;
    vViewNormal = normalize(normalMatrix * nrm);
    gl_Position = projectionMatrix * modelViewMatrix * localPos;
  }
`

export const NORMAL_DEPTH_FRAG = /* glsl */ `
  varying vec3 vViewNormal;
  void main() {
    vec3 n = normalize(vViewNormal);
    if (!gl_FrontFacing) n = -n;
    gl_FragColor = vec4(n * 0.5 + 0.5, 1.0);
  }
`

export const CONTOUR_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

export const CONTOUR_FRAG = /* glsl */ `
  uniform sampler2D tNormal;
  uniform sampler2D tDepth;
  uniform vec2 uResolution;
  uniform vec3 uColor;
  uniform float uNear;
  uniform float uFar;
  uniform float uBoundRadius;
  uniform float uStepPx;
  varying vec2 vUv;

  float linearize(float fragZ) {
    return uNear + fragZ * (uFar - uNear);
  }

  float evalEdge(vec2 uv) {
    vec4 c = texture2D(tNormal, uv);
    if (c.a < 0.5) return 0.0;

    vec2 px = vec2(max(1.0, uStepPx * 0.72)) / max(uResolution, vec2(1.0));
    vec2 dirs[8];
    dirs[0] = vec2(px.x, 0.0);
    dirs[1] = vec2(-px.x, 0.0);
    dirs[2] = vec2(0.0, px.y);
    dirs[3] = vec2(0.0, -px.y);
    dirs[4] = vec2(px.x, px.y);
    dirs[5] = vec2(-px.x, px.y);
    dirs[6] = vec2(px.x, -px.y);
    dirs[7] = vec2(-px.x, -px.y);

    float skyMiss = 0.0;
    for (int i = 0; i < 8; i++) {
      if (texture2D(tNormal, uv + dirs[i]).a < 0.5) {
        skyMiss += (i < 4) ? 1.0 : 0.7;
      }
    }
    float skyAlpha = smoothstep(0.3, 1.65, skyMiss);

    vec2 seamPx = vec2(max(1.0, uStepPx)) / max(uResolution, vec2(1.0));
    float dC = linearize(texture2D(tDepth, uv).x);
    vec3 nC = normalize(c.rgb * 2.0 - 1.0);
    float depthUnit = max(0.012, uBoundRadius * 0.042);

    vec2 seamOffsets[4];
    seamOffsets[0] = vec2(seamPx.x, 0.0);
    seamOffsets[1] = vec2(0.0, seamPx.y);
    seamOffsets[2] = vec2(seamPx.x, seamPx.y);
    seamOffsets[3] = vec2(seamPx.x, -seamPx.y);

    float maxDepthJump = 0.0;
    float maxNormalDiff = 0.0;
    float seamSky = 0.0;
    for (int i = 0; i < 4; i++) {
      vec2 sampleUv = uv + seamOffsets[i];
      vec4 nSample = texture2D(tNormal, sampleUv);
      float w = (i < 2) ? 1.0 : 0.75;
      if (nSample.a < 0.5) {
        seamSky += w;
        continue;
      }
      float dN = linearize(texture2D(tDepth, sampleUv).x);
      maxDepthJump = max(maxDepthJump, (abs(dC - dN) / depthUnit) * w);
      vec3 nN = normalize(nSample.rgb * 2.0 - 1.0);
      maxNormalDiff = max(maxNormalDiff, (1.0 - max(-1.0, dot(nC, nN))) * w);
    }

    float seamAlpha = max(
      smoothstep(0.3, 1.25, seamSky),
      max(smoothstep(0.7, 1.5, maxDepthJump), smoothstep(0.18, 0.42, maxNormalDiff))
    );
    return clamp(max(skyAlpha, seamAlpha), 0.0, 1.0);
  }

  void main() {
    // 4-sample rotated-grid SSAA across the supersampled normal/depth buffer
    vec2 sub = vec2(max(0.75, uStepPx * 0.42)) / max(uResolution, vec2(1.0));
    float a0 = evalEdge(vUv + vec2(-0.35 * sub.x, -0.85 * sub.y));
    float a1 = evalEdge(vUv + vec2(0.85 * sub.x, -0.35 * sub.y));
    float a2 = evalEdge(vUv + vec2(-0.85 * sub.x, 0.35 * sub.y));
    float a3 = evalEdge(vUv + vec2(0.35 * sub.x, 0.85 * sub.y));
    float edgeAlpha = (a0 + a1 + a2 + a3) * 0.25;
    if (edgeAlpha < 0.015) discard;

    gl_FragColor = vec4(uColor, edgeAlpha);
    #include <colorspace_fragment>
  }
`

export function getContourBufferSize(cssW: number, cssH: number) {
  const scale = Math.max(3, (window.devicePixelRatio || 1) * 1.5)
  return {
    rtW: Math.min(3840, Math.max(1, Math.round(cssW * scale))),
    rtH: Math.min(3840, Math.max(1, Math.round(cssH * scale)))
  }
}

export function createContourPass(
  width: number,
  height: number,
  strokeHex: string,
  near: number,
  far: number,
  boundRadius: number
) {
  const rt = new THREE.WebGLRenderTarget(width, height, {
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
    format: THREE.RGBAFormat,
    type: THREE.UnsignedByteType,
    depthBuffer: true
  })
  rt.depthTexture = new THREE.DepthTexture(width, height)
  rt.depthTexture.type = THREE.UnsignedIntType

  const normalDepthMat = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    vertexShader: NORMAL_DEPTH_VERT,
    fragmentShader: NORMAL_DEPTH_FRAG
  })
  const contourMat = new THREE.ShaderMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
    uniforms: {
      tNormal: { value: rt.texture },
      tDepth: { value: rt.depthTexture },
      uResolution: { value: new THREE.Vector2(width, height) },
      uColor: { value: new THREE.Color(strokeHex) },
      uNear: { value: near },
      uFar: { value: far },
      uBoundRadius: { value: boundRadius },
      uStepPx: { value: 1.45 }
    },
    vertexShader: CONTOUR_VERT,
    fragmentShader: CONTOUR_FRAG
  })
  const contourScene = new THREE.Scene()
  const contourCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const quadGeom = new THREE.PlaneGeometry(2, 2)
  const quadMesh = new THREE.Mesh(quadGeom, contourMat)
  quadMesh.frustumCulled = false
  contourScene.add(quadMesh)

  return {
    rt,
    normalDepthMat,
    contourMat,
    contourScene,
    contourCam,
    disposables: [normalDepthMat, contourMat, quadGeom, rt]
  }
}
