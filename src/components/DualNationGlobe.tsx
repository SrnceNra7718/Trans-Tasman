import React, { useEffect, useRef, useCallback } from 'react';
import * as THREE from 'three';
import { generateGlobeTexture, generateCloudsTexture } from '../utils/globeTexture';
import {
  CITIES_DATA,
  CORRIDOR_CONNECTIONS,
  GLOBAL_ORIGIN_HUBS,
  GLOBAL_MIGRATION_ARCS,
  CityHub,
  GlobalOriginHub
} from '../data/migrationData';

interface DualNationGlobeProps {
  scrollProgress: number;
  onWaypointClick?: (progress: number) => void;
  onSelectNation?: (nation: 'AU' | 'NZ' | null) => void;
  onSelectCity?: (city: CityHub | null) => void;
  selectedCityId?: string | null;
}

// Base Globe Sphere Radius
export const GLOBE_RADIUS = 100;

// Convert Lat/Lon to 3D Sphere Vector3
export function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

// Convert 3D Sphere Vector3 back to Lat/Lon
export function vector3ToLatLon(vec: THREE.Vector3, radius: number): { lat: number; lon: number } {
  const normalized = vec.clone().normalize();
  const lat = 90 - Math.acos(Math.max(-1, Math.min(1, normalized.y))) * (180 / Math.PI);
  let theta = Math.atan2(normalized.z, -normalized.x) * (180 / Math.PI);
  let lon = theta - 180;
  while (lon < -180) lon += 360;
  while (lon > 180) lon -= 360;
  return { lat, lon };
}

// Target locked rotation where Australia and New Zealand face front and center
const TARGET_LOCKED_ROT_Y = 2.01;
const TARGET_LOCKED_ROT_X = 0.12;

interface ScrollKeyframe {
  progress: number;
  camPos: THREE.Vector3;
  lookAt: THREE.Vector3;
  title: string;
  desc: string;
}

const SCROLL_KEYFRAMES: ScrollKeyframe[] = [
  {
    progress: 0.0,
    camPos: new THREE.Vector3(0, 0, 310), // Full globe completely in view, perfectly centered
    lookAt: new THREE.Vector3(0, 0, 0),
    title: 'Global Earth Overview',
    desc: 'Complete globe view showing worldwide flight pathways and continents'
  },
  {
    progress: 0.35,
    camPos: new THREE.Vector3(-2, -26, 275), // Gently finding the Southern Hemisphere
    lookAt: new THREE.Vector3(-2, -26, 25),
    title: 'Locating Australasia',
    desc: 'Aligning toward Australia and New Zealand'
  },
  {
    progress: 0.70,
    camPos: new THREE.Vector3(-5, -46, 230), // Approaching Australia & New Zealand
    lookAt: new THREE.Vector3(-5, -47, 50),
    title: 'Approaching Trans-Tasman Corridor',
    desc: 'Flight corridors converging on Australia and New Zealand'
  },
  {
    progress: 1.0,
    camPos: new THREE.Vector3(-7, -56, 192), // Fully focused on Australia & New Zealand
    lookAt: new THREE.Vector3(-6, -55, 66),
    title: 'Australia & New Zealand Focus',
    desc: 'Focused perspective on Australia and New Zealand Trans-Tasman connections'
  }
];

// Smooth interpolation along keyframes with silky ease
function sampleScrollKeyframe(p: number): {
  camPos: THREE.Vector3;
  lookAt: THREE.Vector3;
  activeKeyframe: ScrollKeyframe;
} {
  const clamped = Math.max(0, Math.min(1, p));
  let idx = 0;
  for (let i = 0; i < SCROLL_KEYFRAMES.length - 1; i++) {
    if (clamped >= SCROLL_KEYFRAMES[i].progress && clamped <= SCROLL_KEYFRAMES[i + 1].progress) {
      idx = i;
      break;
    }
  }

  const k1 = SCROLL_KEYFRAMES[idx];
  const k2 = SCROLL_KEYFRAMES[idx + 1] || k1;
  const segSpan = k2.progress - k1.progress;
  const rawT = segSpan > 0 ? (clamped - k1.progress) / segSpan : 0;
  // Smoothstep easing for silky camera glide
  const t = rawT * rawT * (3 - 2 * rawT);

  const camPos = new THREE.Vector3().lerpVectors(k1.camPos, k2.camPos, t);
  const lookAt = new THREE.Vector3().lerpVectors(k1.lookAt, k2.lookAt, t);

  return {
    camPos,
    lookAt,
    activeKeyframe: t > 0.5 ? k2 : k1
  };
}

/**
 * GreatCircleFlightCurve
 * Calculates an elevated spherical trajectory along the true geodesic (great circle) between two locations.
 * Guaranteed to never dip inside the globe, ensuring high surface-level and upper-atmospheric flight
 * visibility across continents and oceans from any camera perspective.
 */
class GreatCircleFlightCurve extends THREE.Curve<THREE.Vector3> {
  pFrom: THREE.Vector3;
  pTo: THREE.Vector3;
  uFrom: THREE.Vector3;
  uTo: THREE.Vector3;
  angle: number;
  maxAltitude: number;
  hFrom: number;
  hTo: number;

  constructor(pFrom: THREE.Vector3, pTo: THREE.Vector3, maxAltitude: number, hFrom = 3.5, hTo = 1.0) {
    super();
    this.pFrom = pFrom.clone();
    this.pTo = pTo.clone();
    this.uFrom = pFrom.clone().normalize();
    this.uTo = pTo.clone().normalize();
    this.angle = Math.max(0.0001, this.uFrom.angleTo(this.uTo));
    this.maxAltitude = maxAltitude;
    this.hFrom = hFrom;
    this.hTo = hTo;
  }

  getPoint(t: number, optionalTarget = new THREE.Vector3()): THREE.Vector3 {
    const clampedT = Math.max(0, Math.min(1, t));
    const sinAngle = Math.sin(this.angle);
    let unitVec: THREE.Vector3;
    if (sinAngle < 0.001) {
      unitVec = this.uFrom.clone();
    } else {
      const a = Math.sin((1 - clampedT) * this.angle) / sinAngle;
      const b = Math.sin(clampedT * this.angle) / sinAngle;
      unitVec = this.uFrom.clone().multiplyScalar(a).add(this.uTo.clone().multiplyScalar(b)).normalize();
    }

    // Base elevation interpolates smoothly between origin pin height and destination marker height
    const baseElev = (1 - clampedT) * this.hFrom + clampedT * this.hTo;

    // Sinusoidal cruising altitude with smooth medium-high flight ceiling (sin^0.8)
    const sinT = Math.sin(Math.PI * clampedT);
    const flightAltitude = Math.pow(sinT, 0.8) * this.maxAltitude;

    const totalRadius = GLOBE_RADIUS + baseElev + flightAltitude;
    return optionalTarget.copy(unitVec.multiplyScalar(totalRadius));
  }
}

/**
 * Procedural 3D Mini Airplane model.
 * Realistic commercial passenger jet with fuselage, aerodynamic nose cone (head),
 * cockpit visor, swept-back wings with continent livery accents, vertical tail fin,
 * horizontal stabilizers (tail), twin jet engines with glowing thruster exhaust,
 * and port/starboard/tail aviation navigation beacons.
 * 
 * Coordinate System:
 * - Forward Flight Heading (+Z): Head / Cockpit Nose points forward toward destination (Australia & NZ)
 * - Trailing Flight Path (-Z): Tail cone, vertical fin, elevators, and engine exhausts point backward
 * - Surface Normal (+Y): Vertical stabilizer fin and cabin roof point upward away from Earth
 * - Wing Span (±X): Left/Right wings spread horizontally level with Earth curvature
 */
function createMiniAirplane(accentColor: string | number = 0x38bdf8): THREE.Group {
  const plane = new THREE.Group();

  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    emissive: 0x334155,
    emissiveIntensity: 0.25,
    metalness: 0.6,
    roughness: 0.25
  });

  // 1. Center Fuselage (cylinder along Z axis from z = -0.8 to +0.8)
  const bodyGeo = new THREE.CylinderGeometry(0.24, 0.24, 1.6, 12);
  bodyGeo.rotateX(Math.PI / 2);
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  plane.add(body);

  // 2. Aerodynamic Cockpit Nose Cone (Head: apex pointing forward toward +Z)
  const noseGeo = new THREE.ConeGeometry(0.24, 0.75, 12);
  noseGeo.rotateX(Math.PI / 2); // apex rotated from +Y to forward +Z
  const nose = new THREE.Mesh(noseGeo, bodyMat);
  nose.position.set(0, 0, 1.175);
  plane.add(nose);

  // 3. Cockpit Windshield (Dark visor glass at front cabin top)
  const cockpitGeo = new THREE.BoxGeometry(0.26, 0.12, 0.36);
  const cockpitMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
  const cockpit = new THREE.Mesh(cockpitGeo, cockpitMat);
  cockpit.position.set(0, 0.15, 0.85);
  plane.add(cockpit);

  // 4. Tail Cone (Tail: tapered backward toward -Z)
  const tailGeo = new THREE.ConeGeometry(0.24, 0.75, 12);
  tailGeo.rotateX(-Math.PI / 2); // apex rotated from +Y to backward -Z
  const tail = new THREE.Mesh(tailGeo, bodyMat);
  tail.position.set(0, 0, -1.175);
  plane.add(tail);

  // 5. Swept-Back Main Wings (extending along ±X, swept backward toward -Z)
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, 0.45); // leading root forward toward +Z
  wingShape.lineTo(1.65, -0.35); // right wing leading tip swept backward
  wingShape.lineTo(1.58, -0.60); // right wing trailing tip
  wingShape.lineTo(0.22, -0.15); // right wing trailing root
  wingShape.lineTo(-0.22, -0.15); // left wing trailing root
  wingShape.lineTo(-1.58, -0.60); // left wing trailing tip
  wingShape.lineTo(-1.65, -0.35); // left wing leading tip swept backward
  wingShape.closePath();

  const wingGeo = new THREE.ShapeGeometry(wingShape);
  wingGeo.rotateX(Math.PI / 2); // maps shape Y to 3D +Z
  const wingMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(accentColor),
    emissive: new THREE.Color(accentColor),
    emissiveIntensity: 0.65,
    metalness: 0.7,
    roughness: 0.2,
    side: THREE.DoubleSide
  });
  const wings = new THREE.Mesh(wingGeo, wingMat);
  wings.position.set(0, 0.02, 0);
  plane.add(wings);

  // 6. Vertical Tail Fin (Rudder) (standing up along +Y, swept back toward -Z)
  const finShape = new THREE.Shape();
  finShape.moveTo(-0.45, 0); // front base at -Z
  finShape.lineTo(-1.20, 0); // rear base at -Z
  finShape.lineTo(-1.35, 0.70); // top trailing tip
  finShape.lineTo(-1.10, 0.70); // top leading tip
  finShape.closePath();

  const finGeo = new THREE.ShapeGeometry(finShape);
  finGeo.rotateY(-Math.PI / 2); // maps shape X to 3D Z
  const finMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(accentColor),
    side: THREE.DoubleSide
  });
  const fin = new THREE.Mesh(finGeo, finMat);
  fin.position.set(0, 0.16, 0);
  plane.add(fin);

  // 7. Horizontal Tail Stabilizers (Elevators) at rear (-Z)
  const hTailShape = new THREE.Shape();
  hTailShape.moveTo(0, -0.75); // leading root at tail
  hTailShape.lineTo(0.65, -1.15); // right leading tip
  hTailShape.lineTo(0.60, -1.30); // right trailing tip
  hTailShape.lineTo(0.12, -1.12); // right trailing root
  hTailShape.lineTo(-0.12, -1.12); // left trailing root
  hTailShape.lineTo(-0.60, -1.30); // left trailing tip
  hTailShape.lineTo(-0.65, -1.15); // left leading tip
  hTailShape.closePath();

  const hTailGeo = new THREE.ShapeGeometry(hTailShape);
  hTailGeo.rotateX(Math.PI / 2);
  const hTail = new THREE.Mesh(hTailGeo, wingMat);
  hTail.position.set(0, 0.08, 0);
  plane.add(hTail);

  // 8. Twin Underslung Turbofan Jet Engines (intakes forward, exhausts backward)
  const engineGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.52, 8);
  engineGeo.rotateX(Math.PI / 2);
  const engineMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.8,
    roughness: 0.2
  });
  const leftEngine = new THREE.Mesh(engineGeo, engineMat);
  leftEngine.position.set(-0.52, -0.14, -0.05);
  plane.add(leftEngine);

  const rightEngine = new THREE.Mesh(engineGeo, engineMat);
  rightEngine.position.set(0.52, -0.14, -0.05);
  plane.add(rightEngine);

  // 9. Radiant Jet Thruster Exhaust Glow (exhausting rearward at -Z)
  const glowGeo = new THREE.SphereGeometry(0.11, 8, 8);
  const glowMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    blending: THREE.AdditiveBlending
  });
  const leftGlow = new THREE.Mesh(glowGeo, glowMat);
  leftGlow.position.set(-0.52, -0.14, -0.32);
  plane.add(leftGlow);

  const rightGlow = new THREE.Mesh(glowGeo, glowMat);
  rightGlow.position.set(0.52, -0.14, -0.32);
  plane.add(rightGlow);

  // 10. Wingtip & Tail Navigation Beacon Lights
  const portNavGeo = new THREE.SphereGeometry(0.055, 6, 6);
  const portNavMat = new THREE.MeshBasicMaterial({ color: 0xef4444 }); // Red (Port / Left wingtip)
  const portLight = new THREE.Mesh(portNavGeo, portNavMat);
  portLight.position.set(-1.65, 0.02, -0.35);
  plane.add(portLight);

  const stbdNavGeo = new THREE.SphereGeometry(0.055, 6, 6);
  const stbdNavMat = new THREE.MeshBasicMaterial({ color: 0x22c55e }); // Green (Starboard / Right wingtip)
  const stbdLight = new THREE.Mesh(stbdNavGeo, stbdNavMat);
  stbdLight.position.set(1.65, 0.02, -0.35);
  plane.add(stbdLight);

  const tailNavGeo = new THREE.SphereGeometry(0.05, 6, 6);
  const tailNavMat = new THREE.MeshBasicMaterial({ color: 0xffffff }); // White (Tail Strobe)
  const tailLight = new THREE.Mesh(tailNavGeo, tailNavMat);
  tailLight.position.set(0, 0.86, -1.35);
  plane.add(tailLight);

  plane.scale.set(1.1, 1.1, 1.1);
  return plane;
}

export const DualNationGlobe: React.FC<DualNationGlobeProps> = ({
  scrollProgress,
  onWaypointClick,
  onSelectNation,
  onSelectCity,
  selectedCityId
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<number>(scrollProgress);
  scrollProgressRef.current = scrollProgress;

  // References for Three.js state
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const globeGroupRef = useRef<THREE.Group | null>(null);
  const animationFrameId = useRef<number | null>(null);

  // Auto-rotation and transition tracking
  const lastFreeAngleRef = useRef<number>(TARGET_LOCKED_ROT_Y);
  const wasScrollingRef = useRef<boolean>(false);

  // Camera targets for lerping
  const targetCamPosRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0, 310));
  const targetLookAtRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0, 0));
  const currentLookAtRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0, 0));

  // Pulse rings & photons references for animation loop
  const beaconRingsRef = useRef<THREE.Mesh[]>([]);
  const beaconBeamRef = useRef<THREE.Mesh | null>(null);
  const globalPulseRingsRef = useRef<THREE.Mesh[]>([]);
  const globalPinHeadsRef = useRef<THREE.Mesh[]>([]);
  const photonParticlesRef = useRef<{ mesh: THREE.Object3D; curve: THREE.Curve<THREE.Vector3>; speed: number; progress: number }[]>([]);

  // Mouse interaction state
  const isDraggingRef = useRef<boolean>(false);
  const prevMousePosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const manualDragOffsetYRef = useRef<number>(0);
  const manualDragOffsetXRef = useRef<number>(0);
  const raycasterRef = useRef<THREE.Raycaster>(new THREE.Raycaster());
  const mouseScreenPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const globeSphereRef = useRef<THREE.Mesh | null>(null);
  const cloudsMeshRef = useRef<THREE.Mesh | null>(null);
  const cityMarkersRef = useRef<Map<string, THREE.Mesh>>(new Map());
  const globalHubMarkersRef = useRef<Map<string, THREE.Mesh>>(new Map());

  // Update targets when scrollProgress changes
  useEffect(() => {
    const sample = sampleScrollKeyframe(scrollProgress);
    const container = mountRef.current;
    const aspect = container && container.clientHeight > 0 ? container.clientWidth / container.clientHeight : window.innerWidth / window.innerHeight;
    const zoom = aspect < 1.0 ? Math.min(2.2, Math.max(1.0, 1.0 / (aspect * 0.95))) : 1.0;

    targetCamPosRef.current.set(sample.camPos.x, sample.camPos.y, sample.camPos.z * zoom);
    targetLookAtRef.current.copy(sample.lookAt);

    // Gradually decay manual drag offset so scroll takes authoritative lead
    manualDragOffsetYRef.current *= 0.88;
    manualDragOffsetXRef.current *= 0.88;
  }, [scrollProgress]);

  // Main Three.js Scene Setup
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const aspect = width / height;

    // 1. Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Deep Cosmic Obsidian Space
    scene.background = new THREE.Color(0x05070f);

    // 2. Camera (Balanced FOV for distortion-free spherical display)
    const camera = new THREE.PerspectiveCamera(42, aspect, 0.1, 1000);
    const initialSample = sampleScrollKeyframe(scrollProgressRef.current);
    const zoom = aspect < 1.0 ? Math.min(2.2, Math.max(1.0, 1.0 / (aspect * 0.95))) : 1.0;
    camera.position.set(initialSample.camPos.x, initialSample.camPos.y, initialSample.camPos.z * zoom);
    camera.lookAt(initialSample.lookAt);
    currentLookAtRef.current.copy(initialSample.lookAt);
    cameraRef.current = camera;

    // 3. Renderer with High-DPI and Antialiasing
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    rendererRef.current = renderer;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // WebGL Context Restoration Handlers
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    };
    const handleContextRestored = () => {
      animate();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored, false);

    // 4. Lights (Omnidirectional Studio Lighting so all continents are clear)
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0x38bdf8, 2.2);
    keyLight.position.set(-30, -50, 190);
    scene.add(keyLight);

    const sunLight = new THREE.DirectionalLight(0xfef08a, 1.8);
    sunLight.position.set(50, -40, 180);
    scene.add(sunLight);

    const northLight = new THREE.DirectionalLight(0x93c5fd, 1.5);
    northLight.position.set(0, 160, 60); // Illuminates UK, Europe, Japan, North America
    scene.add(northLight);

    const backFillLight = new THREE.DirectionalLight(0x60a5fa, 1.2);
    backFillLight.position.set(0, -30, -180); // Illuminates reverse side as globe turns
    scene.add(backFillLight);

    // 5. Globe Group
    const globeGroup = new THREE.Group();
    globeGroupRef.current = globeGroup;
    globeGroup.rotation.y = TARGET_LOCKED_ROT_Y;
    globeGroup.rotation.x = scrollProgressRef.current < 0.01 ? 0 : TARGET_LOCKED_ROT_X;
    scene.add(globeGroup);

    // Generate Procedural High-Definition Globe Canvas Texture
    const globeCanvas = generateGlobeTexture();
    const globeTexture = new THREE.CanvasTexture(globeCanvas);
    globeTexture.colorSpace = THREE.SRGBColorSpace;
    globeTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();

    // Material with realistic ocean specular reflection and continental roughness
    const globeMaterial = new THREE.MeshStandardMaterial({
      map: globeTexture,
      roughness: 0.35,
      metalness: 0.25,
      bumpScale: 0.05
    });

    const globeGeometry = new THREE.SphereGeometry(GLOBE_RADIUS, 96, 96);
    const globeMesh = new THREE.Mesh(globeGeometry, globeMaterial);
    globeGroup.add(globeMesh);
    globeSphereRef.current = globeMesh;

    // Realistic Atmospheric Clouds Layer (Semi-transparent drifting weather systems)
    const cloudsCanvas = generateCloudsTexture();
    const cloudsTexture = new THREE.CanvasTexture(cloudsCanvas);
    cloudsTexture.colorSpace = THREE.SRGBColorSpace;
    const cloudsMaterial = new THREE.MeshStandardMaterial({
      map: cloudsTexture,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const cloudsGeometry = new THREE.SphereGeometry(GLOBE_RADIUS * 1.008, 64, 64);
    const cloudsMesh = new THREE.Mesh(cloudsGeometry, cloudsMaterial);
    globeGroup.add(cloudsMesh);
    cloudsMeshRef.current = cloudsMesh;

    // Subtle Outer Atmospheric Corona Glow
    const atmosphereGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.025, 64, 64);
    const atmosphereMat = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.65 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.2);
          gl_FragColor = vec4(0.22, 0.74, 0.97, 1.0) * intensity * 0.75;
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true
    });
    const atmosphereMesh = new THREE.Mesh(atmosphereGeo, atmosphereMat);
    globeGroup.add(atmosphereMesh);

    // Starfield Particle Dust in background
    const starCount = 400;
    const starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
      const r = 320 + Math.random() * 200;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      starPositions[i] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i + 1] = r * Math.cos(phi);
      starPositions[i + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMaterial = new THREE.PointsMaterial({
      color: 0x93c5fd,
      size: 1.4,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending
    });
    const starPoints = new THREE.Points(starGeometry, starMaterial);
    scene.add(starPoints);

    // 6. MELBOURNE VISUAL ANCHOR (Locator Pin & Beacon)
    const melbourneData = CITIES_DATA.find(c => c.id === 'melbourne')!;
    const melbPos = latLonToVector3(melbourneData.lat, melbourneData.lon, GLOBE_RADIUS);
    const melbNormal = melbPos.clone().normalize();

    // A. Vertical Luminous Pillar / Beam (Thin laser beam)
    const beamHeight = 32;
    const beamGeo = new THREE.CylinderGeometry(0.12, 0.55, beamHeight, 16);
    beamGeo.translate(0, beamHeight / 2, 0);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending
    });
    const beamMesh = new THREE.Mesh(beamGeo, beamMat);
    beamMesh.position.copy(melbPos);
    beamMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), melbNormal);
    globeGroup.add(beamMesh);
    beaconBeamRef.current = beamMesh;

    // B. Concentric Pulsating Rings on globe surface
    beaconRingsRef.current = [];
    for (let i = 0; i < 3; i++) {
      const ringGeo = new THREE.RingGeometry(0.35, 0.7, 32);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.8,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.position.copy(melbPos.clone().add(melbNormal.clone().multiplyScalar(0.2)));
      ringMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), melbNormal);
      ringMesh.userData = { phase: i * 0.33 };
      globeGroup.add(ringMesh);
      beaconRingsRef.current.push(ringMesh);
    }

    // C. Glowing Anchor Pin Core
    const pinCoreGeo = new THREE.SphereGeometry(0.9, 24, 24);
    const pinCoreMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      blending: THREE.AdditiveBlending
    });
    const pinCore = new THREE.Mesh(pinCoreGeo, pinCoreMat);
    pinCore.position.copy(melbPos.clone().add(melbNormal.clone().multiplyScalar(1.0)));
    globeGroup.add(pinCore);

    const pinHaloGeo = new THREE.SphereGeometry(1.4, 24, 24);
    const pinHaloMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending
    });
    const pinHalo = new THREE.Mesh(pinHaloGeo, pinHaloMat);
    pinHalo.position.copy(pinCore.position);
    globeGroup.add(pinHalo);

    // 7. City Markers for Major Australian States and New Zealand
    cityMarkersRef.current.clear();
    CITIES_DATA.forEach(city => {
      const pos = latLonToVector3(city.lat, city.lon, GLOBE_RADIUS);
      const normal = pos.clone().normalize();

      const isAnchor = city.isAnchor;
      const markerSize = isAnchor ? 1.1 : 0.7;
      const markerColor = isAnchor ? 0xffffff : (city.country === 'AU' ? 0x38bdf8 : 0x10b981);

      const markerGeo = new THREE.SphereGeometry(markerSize, 16, 16);
      const markerMat = new THREE.MeshStandardMaterial({
        color: markerColor,
        emissive: markerColor,
        emissiveIntensity: isAnchor ? 0.9 : 0.6,
        roughness: 0.2
      });
      const markerMesh = new THREE.Mesh(markerGeo, markerMat);
      markerMesh.position.copy(pos.clone().add(normal.clone().multiplyScalar(0.6)));
      markerMesh.userData = { city };
      globeGroup.add(markerMesh);
      cityMarkersRef.current.set(city.id, markerMesh);

      const haloGeo = new THREE.RingGeometry(markerSize * 0.9, markerSize * 1.5, 24);
      const haloMat = new THREE.MeshBasicMaterial({
        color: markerColor,
        transparent: true,
        opacity: 0.35,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending
      });
      const haloMesh = new THREE.Mesh(haloGeo, haloMat);
      haloMesh.position.copy(pos.clone().add(normal.clone().multiplyScalar(0.3)));
      haloMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
      globeGroup.add(haloMesh);
    });

    // 8. GLOBAL LOCATOR PINS & BEACONS IN ALL COUNTRIES WORLDWIDE
    globalPulseRingsRef.current = [];
    globalPinHeadsRef.current = [];
    globalHubMarkersRef.current.clear();

    GLOBAL_ORIGIN_HUBS.forEach((hub, idx) => {
      const hubPos = latLonToVector3(hub.lat, hub.lon, GLOBE_RADIUS);
      const hubNormal = hubPos.clone().normalize();

      // Pin Needle / Stem standing outward along surface normal (Ultra-thin needle)
      const pinStemHeight = 3.6;
      const stemGeo = new THREE.CylinderGeometry(0.10, 0.18, pinStemHeight, 10);
      stemGeo.translate(0, pinStemHeight / 2, 0);
      const stemMat = new THREE.MeshStandardMaterial({
        color: 0x94a3b8,
        metalness: 0.8,
        roughness: 0.2
      });
      const stemMesh = new THREE.Mesh(stemGeo, stemMat);
      stemMesh.position.copy(hubPos);
      stemMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), hubNormal);
      globeGroup.add(stemMesh);

      // Glowing Pin Head Sphere (Refined, delicate glowing head)
      const headGeo = new THREE.SphereGeometry(0.75, 16, 16);
      const headMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(hub.color),
        emissive: new THREE.Color(hub.color),
        emissiveIntensity: 1.6,
        roughness: 0.2
      });
      const headMesh = new THREE.Mesh(headGeo, headMat);
      headMesh.position.copy(hubPos.clone().add(hubNormal.clone().multiplyScalar(pinStemHeight + 0.4)));
      headMesh.userData = { isGlobalHub: true, hub };
      globeGroup.add(headMesh);
      globalPinHeadsRef.current.push(headMesh);
      globalHubMarkersRef.current.set(hub.id, headMesh);

      // Pulsating concentric ring wave at pin base on globe surface
      const ringGeo = new THREE.RingGeometry(0.35, 0.75, 24);
      const ringMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(hub.color),
        transparent: true,
        opacity: 0.75,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.position.copy(hubPos.clone().add(hubNormal.clone().multiplyScalar(0.25)));
      ringMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), hubNormal);
      ringMesh.userData = { phase: (idx * 0.18) % 1.0 };
      globeGroup.add(ringMesh);
      globalPulseRingsRef.current.push(ringMesh);
    });

    // 9. ANIMATED GLOBAL MIGRATION ARCS & TRANS-TASMAN CORRIDOR
    photonParticlesRef.current = [];
    const cityMap = new Map(CITIES_DATA.map(c => [c.id, c]));

    // A. Global Arcs from all countries into Australia & New Zealand (Elevated High Surface-Level Dotted Flight Corridors + Flying Mini Airplanes)
    GLOBAL_MIGRATION_ARCS.forEach((arc, arcIdx) => {
      const fromHub = GLOBAL_ORIGIN_HUBS.find(h => h.id === arc.fromHubId);
      const toCity = cityMap.get(arc.toCityId) || melbourneData;
      if (!fromHub || !toCity) return;

      const pFrom = latLonToVector3(fromHub.lat, fromHub.lon, GLOBE_RADIUS);
      const pTo = latLonToVector3(toCity.lat, toCity.lon, GLOBE_RADIUS);

      const uFrom = pFrom.clone().normalize();
      const uTo = pTo.clone().normalize();
      const angularDist = uFrom.angleTo(uTo);

      // Medium-high surface-level flight altitude:
      // Perfectly calibrated so distant continents (Europe, Americas, Africa, Asia)
      // cruise cleanly in the medium atmosphere (14 to 22 units above globe radius),
      // completely visible above terrain without soaring too far out into space!
      const maxAltitude = 12 + (angularDist / Math.PI) * 10;

      const curve = new GreatCircleFlightCurve(pFrom, pTo, maxAltitude, 3.5, 1.0);

      // 1. Sleek, medium-high dotted flight corridor line
      const points = curve.getPoints(84);
      const curveGeo = new THREE.BufferGeometry().setFromPoints(points);
      const curveMat = new THREE.LineDashedMaterial({
        color: new THREE.Color(fromHub.color),
        dashSize: 0.95,
        gapSize: 0.70,
        scale: 1,
        transparent: true,
        opacity: 0.82
      });
      const curveLine = new THREE.Line(curveGeo, curveMat);
      curveLine.computeLineDistances();
      globeGroup.add(curveLine);

      // 2. Flying Mini Airplane cruising along medium-high flight corridor
      const airplane = createMiniAirplane(fromHub.color);
      globeGroup.add(airplane);

      photonParticlesRef.current.push({
        mesh: airplane,
        curve,
        speed: 0.0014 + (arcIdx % 5) * 0.00025,
        progress: (arcIdx * 0.08) % 1.0
      });
    });

    // B. Domestic Australian Interstate & Trans-Tasman Arcs (Fine Dotted Lines + Flying Mini Airplanes)
    CORRIDOR_CONNECTIONS.forEach((conn, index) => {
      const fromCity = cityMap.get(conn.fromId);
      const toCity = cityMap.get(conn.toId);
      if (!fromCity || !toCity) return;

      const pA = latLonToVector3(fromCity.lat, fromCity.lon, GLOBE_RADIUS);
      const pB = latLonToVector3(toCity.lat, toCity.lon, GLOBE_RADIUS);

      const isTransTasman = conn.isTransTasman;
      const uA = pA.clone().normalize();
      const uB = pB.clone().normalize();
      const angularDist = uA.angleTo(uB);

      // Medium altitude: Trans-Tasman arcs at 10 units, domestic at 5-7 units
      const maxAltitude = isTransTasman ? 10 : Math.max(5.0, 4.0 + (angularDist / 0.4) * 3.5);

      const curve = new GreatCircleFlightCurve(pA, pB, maxAltitude, 1.0, 1.0);

      // 1. Fine dotted corridor line
      const points = curve.getPoints(54);
      const arcGeometry = new THREE.BufferGeometry().setFromPoints(points);
      const arcMaterial = new THREE.LineDashedMaterial({
        color: isTransTasman ? 0xf59e0b : 0x38bdf8,
        dashSize: 0.75,
        gapSize: 0.55,
        scale: 1,
        transparent: true,
        opacity: isTransTasman ? 0.88 : 0.75
      });
      const arcLine = new THREE.Line(arcGeometry, arcMaterial);
      arcLine.computeLineDistances();
      globeGroup.add(arcLine);

      // 2. Flying Mini Airplane cruising along domestic/Trans-Tasman route
      const airplane = createMiniAirplane(isTransTasman ? 0xf59e0b : 0x38bdf8);
      globeGroup.add(airplane);

      photonParticlesRef.current.push({
        mesh: airplane,
        curve,
        speed: (0.0018 + (index % 3) * 0.0004) * (isTransTasman ? 1.15 : 0.95),
        progress: (index * 0.14) % 1.0
      });
    });

    // 10. Interactive Drag to Inspect
    const dom = renderer.domElement;

    const handlePointerDown = (e: PointerEvent) => {
      isDraggingRef.current = true;
      prevMousePosRef.current = { x: e.clientX, y: e.clientY };
    };

    const handlePointerMove = (e: PointerEvent) => {
      mouseScreenPosRef.current = { x: e.clientX, y: e.clientY };

      if (isDraggingRef.current) {
        const deltaX = e.clientX - prevMousePosRef.current.x;
        const deltaY = e.clientY - prevMousePosRef.current.y;
        manualDragOffsetYRef.current += deltaX * 0.003;
        manualDragOffsetXRef.current += deltaY * 0.003;
        manualDragOffsetYRef.current = Math.max(-0.25, Math.min(0.25, manualDragOffsetYRef.current));
        manualDragOffsetXRef.current = Math.max(-0.2, Math.min(0.2, manualDragOffsetXRef.current));
        prevMousePosRef.current = { x: e.clientX, y: e.clientY };
      }
    };

    const handlePointerUp = () => {
      isDraggingRef.current = false;
    };

    const handleClick = (e: MouseEvent) => {
      if (!cameraRef.current) return;
      const rect = dom.getBoundingClientRect();
      const mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const mouseY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycasterRef.current.setFromCamera(new THREE.Vector2(mouseX, mouseY), cameraRef.current);

      const globalHits = raycasterRef.current.intersectObjects(Array.from(globalHubMarkersRef.current.values()));
      if (globalHits.length > 0) {
        const hub = globalHits[0].object.userData.hub as GlobalOriginHub;
        const destCity = CITIES_DATA.find(c => c.id === hub.targetCityId);
        if (destCity) onSelectCity?.(destCity);
        return;
      }

      const markerHits = raycasterRef.current.intersectObjects(Array.from(cityMarkersRef.current.values()));
      if (markerHits.length > 0) {
        const city = markerHits[0].object.userData.city as CityHub;
        onSelectCity?.(city);
        return;
      }
    };

    dom.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    dom.addEventListener('click', handleClick);

    const handleResize = () => {
      if (!container || !rendererRef.current || !cameraRef.current) return;
      const newW = container.clientWidth || window.innerWidth;
      const newH = container.clientHeight || window.innerHeight;
      const newAspect = newW / newH;
      cameraRef.current.aspect = newAspect;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(newW, newH);

      const sample = sampleScrollKeyframe(scrollProgressRef.current);
      const zoom = newAspect < 1.0 ? Math.min(2.2, Math.max(1.0, 1.0 / (newAspect * 0.95))) : 1.0;
      targetCamPosRef.current.set(sample.camPos.x, sample.camPos.y, sample.camPos.z * zoom);
    };
    window.addEventListener('resize', handleResize);

    // Reusable math objects for frame-by-frame aircraft flight heading alignment
    const vForward = new THREE.Vector3();
    const vRight = new THREE.Vector3();
    const vUp = new THREE.Vector3();
    const vSurfaceNormal = new THREE.Vector3();
    const mFlightBasis = new THREE.Matrix4();

    // 11. Animation Loop:
    // Before scroll (top): globe is completely visible, gently rotating to show all continents & pathways
    // On scroll: gently turns to find Australia and New Zealand, smoothly locking in and focusing
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId.current = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();
      const p = scrollProgressRef.current;

      // Camera lerping to target position and lookAt (driven by scroll)
      if (cameraRef.current) {
        cameraRef.current.position.lerp(targetCamPosRef.current, 0.08);
        currentLookAtRef.current.lerp(targetLookAtRef.current, 0.08);
        cameraRef.current.lookAt(currentLookAtRef.current);
      }

      // Handle Globe rotation:
      // At top before scroll (p < 0.01): gentle continuous spin displaying the whole Earth completely
      // When scrolling (p >= 0.01): smoothly & gently seek and locate Australia & New Zealand and focus on them
      if (globeGroupRef.current) {
        if (p < 0.01) {
          if (wasScrollingRef.current) {
            wasScrollingRef.current = false;
            // Seamlessly resume ambient rotation from current angle
            lastFreeAngleRef.current = globeGroupRef.current.rotation.y - manualDragOffsetYRef.current;
          }
          lastFreeAngleRef.current += delta * 0.08;
          const destRotY = lastFreeAngleRef.current + manualDragOffsetYRef.current;
          const destRotX = manualDragOffsetXRef.current;

          globeGroupRef.current.rotation.y = THREE.MathUtils.lerp(
            globeGroupRef.current.rotation.y,
            destRotY,
            0.12
          );
          globeGroupRef.current.rotation.x = THREE.MathUtils.lerp(
            globeGroupRef.current.rotation.x,
            destRotX,
            0.08
          );
        } else {
          wasScrollingRef.current = true;
          // Calculate shortest path angle from ambient rotation to Australia & New Zealand locked rotation
          let diff = (TARGET_LOCKED_ROT_Y - lastFreeAngleRef.current) % (Math.PI * 2);
          if (diff > Math.PI) diff -= Math.PI * 2;
          if (diff < -Math.PI) diff += Math.PI * 2;

          // Gentle smoothstep easing across scroll progress
          const normalizedP = Math.min(1, Math.max(0, (p - 0.01) / 0.99));
          const easeT = normalizedP * normalizedP * (3 - 2 * normalizedP);

          const destRotY = lastFreeAngleRef.current + diff * easeT + manualDragOffsetYRef.current;
          const destRotX = TARGET_LOCKED_ROT_X * easeT + manualDragOffsetXRef.current;

          globeGroupRef.current.rotation.y = THREE.MathUtils.lerp(
            globeGroupRef.current.rotation.y,
            destRotY,
            0.08
          );
          globeGroupRef.current.rotation.x = THREE.MathUtils.lerp(
            globeGroupRef.current.rotation.x,
            destRotX,
            0.08
          );
        }
      }

      // Atmospheric Cloud Drift
      if (cloudsMeshRef.current) {
        cloudsMeshRef.current.rotation.y += delta * 0.025;
      }

      // Animate Melbourne Visual Beacon Vertical Beam
      if (beaconBeamRef.current) {
        const pulse = 1 + Math.sin(elapsed * 2.8) * 0.22;
        beaconBeamRef.current.scale.set(pulse, 0.9 + pulse * 0.2, pulse);
        (beaconBeamRef.current.material as THREE.MeshBasicMaterial).opacity = 0.5 + Math.sin(elapsed * 2.8) * 0.2;
      }

      // Animate Melbourne concentric pulse rings
      beaconRingsRef.current.forEach(ring => {
        const phase = (elapsed * 0.45 + (ring.userData.phase || 0)) % 1.0;
        const scale = 1 + phase * 6.5;
        ring.scale.set(scale, scale, 1);
        (ring.material as THREE.MeshBasicMaterial).opacity = (1 - phase) * 0.85;
      });

      // Animate Global Origin Pin pulse rings
      globalPulseRingsRef.current.forEach(ring => {
        const phase = (elapsed * 0.5 + (ring.userData.phase || 0)) % 1.0;
        const scale = 1 + phase * 4.5;
        ring.scale.set(scale, scale, 1);
        (ring.material as THREE.MeshBasicMaterial).opacity = (1 - phase) * 0.75;
      });

      // Gentle pulsating scaling on global pin heads
      globalPinHeadsRef.current.forEach((head, hIdx) => {
        const headPulse = 1 + Math.sin(elapsed * 2.5 + hIdx * 0.4) * 0.12;
        head.scale.set(headPulse, headPulse, headPulse);
      });

      // Animate Flying Mini Airplanes along all broken flight corridors
      photonParticlesRef.current.forEach(item => {
        item.progress = (item.progress + item.speed) % 1.0;
        const pt = item.curve.getPointAt(item.progress);

        // Compute forward flight trajectory direction vector from curve tangent
        // Points forward toward destination in Australia and New Zealand
        const aheadT = Math.min(1.0, item.progress + 0.0035);
        const behindT = Math.max(0.0, item.progress - 0.0035);
        const pAhead = item.curve.getPointAt(aheadT);
        const pBehind = item.curve.getPointAt(behindT);
        vForward.subVectors(pAhead, pBehind).normalize();

        item.mesh.position.copy(pt);

        // Surface normal from globe center pointing through aircraft
        vSurfaceNormal.copy(pt).normalize();

        // Right wing vector (tangent to sphere, perpendicular to flight path)
        vRight.crossVectors(vSurfaceNormal, vForward).normalize();

        // Up vector for aircraft roof and vertical stabilizer (orthogonal to flight path and wings)
        vUp.crossVectors(vForward, vRight).normalize();

        // Construct orthonormal rotation matrix directly in globeGroup coordinate space:
        // Basis: X = Right (wings), Y = Up (vertical tail fin), Z = Forward (+Z: Nose heading toward Australia & NZ)
        // This ensures the airplane's head points forward toward Australia and New Zealand,
        // its tail trails perfectly behind along the broken line, and wings remain level.
        mFlightBasis.makeBasis(vRight, vUp, vForward);
        item.mesh.quaternion.setFromRotationMatrix(mFlightBasis);
      });

      // Render
      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };

    animate();

    return () => {
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
      dom.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      dom.removeEventListener('click', handleClick);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      renderer.dispose();
    };
  }, []);

  // Update selected city highlighting
  useEffect(() => {
    if (!cityMarkersRef.current) return;
    cityMarkersRef.current.forEach((marker, cityId) => {
      const isSelected = selectedCityId === cityId;
      const isAnchor = cityId === 'melbourne';
      const city = marker.userData.city as CityHub;
      const baseColor = isAnchor ? 0xffffff : (city.country === 'AU' ? 0x38bdf8 : 0x10b981);

      if (isSelected) {
        marker.scale.set(2.4, 2.4, 2.4);
        (marker.material as THREE.MeshStandardMaterial).color.setHex(0xfacc15);
        (marker.material as THREE.MeshStandardMaterial).emissive.setHex(0xfacc15);
        (marker.material as THREE.MeshStandardMaterial).emissiveIntensity = 1.2;
      } else {
        marker.scale.set(1, 1, 1);
        (marker.material as THREE.MeshStandardMaterial).color.setHex(baseColor);
        (marker.material as THREE.MeshStandardMaterial).emissive.setHex(baseColor);
        (marker.material as THREE.MeshStandardMaterial).emissiveIntensity = isAnchor ? 0.9 : 0.6;
      }
    });
  }, [selectedCityId]);

  return (
    <div className="relative w-full h-full select-none">
      {/* 3D WebGL Canvas Container */}
      <div ref={mountRef} className="absolute inset-0 cursor-grab active:cursor-grabbing" />
    </div>
  );
};
