import { Eye, Layers, RotateCcw, Tag } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { MolecularComponentId, VisualizationMode } from '../../types/helix';

interface HelixViewport3DProps {
  selectedComponent: MolecularComponentId;
  onSelectComponent: (id: MolecularComponentId) => void;
  visualizationMode: VisualizationMode;
  onChangeMode: (mode: VisualizationMode) => void;
  isPlaying: boolean;
  playbackSpeed: number;
  activeStepIndex: number;
  resetToken: number;
}

type BasePairFilter = 'all' | 'AT' | 'GC';

interface BaseStepSpec {
  left: 'A' | 'T' | 'G' | 'C';
  right: 'A' | 'T' | 'G' | 'C';
  pairType: 'AT' | 'GC';
}

const SEQUENCE_16BP: BaseStepSpec[] = [
  { left: 'A', right: 'T', pairType: 'AT' },
  { left: 'T', right: 'A', pairType: 'AT' },
  { left: 'G', right: 'C', pairType: 'GC' },
  { left: 'C', right: 'G', pairType: 'GC' },
  { left: 'G', right: 'C', pairType: 'GC' },
  { left: 'A', right: 'T', pairType: 'AT' },
  { left: 'T', right: 'A', pairType: 'AT' },
  { left: 'C', right: 'G', pairType: 'GC' },
  { left: 'A', right: 'T', pairType: 'AT' },
  { left: 'G', right: 'C', pairType: 'GC' },
  { left: 'C', right: 'G', pairType: 'GC' },
  { left: 'T', right: 'A', pairType: 'AT' },
  { left: 'T', right: 'A', pairType: 'AT' },
  { left: 'A', right: 'T', pairType: 'AT' },
  { left: 'G', right: 'C', pairType: 'GC' },
  { left: 'C', right: 'G', pairType: 'GC' },
];

const BASE_TO_COMPONENT: Record<'A' | 'T' | 'G' | 'C', MolecularComponentId> = {
  A: 'adenine',
  T: 'thymine',
  G: 'guanine',
  C: 'cytosine',
};

const BASE_COLORS: Record<'A' | 'T' | 'G' | 'C', number> = {
  A: 0x9bcbb0,
  T: 0xc5aa78,
  G: 0x368363,
  C: 0xdce6dc,
};

interface MaterialBucket {
  material: THREE.MeshLambertMaterial;
  componentId: MolecularComponentId;
  secondaryId?: MolecularComponentId;
  pairType?: 'AT' | 'GC';
  baseColor: number;
  baseOpacity: number;
}

interface LabelDef {
  id: string;
  text: string;
  subtext: string;
  targetComponent: MolecularComponentId;
}

const LABEL_DEFS: LabelDef[] = [
  { id: 'lbl-5p', text: '5′ → 3′ Strand A', subtext: 'Antiparallel Backbone', targetComponent: 'backbone' },
  { id: 'lbl-3p', text: '3′ ← 5′ Strand B', subtext: 'Complementary Rail', targetComponent: 'backbone' },
  { id: 'lbl-maj', text: 'Major Groove (~2.2 nm)', subtext: 'Sequence-Readout Channel', targetComponent: 'major-groove' },
  { id: 'lbl-min', text: 'Minor Groove (~1.2 nm)', subtext: 'Hydration & Fidelity', targetComponent: 'minor-groove' },
  { id: 'lbl-gc', text: 'G ≡ C Pair', subtext: '3 Hydrogen Bonds', targetComponent: 'guanine' },
  { id: 'lbl-at', text: 'A = T Pair', subtext: '2 Hydrogen Bonds', targetComponent: 'adenine' },
];

export function HelixViewport3D({
  selectedComponent,
  onSelectComponent,
  visualizationMode,
  onChangeMode,
  isPlaying,
  playbackSpeed,
  activeStepIndex,
  resetToken,
}: HelixViewport3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const labelRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const hoverBadgeRef = useRef<HTMLDivElement | null>(null);

  const [showLabels, setShowLabels] = useState(true);
  const [pairFilter, setPairFilter] = useState<BasePairFilter>('all');
  const [webglError] = useState<string | null>(() => {
    if (typeof document === 'undefined') return null;
    try {
      const testCanvas = document.createElement('canvas');
      const gl =
        testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
      return gl
        ? null
        : 'WebGL hardware context is unavailable in this browser session.';
    } catch {
      return 'WebGL hardware context is unavailable in this browser session.';
    }
  });

  const selectedRef = useRef(selectedComponent);
  const modeRef = useRef(visualizationMode);
  const filterRef = useRef(pairFilter);
  const isPlayingRef = useRef(isPlaying);
  const speedRef = useRef(playbackSpeed);
  const showLabelsRef = useRef(showLabels);
  const stepIndexRef = useRef(activeStepIndex);
  const onSelectRef = useRef(onSelectComponent);

  const requestRenderRef = useRef<(() => void) | null>(null);
  const applyVisualHighlightRef = useRef<(() => void) | null>(null);
  const resetCameraRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    selectedRef.current = selectedComponent;
    applyVisualHighlightRef.current?.();
    requestRenderRef.current?.();
  }, [selectedComponent]);

  useEffect(() => {
    modeRef.current = visualizationMode;
    applyVisualHighlightRef.current?.();
    requestRenderRef.current?.();
  }, [visualizationMode]);

  useEffect(() => {
    filterRef.current = pairFilter;
    applyVisualHighlightRef.current?.();
    requestRenderRef.current?.();
  }, [pairFilter]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
    requestRenderRef.current?.();
  }, [isPlaying]);

  useEffect(() => {
    speedRef.current = playbackSpeed;
  }, [playbackSpeed]);

  useEffect(() => {
    showLabelsRef.current = showLabels;
    requestRenderRef.current?.();
  }, [showLabels]);

  useEffect(() => {
    stepIndexRef.current = activeStepIndex;
    requestRenderRef.current?.();
  }, [activeStepIndex]);

  useEffect(() => {
    onSelectRef.current = onSelectComponent;
  }, [onSelectComponent]);

  useEffect(() => {
    if (resetToken > 0) {
      resetCameraRef.current?.();
    }
  }, [resetToken]);

  useEffect(() => {
    if (webglError) return;
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'default',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 380;

    // Low-overhead pixel ratio cap (<= 1.25) and zero full-screen tone-mapping pass
    // keeps frame times fast on 4 GB RAM Linux laptops and integrated GPUs.
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.toneMapping = THREE.NoToneMapping;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    const defaultCameraPos = new THREE.Vector3(0, 0.4, 9.6);
    camera.position.copy(defaultCameraPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.09;
    controls.rotateSpeed = 0.85;
    controls.zoomSpeed = 0.9;
    controls.minDistance = 4.2;
    controls.maxDistance = 17;
    controls.enablePan = true;

    // Fast 3-source laboratory lighting tuned for MeshLambertMaterial
    const hemiLight = new THREE.HemisphereLight(0xdff5ea, 0x0b221c, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf0f2e9, 1.25);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x368363, 0.85);
    rimLight.position.set(-6, -3, -4);
    scene.add(rimLight);

    const helixGroup = new THREE.Group();
    scene.add(helixGroup);

    // Lightweight shared geometries (8-10 segments keeps vertices tiny while smooth)
    const sphereGeo = new THREE.SphereGeometry(1, 10, 8);
    const cylinderGeo = new THREE.CylinderGeometry(1, 1, 1, 8);

    const createdGeometries: THREE.BufferGeometry[] = [sphereGeo, cylinderGeo];
    const materialMap = new Map<string, MaterialBucket>();
    const pickableMeshes: THREE.Mesh[] = [];

    const getBucketMaterial = (
      key: string,
      componentId: MolecularComponentId,
      baseColor: number,
      baseOpacity = 1,
      secondaryId?: MolecularComponentId,
      pairType?: 'AT' | 'GC',
    ): THREE.MeshLambertMaterial => {
      const existing = materialMap.get(key);
      if (existing) return existing.material;

      const material = new THREE.MeshLambertMaterial({
        color: baseColor,
        transparent: baseOpacity < 1,
        opacity: baseOpacity,
      });

      materialMap.set(key, {
        material,
        componentId,
        secondaryId,
        pairType,
        baseColor,
        baseOpacity,
      });
      return material;
    };

    const count = SEQUENCE_16BP.length;
    const radius = 1.12;
    const risePerBp = 0.37;
    const twistPerBp = (Math.PI * 2) / 10.5;
    const grooveOffsetAngle = (136 * Math.PI) / 180;
    const yStart = -((count - 1) * risePerBp) / 2;

    const strandAPoints: THREE.Vector3[] = [];
    const strandBPoints: THREE.Vector3[] = [];
    const majorGroovePoints: THREE.Vector3[] = [];
    const minorGroovePoints: THREE.Vector3[] = [];

    const upVec = new THREE.Vector3(0, 1, 0);
    const tmpDir = new THREE.Vector3();

    const orientBetween = (
      mesh: THREE.Mesh,
      a: THREE.Vector3,
      b: THREE.Vector3,
      thickness: number,
    ) => {
      tmpDir.subVectors(b, a);
      const len = tmpDir.length();
      mesh.position.copy(a).addScaledVector(tmpDir, 0.5);
      mesh.scale.set(thickness, len, thickness);
      mesh.quaternion.setFromUnitVectors(upVec, tmpDir.normalize());
    };

    const deoxyMat = getBucketMaterial('deoxyribose', 'deoxyribose', 0x4b9375, 1, 'nucleotide');
    const phosphateMat = getBucketMaterial('phosphate', 'phosphate', 0xc5aa78, 1, 'backbone');
    const hbondAtMat = getBucketMaterial('hbond-AT', 'hydrogen-bonds', 0xf0f2e9, 0.88, 'adenine', 'AT');
    const hbondGcMat = getBucketMaterial('hbond-GC', 'hydrogen-bonds', 0xf0f2e9, 0.88, 'guanine', 'GC');

    for (let i = 0; i < count; i++) {
      const step = SEQUENCE_16BP[i];
      const y = yStart + i * risePerBp;
      const thetaA = i * twistPerBp;
      const thetaB = thetaA + grooveOffsetAngle;

      const posA = new THREE.Vector3(Math.cos(thetaA) * radius, y, Math.sin(thetaA) * radius);
      const posB = new THREE.Vector3(Math.cos(thetaB) * radius, y, Math.sin(thetaB) * radius);

      strandAPoints.push(posA);
      strandBPoints.push(posB);

      const minorMidAngle = thetaA + grooveOffsetAngle * 0.5;
      const majorMidAngle = thetaA + grooveOffsetAngle + (Math.PI * 2 - grooveOffsetAngle) * 0.5;
      minorGroovePoints.push(
        new THREE.Vector3(
          Math.cos(minorMidAngle) * (radius * 0.96),
          y,
          Math.sin(minorMidAngle) * (radius * 0.96),
        ),
      );
      majorGroovePoints.push(
        new THREE.Vector3(
          Math.cos(majorMidAngle) * (radius * 0.96),
          y,
          Math.sin(majorMidAngle) * (radius * 0.96),
        ),
      );

      const sugarA = posA.clone().multiplyScalar(0.92);
      sugarA.y = y;
      const sugarB = posB.clone().multiplyScalar(0.92);
      sugarB.y = y;

      const sugarMeshA = new THREE.Mesh(sphereGeo, deoxyMat);
      sugarMeshA.position.copy(sugarA);
      sugarMeshA.scale.setScalar(0.105);
      sugarMeshA.userData = { componentId: 'deoxyribose' };
      helixGroup.add(sugarMeshA);
      pickableMeshes.push(sugarMeshA);

      const sugarMeshB = new THREE.Mesh(sphereGeo, deoxyMat);
      sugarMeshB.position.copy(sugarB);
      sugarMeshB.scale.setScalar(0.105);
      sugarMeshB.userData = { componentId: 'deoxyribose' };
      helixGroup.add(sugarMeshB);
      pickableMeshes.push(sugarMeshB);

      if (i < count - 1) {
        const yNext = yStart + (i + 1) * risePerBp;
        const tANext = (i + 1) * twistPerBp;
        const tBNext = tANext + grooveOffsetAngle;

        const pMeshA = new THREE.Mesh(sphereGeo, phosphateMat);
        pMeshA.position.set(
          Math.cos((thetaA + tANext) * 0.5) * (radius * 1.03),
          (y + yNext) * 0.5,
          Math.sin((thetaA + tANext) * 0.5) * (radius * 1.03),
        );
        pMeshA.scale.setScalar(0.085);
        pMeshA.userData = { componentId: 'phosphate' };
        helixGroup.add(pMeshA);
        pickableMeshes.push(pMeshA);

        const pMeshB = new THREE.Mesh(sphereGeo, phosphateMat);
        pMeshB.position.set(
          Math.cos((thetaB + tBNext) * 0.5) * (radius * 1.03),
          (y + yNext) * 0.5,
          Math.sin((thetaB + tBNext) * 0.5) * (radius * 1.03),
        );
        pMeshB.scale.setScalar(0.085);
        pMeshB.userData = { componentId: 'phosphate' };
        helixGroup.add(pMeshB);
        pickableMeshes.push(pMeshB);
      }

      const isLeftPurine = step.left === 'A' || step.left === 'G';
      const pairSplitRatio = isLeftPurine ? 0.56 : 0.44;
      const axisVec = new THREE.Vector3().subVectors(sugarB, sugarA);
      const bondMid = sugarA.clone().addScaledVector(axisVec, pairSplitRatio);
      const gapHalf = 0.085;

      const axisDir = axisVec.clone().normalize();
      const leftEnd = bondMid.clone().addScaledVector(axisDir, -gapHalf);
      const rightStart = bondMid.clone().addScaledVector(axisDir, gapHalf);

      const leftCompId = BASE_TO_COMPONENT[step.left];
      const rightCompId = BASE_TO_COMPONENT[step.right];

      const leftMat = getBucketMaterial(
        `base-${step.left}`,
        leftCompId,
        BASE_COLORS[step.left],
        1,
        'nucleoside',
        step.pairType,
      );
      const rightMat = getBucketMaterial(
        `base-${step.right}`,
        rightCompId,
        BASE_COLORS[step.right],
        1,
        'nucleoside',
        step.pairType,
      );

      const leftMesh = new THREE.Mesh(cylinderGeo, leftMat);
      orientBetween(leftMesh, sugarA, leftEnd, 0.068);
      leftMesh.userData = { componentId: leftCompId };
      helixGroup.add(leftMesh);
      pickableMeshes.push(leftMesh);

      const rightMesh = new THREE.Mesh(cylinderGeo, rightMat);
      orientBetween(rightMesh, rightStart, sugarB, 0.068);
      rightMesh.userData = { componentId: rightCompId };
      helixGroup.add(rightMesh);
      pickableMeshes.push(rightMesh);

      const hCount = step.pairType === 'GC' ? 3 : 2;
      const hMat = step.pairType === 'GC' ? hbondGcMat : hbondAtMat;
      for (let h = 0; h < hCount; h++) {
        const offsetY = (h - (hCount - 1) / 2) * 0.042;
        const hStart = leftEnd.clone().addScaledVector(upVec, offsetY);
        const hEnd = rightStart.clone().addScaledVector(upVec, offsetY);
        const hMesh = new THREE.Mesh(cylinderGeo, hMat);
        orientBetween(hMesh, hStart, hEnd, 0.018);
        hMesh.userData = { componentId: 'hydrogen-bonds' };
        helixGroup.add(hMesh);
        pickableMeshes.push(hMesh);
      }
    }

    const addRibbonTube = (
      points: THREE.Vector3[],
      radiusTube: number,
      matKey: string,
      color: number,
      opacity: number,
      componentId: MolecularComponentId,
      secondaryId?: MolecularComponentId,
    ) => {
      const curve = new THREE.CatmullRomCurve3(points);
      const tubeGeo = new THREE.TubeGeometry(curve, 42, radiusTube, 6, false);
      createdGeometries.push(tubeGeo);
      const mat = getBucketMaterial(matKey, componentId, color, opacity, secondaryId);
      const mesh = new THREE.Mesh(tubeGeo, mat);
      mesh.userData = { componentId };
      helixGroup.add(mesh);
      pickableMeshes.push(mesh);
    };

    addRibbonTube(strandAPoints, 0.046, 'backbone-a', 0x368363, 1, 'backbone', 'double-helix');
    addRibbonTube(strandBPoints, 0.046, 'backbone-b', 0x9bcbb0, 1, 'backbone', 'double-helix');
    addRibbonTube(majorGroovePoints, 0.032, 'major-groove', 0xc5aa78, 0.16, 'major-groove');
    addRibbonTube(minorGroovePoints, 0.024, 'minor-groove', 0x9bcbb0, 0.14, 'minor-groove');

    const anchorWorldPositions: Record<string, THREE.Vector3> = {
      'lbl-5p': strandAPoints[count - 1].clone().add(new THREE.Vector3(0.3, 0.25, 0)),
      'lbl-3p': strandBPoints[0].clone().add(new THREE.Vector3(-0.3, -0.25, 0)),
      'lbl-maj': majorGroovePoints[9].clone().multiplyScalar(1.32),
      'lbl-min': minorGroovePoints[3].clone().multiplyScalar(1.34),
      'lbl-gc': new THREE.Vector3().lerpVectors(strandAPoints[12], strandBPoints[12], 0.5).add(new THREE.Vector3(0.18, 0.1, 0)),
      'lbl-at': new THREE.Vector3().lerpVectors(strandAPoints[6], strandBPoints[6], 0.5).add(new THREE.Vector3(0.32, 0.05, 0)),
    };

    const applyVisualHighlight = () => {
      const sel = selectedRef.current;
      const mode = modeRef.current;
      const filter = filterRef.current;

      for (const bucket of materialMap.values()) {
        const mat = bucket.material;
        const isGrooveGuide =
          bucket.componentId === 'major-groove' || bucket.componentId === 'minor-groove';
        const isBackboneUnit =
          bucket.componentId === 'backbone' ||
          bucket.componentId === 'deoxyribose' ||
          bucket.componentId === 'phosphate';
        const isBaseOrBond =
          bucket.componentId === 'adenine' ||
          bucket.componentId === 'thymine' ||
          bucket.componentId === 'guanine' ||
          bucket.componentId === 'cytosine' ||
          bucket.componentId === 'hydrogen-bonds';

        const matchesSelection =
          sel === 'double-helix' ||
          bucket.componentId === sel ||
          bucket.secondaryId === sel;

        const matchesPairFilter =
          filter === 'all' || !bucket.pairType || bucket.pairType === filter;

        let targetOpacity = bucket.baseOpacity;

        if (isGrooveGuide) {
          if (mode === 'backbone-grooves' || bucket.componentId === sel) {
            targetOpacity = bucket.componentId === sel ? 0.85 : 0.45;
          } else {
            targetOpacity = 0.04;
          }
        } else if (mode === 'backbone-grooves' && isBaseOrBond) {
          targetOpacity = matchesSelection && sel !== 'double-helix' ? 0.85 : 0.14;
        } else if (mode === 'base-ladder' && isBackboneUnit) {
          targetOpacity = matchesSelection && sel !== 'double-helix' ? 0.85 : 0.22;
        } else if (!matchesPairFilter && isBaseOrBond) {
          targetOpacity = 0.1;
        } else if (sel !== 'double-helix' && !matchesSelection) {
          targetOpacity = Math.min(bucket.baseOpacity, 0.24);
        }

        mat.transparent = targetOpacity < 0.99;
        mat.opacity = targetOpacity;
        mat.color.setHex(bucket.baseColor);

        if (sel !== 'double-helix' && matchesSelection && matchesPairFilter) {
          mat.emissive.setHex(bucket.componentId === 'phosphate' ? 0x5c4b28 : 0x1f4f3b);
        } else {
          mat.emissive.setHex(0x000000);
        }
      }
    };

    applyVisualHighlightRef.current = applyVisualHighlight;
    applyVisualHighlight();

    // Pointer interaction — skip raycasting while dragging camera for zero lag
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };
    let isDragging = false;
    let lastHoverCheck = 0;

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (isDragging) return;
      const now = performance.now();
      if (now - lastHoverCheck < 45) return; // Throttle hover picking to ~22 Hz
      lastHoverCheck = now;

      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pickableMeshes, false);
      const firstHit = hits.find(
        (h) => ((h.object as THREE.Mesh).material as THREE.MeshLambertMaterial).opacity > 0.15,
      );

      if (firstHit) {
        renderer.domElement.style.cursor = 'pointer';
        if (hoverBadgeRef.current) {
          hoverBadgeRef.current.textContent = `Click to inspect: ${String(firstHit.object.userData.componentId)}`;
        }
      } else {
        renderer.domElement.style.cursor = 'grab';
        if (hoverBadgeRef.current) {
          hoverBadgeRef.current.textContent = 'Drag: Rotate · Scroll: Zoom · Right-Drag: Pan';
        }
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      isDragging = false;
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pickableMeshes, false);
      const firstHit = hits.find(
        (h) => ((h.object as THREE.Mesh).material as THREE.MeshLambertMaterial).opacity > 0.15,
      );
      if (firstHit?.object.userData.componentId) {
        onSelectRef.current(firstHit.object.userData.componentId as MolecularComponentId);
      }
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);

    // Update floating HTML label transforms directly in DOM (zero React re-renders!)
    const projVec = new THREE.Vector3();
    const updateLabelPositionsDirect = () => {
      const show = showLabelsRef.current;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 380;

      for (const def of LABEL_DEFS) {
        const el = labelRefs.current[def.id];
        if (!el) continue;
        if (!show) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          continue;
        }
        const worldAnchor = anchorWorldPositions[def.id];
        projVec.copy(worldAnchor).applyMatrix4(helixGroup.matrixWorld).project(camera);
        const visible =
          projVec.z < 1 &&
          projVec.x > -0.92 &&
          projVec.x < 0.92 &&
          projVec.y > -0.9 &&
          projVec.y < 0.9;

        if (!visible) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
        } else {
          const x = Math.round((projVec.x * 0.5 + 0.5) * w);
          const y = Math.round((-projVec.y * 0.5 + 0.5) * h);
          el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
          el.style.opacity = '1';
          el.style.pointerEvents = 'auto';
        }
      }
    };

    let rafId: number | null = null;
    let lastTime = performance.now();
    let dampingTicks = 0;

    const renderFrame = (now: number) => {
      rafId = null;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (isPlayingRef.current) {
        helixGroup.rotation.y += dt * 0.36 * speedRef.current;
        helixGroup.updateMatrixWorld();
      }

      const controlsChanged = controls.update();
      renderer.render(scene, camera);
      updateLabelPositionsDirect();

      if (isPlayingRef.current || controlsChanged || dampingTicks > 0) {
        if (dampingTicks > 0) dampingTicks--;
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const scheduleRender = (withDampingBurst = false) => {
      if (withDampingBurst) dampingTicks = 18;
      if (rafId === null) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    requestRenderRef.current = () => scheduleRender(false);

    resetCameraRef.current = () => {
      camera.position.copy(defaultCameraPos);
      controls.target.set(0, 0, 0);
      helixGroup.rotation.set(0, 0, 0);
      helixGroup.updateMatrixWorld();
      setPairFilter('all');
      controls.update();
      scheduleRender(true);
    };

    const handleControlChange = () => scheduleRender(true);
    controls.addEventListener('change', handleControlChange);

    const handleResize = () => {
      if (!container) return;
      const nw = container.clientWidth || 320;
      const nh = container.clientHeight || 340;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh, false);
      scheduleRender(false);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    window.addEventListener('resize', handleResize);
    helixGroup.updateMatrixWorld();
    scheduleRender(true);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('change', handleControlChange);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      controls.dispose();
      createdGeometries.forEach((g) => g.dispose());
      for (const bucket of materialMap.values()) {
        bucket.material.dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [webglError]);

  return (
    <div className="relative flex h-full min-h-[380px] flex-col overflow-hidden rounded-2xl border border-[#9BCBB0]/16 bg-[#071512]">
      {/* Top Floating Viewport Controls */}
      <div className="z-20 flex flex-wrap items-center justify-between gap-2 border-b border-[#9BCBB0]/12 bg-[#081A16]/85 px-3.5 py-2.5 backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 inline-flex items-center gap-1 font-lab-mono text-[10px] tracking-[0.14em] text-[#C5AA78] uppercase">
            <Layers className="h-3 w-3" />
            Mode:
          </span>
          {(
            [
              ['structural', 'Structural Helix'],
              ['backbone-grooves', 'Backbone & Grooves'],
              ['base-ladder', 'Base-Pair Ladder'],
            ] as const
          ).map(([modeId, label]) => (
            <button
              key={modeId}
              type="button"
              onClick={() => onChangeMode(modeId)}
              className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                visualizationMode === modeId
                  ? 'border-[#C5AA78]/55 bg-[#19382D] text-[#F0F2E9]'
                  : 'border-[#9BCBB0]/14 bg-[#0D211B] text-[#A5B5AA] hover:text-[#F0F2E9]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              ['all', 'All Pairs'],
              ['AT', 'A=T (2H)'],
              ['GC', 'G≡C (3H)'],
            ] as const
          ).map(([id, text]) => (
            <button
              key={id}
              type="button"
              onClick={() => setPairFilter(id)}
              className={`rounded-lg border px-2 py-1 font-lab-mono text-[10px] transition-colors ${
                pairFilter === id
                  ? 'border-[#368363] bg-[#368363]/25 text-[#9BCBB0]'
                  : 'border-[#9BCBB0]/14 bg-[#0D211B] text-[#A5B5AA] hover:text-[#F0F2E9]'
              }`}
            >
              {text}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setShowLabels((s) => !s)}
            aria-pressed={showLabels}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] transition-colors ${
              showLabels
                ? 'border-[#9BCBB0]/35 bg-[#112D25] text-[#9BCBB0]'
                : 'border-[#9BCBB0]/14 bg-[#0D211B] text-[#A5B5AA]'
            }`}
          >
            <Tag className="h-3 w-3" />
            <span>Labels</span>
          </button>

          <button
            type="button"
            onClick={() => resetCameraRef.current?.()}
            title="Reset 3D camera"
            className="inline-flex items-center gap-1 rounded-lg border border-[#9BCBB0]/18 bg-[#0D211B] px-2.5 py-1 text-[11px] text-[#A5B5AA] hover:border-[#C5AA78]/45 hover:text-[#F0F2E9]"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset View</span>
          </button>
        </div>
      </div>

      {/* 3D Canvas Stage */}
      <div className="relative flex-1 min-h-[340px]">
        {webglError ? (
          <div className="flex h-full flex-col items-center justify-center p-6 text-center">
            <Eye className="mb-2 h-6 w-6 text-[#C5AA78]" />
            <p className="text-sm font-medium text-[#F0F2E9]">{webglError}</p>
            <p className="mt-1 max-w-md text-xs text-[#A5B5AA]">
              Use the Left Structure Explorer and Right Inspector Panels to explore all molecular modules.
            </p>
          </div>
        ) : (
          <div ref={containerRef} className="h-full w-full" />
        )}

        {/* Direct-DOM Transformed Scientific Annotations (Zero React re-render on drag) */}
        {!webglError && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {LABEL_DEFS.map((lbl) => (
              <button
                key={lbl.id}
                ref={(el) => {
                  labelRefs.current[lbl.id] = el;
                }}
                type="button"
                onClick={() => onSelectComponent(lbl.targetComponent)}
                style={{ opacity: 0 }}
                className={`absolute top-0 left-0 rounded-lg border px-2 py-1 text-left backdrop-blur-sm will-change-transform ${
                  selectedComponent === lbl.targetComponent
                    ? 'border-[#C5AA78]/70 bg-[#081A16]/92 text-[#F0F2E9]'
                    : 'border-[#9BCBB0]/22 bg-[#081A16]/75 text-[#F0F2E9]/90 hover:border-[#C5AA78]/50'
                }`}
              >
                <div className="font-lab-mono text-[10px] font-medium leading-none">
                  {lbl.text}
                </div>
                <div className="mt-0.5 text-[9px] leading-none text-[#9BCBB0]">
                  {lbl.subtext}
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Hover Status + Color Legend */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap items-end justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#9BCBB0]/14 bg-[#081A16]/82 px-3 py-1.5 font-lab-mono text-[10px] text-[#A5B5AA] backdrop-blur-md">
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#9BCBB0]" /> A (Purine)
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#C5AA78]" /> T (Pyrimidine)
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#368363]" /> G (Purine)
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#DCE6DC]" /> C (Pyrimidine)
            </span>
          </div>

          <div
            ref={hoverBadgeRef}
            className="rounded-xl border border-[#9BCBB0]/14 bg-[#081A16]/82 px-3 py-1.5 font-lab-mono text-[10px] text-[#9BCBB0] backdrop-blur-md"
          >
            Drag: Rotate · Scroll: Zoom · Right-Drag: Pan
          </div>
        </div>
      </div>

      {/* Representation Transparency Strip */}
      <div className="border-t border-[#9BCBB0]/12 bg-[#081A16]/90 px-3.5 py-2 text-[11px] text-[#A5B5AA]">
        <span className="font-lab-mono text-[10px] text-[#C5AA78] uppercase">
          Model Scope:
        </span>{' '}
        Canonical B-DNA schematic geometry (~2.0 nm width, ~3.4 nm pitch, ~136° glycosidic asymmetry creating major & minor grooves). Educational visualization only—not a molecular dynamics force-field simulation.
      </div>
    </div>
  );
}
