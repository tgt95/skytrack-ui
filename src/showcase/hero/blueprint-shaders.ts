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

  void main() {
    vec4 c = texture2D(tNormal, vUv);
    if (c.a < 0.5) discard;

    vec2 skyPx = vec2(max(1.0, uStepPx * 0.65)) / max(uResolution, vec2(1.0));
    vec2 skyOffsets[4];
    skyOffsets[0] = vec2(skyPx.x, 0.0);
    skyOffsets[1] = vec2(-skyPx.x, 0.0);
    skyOffsets[2] = vec2(0.0, skyPx.y);
    skyOffsets[3] = vec2(0.0, -skyPx.y);

    bool hit = false;
    for (int i = 0; i < 4; i++) {
      if (texture2D(tNormal, vUv + skyOffsets[i]).a < 0.5) {
        hit = true;
        break;
      }
    }

    if (!hit) {
      vec2 seamPx = vec2(max(1.0, uStepPx)) / max(uResolution, vec2(1.0));
      float dC = linearize(texture2D(tDepth, vUv).x);
      vec3 nC = normalize(c.rgb * 2.0 - 1.0);
      float depthUnit = max(0.012, uBoundRadius * 0.042);

      vec2 seamOffsets[2];
      seamOffsets[0] = vec2(seamPx.x, 0.0);
      seamOffsets[1] = vec2(0.0, seamPx.y);

      for (int i = 0; i < 2; i++) {
        vec2 sampleUv = vUv + seamOffsets[i];
        vec4 nSample = texture2D(tNormal, sampleUv);
        if (nSample.a < 0.5) {
          hit = true;
          break;
        }
        float dN = linearize(texture2D(tDepth, sampleUv).x);
        float depthJump = abs(dC - dN) / depthUnit;
        vec3 nN = normalize(nSample.rgb * 2.0 - 1.0);
        float nDiff = 1.0 - max(-1.0, dot(nC, nN));
        if (depthJump > 1.15 || nDiff > 0.32) {
          hit = true;
          break;
        }
      }
    }

    if (!hit) discard;
    gl_FragColor = vec4(uColor, 1.0);
    #include <colorspace_fragment>
  }
`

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
