export const CM_TO_M = 0.01

export interface DronePartMeta {
  label: string
  explodeOffset: [number, number, number]
  guideAnchors?: Array<[number, number, number]>
  calloutAnchor?: [number, number, number]
}

export interface ProjectedCallout {
  id: string
  label: string
  side: 'left' | 'right'
  anchorX: number
  anchorY: number
  elbowX: number
  elbowY: number
  shelfX: number
  labelY: number
}

export const PROP_NAMES = new Set(['prop1', 'prop2', 'prop3', 'prop4'])

// Compensates for the GLB blade chord offset so props rest perpendicular to arms.
export const PROP_BASE_ROTATION_DEG: Record<string, number> = {
  prop1: 40.6,
  prop2: -49.4,
  prop3: -49.4,
  prop4: 40.6
}

export const FPV_DRONE_PART_META: Record<string, DronePartMeta> = {
  frame: {
    label: 'FRAME (HTX-415)',
    explodeOffset: [0, 0, 0],
    calloutAnchor: [0.095, 0.024, 0.095]
  },
  motor1: {
    label: 'Front-Left Motor',
    explodeOffset: [-0.028, 0.018, -0.028],
    guideAnchors: [[-0.147, 0.045, -0.147]]
  },
  motor2: {
    label: 'Front-Right Motor',
    explodeOffset: [0.028, 0.018, -0.028],
    guideAnchors: [[0.147, 0.045, -0.147]]
  },
  motor3: {
    label: 'Rear-Left Motor',
    explodeOffset: [-0.028, 0.018, 0.028],
    guideAnchors: [[-0.147, 0.045, 0.147]]
  },
  motor4: {
    label: 'Rear-Right Motor',
    explodeOffset: [0.028, 0.018, 0.028],
    guideAnchors: [[0.147, 0.045, 0.147]]
  },
  prop1: {
    label: 'Propeller #1',
    explodeOffset: [-0.028, 0.062, -0.028],
    guideAnchors: [[-0.147, 0.068, -0.147]]
  },
  prop2: {
    label: 'PROPELLER',
    explodeOffset: [0.028, 0.062, -0.028],
    guideAnchors: [[0.147, 0.068, -0.147]],
    calloutAnchor: [0.147, 0.07, -0.147]
  },
  prop3: {
    label: 'Propeller #3',
    explodeOffset: [-0.028, 0.062, 0.028],
    guideAnchors: [[-0.147, 0.068, 0.147]]
  },
  prop4: {
    label: 'Propeller #4',
    explodeOffset: [0.028, 0.062, 0.028],
    guideAnchors: [[0.147, 0.068, 0.147]]
  },
  stack: {
    label: 'FC / ESC Stack',
    explodeOffset: [0, 0.028, 0],
    guideAnchors: [[0, 0.019, 0]]
  },
  missionComputer: {
    label: 'MISSION COMPUTER',
    explodeOffset: [0, 0.052, 0],
    guideAnchors: [[0.001, 0.033, 0]],
    calloutAnchor: [0.005, 0.036, 0.012]
  },
  battery: {
    label: 'BATTERY PACK',
    explodeOffset: [0, 0.088, 0],
    guideAnchors: [[0, 0.057, 0]],
    calloutAnchor: [0, 0.064, 0.018]
  },
  power: {
    label: 'Power Lead & XT60',
    explodeOffset: [-0.032, 0.034, 0],
    guideAnchors: [[-0.087, 0.045, 0]]
  },
  camera: {
    label: 'STEREO VISION CAM',
    explodeOffset: [0.056, 0.008, 0],
    guideAnchors: [[0.077, 0.02, 0]],
    calloutAnchor: [0.082, 0.024, 0]
  },
  vtx: {
    label: 'VTX Module',
    explodeOffset: [-0.036, 0.024, 0],
    guideAnchors: [[-0.06, 0.025, 0]]
  },
  receiver: {
    label: 'Radio Receiver',
    explodeOffset: [-0.03, 0.014, 0],
    guideAnchors: [[-0.058, 0.011, 0]]
  },
  antennas: {
    label: 'RF Antennas',
    explodeOffset: [-0.046, 0.05, 0],
    guideAnchors: [[-0.088, 0.052, 0]]
  },
  gps: {
    label: 'GPS MAST',
    explodeOffset: [-0.042, 0.078, 0],
    guideAnchors: [[-0.079, 0.08, 0]],
    calloutAnchor: [-0.079, 0.115, 0]
  },
  cables: {
    label: 'Wiring Harness',
    explodeOffset: [0, 0.012, 0]
  },
  armTipAccessories: {
    label: 'Arm Tip Guards & LEDs',
    explodeOffset: [0, -0.02, 0]
  },
  payload: {
    label: 'UNDERBELLY PAYLOAD',
    explodeOffset: [0, -0.048, 0],
    guideAnchors: [[0, -0.018, 0]],
    calloutAnchor: [0, -0.028, 0.024]
  },
  skids: {
    label: 'SKIDS',
    explodeOffset: [0, -0.082, 0],
    guideAnchors: [
      [-0.07, -0.03, 0],
      [0.07, -0.03, 0]
    ],
    calloutAnchor: [0.16, -0.145, 0.085]
  }
}
