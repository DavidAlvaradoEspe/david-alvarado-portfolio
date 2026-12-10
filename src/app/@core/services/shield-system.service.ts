import { Injectable } from '@angular/core';

import { Scene } from '@babylonjs/core/scene';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { Color3 } from '@babylonjs/core/Maths/math.color';

import { Mesh } from '@babylonjs/core/Meshes/mesh';
import { MeshBuilder } from '@babylonjs/core/Meshes/meshBuilder';
import { TransformNode } from '@babylonjs/core/Meshes/transformNode';
import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial';
import { Observer } from '@babylonjs/core/Misc/observable';
import { Nullable } from '@babylonjs/core/types';
import { isMobileDevice } from '../utils';

const SHIELD_CONFIG = {
  NEON_COLOR: new Color3(0.1, 1.0, 0.1),
  // Radians per second (equivalent to ~0.001 rad/frame at 60 FPS)
  ROTATION_SPEED_Y_RAD_PER_SEC: 0.06,
  STROKE_WIDTH: 0.08,

  MOBILE_GLYPH_COUNT: 20,
  DESKTOP_GLYPH_COUNT: 50,

  MOBILE_TUBE_TESSELLATION: 4,
  DESKTOP_TUBE_TESSELLATION: 8,

  MOBILE_SPHERE_SEGMENTS: 4,
  DESKTOP_SPHERE_SEGMENTS: 8,

  MOBILE_ARC_SEGMENTS: 12,
  DESKTOP_ARC_SEGMENTS: 24,

  DEFAULT_RADIUS: 20,
  RADIUS_VARIATION: 4.0,

  MOBILE_MIN_RING_COUNT: 1,
  MOBILE_MAX_RING_COUNT: 2,
  DESKTOP_MIN_RING_COUNT: 1,
  DESKTOP_MAX_RING_COUNT: 3,

  BASE_RING_RADIUS: 0.8,
  RING_SPACING: 0.5,
  DOT_SCALE: 0.4,
  CONNECTOR_DOT_SCALE: 0.3,
  CONNECTOR_BASE_RADIUS: 0.6,
  MIN_LINE_LENGTH: 2.0,
  MAX_LINE_LENGTH: 4.0,

  MOBILE_MIN_GLYPH_SCALE: 0.3,
  MOBILE_MAX_GLYPH_SCALE: 0.6,
  DESKTOP_MIN_GLYPH_SCALE: 0.5,
  DESKTOP_MAX_GLYPH_SCALE: 1.0,
} as const;

@Injectable({
  providedIn: 'root'
})
export class ShieldSystemService {
  private shieldRoot: TransformNode | null = null;
  private mergedShieldMesh: Mesh | null = null;
  private neonMaterial: StandardMaterial | null = null;
  private scene: Scene | null = null;
  private rotationObserver: Nullable<Observer<Scene>> = null;
  private isAnimating = false;
  private isMobile = false;
  private glyphCount = 0;

  public createShieldSystem(
    scene: Scene,
    glyphCount = 0,
    radius: number = SHIELD_CONFIG.DEFAULT_RADIUS
  ): TransformNode {
    // Dispose any existing shield before creating a new one
    if (this.shieldRoot || this.neonMaterial) {
      this.dispose();
    }

    this.scene = scene;
    this.isMobile = isMobileDevice();

    const finalGlyphCount = glyphCount > 0
      ? glyphCount
      : (this.isMobile ? SHIELD_CONFIG.MOBILE_GLYPH_COUNT : SHIELD_CONFIG.DESKTOP_GLYPH_COUNT);
    this.glyphCount = finalGlyphCount;

    this.createNeonMaterial(scene);
    this.shieldRoot = this.generateSpaceHUD(finalGlyphCount, radius, scene);

    return this.shieldRoot;
  }

  public startAnimation(): void {
    if (!this.scene || !this.shieldRoot || this.isAnimating) return;

    this.isAnimating = true;
    const activeScene = this.scene;
    this.rotationObserver = activeScene.onBeforeRenderObservable.add(() => {
      if (this.shieldRoot && this.isAnimating) {
        const dtSeconds = Math.min(activeScene.getEngine().getDeltaTime() / 1000, 0.1);
        this.shieldRoot.rotation.y += SHIELD_CONFIG.ROTATION_SPEED_Y_RAD_PER_SEC * dtSeconds;
      }
    });
  }

  public stopAnimation(): void {
    this.isAnimating = false;
    if (this.rotationObserver && this.scene) {
      this.scene.onBeforeRenderObservable.remove(this.rotationObserver);
      this.rotationObserver = null;
    }
  }

  public dispose(): void {
    this.stopAnimation();

    if (this.mergedShieldMesh) {
      this.mergedShieldMesh.dispose();
      this.mergedShieldMesh = null;
    }

    if (this.shieldRoot) {
      this.shieldRoot.dispose();
      this.shieldRoot = null;
    }

    if (this.neonMaterial) {
      this.neonMaterial.dispose();
      this.neonMaterial = null;
    }

    this.glyphCount = 0;
    this.scene = null;
  }

  public updateRadius(newRadius: number): void {
    if (!this.scene || !this.shieldRoot) return;

    const currentScene = this.scene;
    const currentGlyphCount = this.glyphCount;
    const wasAnimating = this.isAnimating;

    this.dispose();
    this.createShieldSystem(currentScene, currentGlyphCount, newRadius);
    if (wasAnimating) {
      this.startAnimation();
    }
  }

  private createNeonMaterial(scene: Scene): void {
    this.neonMaterial = new StandardMaterial('neonMat', scene);
    this.neonMaterial.emissiveColor = SHIELD_CONFIG.NEON_COLOR;
    this.neonMaterial.diffuseColor = Color3.Black();
    this.neonMaterial.specularColor = Color3.Black();
    this.neonMaterial.disableLighting = true;
    this.neonMaterial.alpha = 1;
    this.neonMaterial.freeze();
  }

  private createArcPoints(
    radius: number,
    startAngle: number,
    endAngle: number,
    segments: number
  ): Vector3[] {
    const points: Vector3[] = [];
    for (let i = 0; i <= segments; i++) {
      const theta = startAngle + (i / segments) * (endAngle - startAngle);
      points.push(new Vector3(Math.cos(theta) * radius, Math.sin(theta) * radius, 0));
    }
    return points;
  }

  private createStrokeMesh(points: Vector3[], width: number, scene: Scene): Mesh {
    const tessellation = this.isMobile
      ? SHIELD_CONFIG.MOBILE_TUBE_TESSELLATION
      : SHIELD_CONFIG.DESKTOP_TUBE_TESSELLATION;

    return MeshBuilder.CreateTube('stroke', {
      path: points,
      radius: width / 2,
      tessellation,
      cap: Mesh.CAP_ALL,
      updatable: false
    }, scene);
  }

  private createDotMesh(scale: number, scene: Scene): Mesh {
    const segments = this.isMobile
      ? SHIELD_CONFIG.MOBILE_SPHERE_SEGMENTS
      : SHIELD_CONFIG.DESKTOP_SPHERE_SEGMENTS;

    const dot = MeshBuilder.CreateSphere('dot', {
      diameter: 1,
      segments
    }, scene);
    dot.scaling = new Vector3(scale, scale, 0.1);
    return dot;
  }

  private createConcentricGlyph(scene: Scene, collectedMeshes: Mesh[]): TransformNode {
    const container = new TransformNode('glyphConcentric', scene);

    if (Math.random() > 0.2) {
      const dot = this.createDotMesh(SHIELD_CONFIG.DOT_SCALE, scene);
      dot.parent = container;
      collectedMeshes.push(dot);
    }

    const minRingCount = this.isMobile
      ? SHIELD_CONFIG.MOBILE_MIN_RING_COUNT
      : SHIELD_CONFIG.DESKTOP_MIN_RING_COUNT;
    const maxRingCount = this.isMobile
      ? SHIELD_CONFIG.MOBILE_MAX_RING_COUNT
      : SHIELD_CONFIG.DESKTOP_MAX_RING_COUNT;

    const ringCount = Math.floor(Math.random() * (maxRingCount - minRingCount + 1)) + minRingCount;
    const arcSegments = this.isMobile
      ? SHIELD_CONFIG.MOBILE_ARC_SEGMENTS
      : SHIELD_CONFIG.DESKTOP_ARC_SEGMENTS;

    for (let i = 0; i < ringCount; i++) {
      const radius = SHIELD_CONFIG.BASE_RING_RADIUS + (i * SHIELD_CONFIG.RING_SPACING);
      let start = 0;
      let end = Math.PI * 2;

      if (Math.random() > 0.4) {
        start = Math.random() * Math.PI * 2;
        const gap = Math.random() * 1.5 + 0.5;
        end = start + (Math.PI * 2) - gap;
      }

      const points = this.createArcPoints(radius, start, end, arcSegments);
      const ring = this.createStrokeMesh(points, SHIELD_CONFIG.STROKE_WIDTH, scene);
      ring.parent = container;
      ring.rotation.z = Math.random() * Math.PI * 2;
      collectedMeshes.push(ring);
    }

    return container;
  }

  private createConnectorGlyph(scene: Scene, collectedMeshes: Mesh[]): TransformNode {
    const container = new TransformNode('glyphConnector', scene);
    const arcSegments = this.isMobile
      ? SHIELD_CONFIG.MOBILE_ARC_SEGMENTS
      : SHIELD_CONFIG.DESKTOP_ARC_SEGMENTS;

    const points = this.createArcPoints(
      SHIELD_CONFIG.CONNECTOR_BASE_RADIUS,
      0,
      Math.PI * 2,
      arcSegments
    );
    const ring = this.createStrokeMesh(points, SHIELD_CONFIG.STROKE_WIDTH, scene);
    ring.parent = container;
    collectedMeshes.push(ring);

    const lineLength = SHIELD_CONFIG.MIN_LINE_LENGTH +
      Math.random() * (SHIELD_CONFIG.MAX_LINE_LENGTH - SHIELD_CONFIG.MIN_LINE_LENGTH);
    const linePoints = [
      new Vector3(SHIELD_CONFIG.CONNECTOR_BASE_RADIUS, 0, 0),
      new Vector3(SHIELD_CONFIG.CONNECTOR_BASE_RADIUS + lineLength, 0, 0)
    ];
    const line = this.createStrokeMesh(linePoints, SHIELD_CONFIG.STROKE_WIDTH, scene);
    line.parent = container;
    collectedMeshes.push(line);

    const dot = this.createDotMesh(SHIELD_CONFIG.CONNECTOR_DOT_SCALE, scene);
    dot.position.x = SHIELD_CONFIG.CONNECTOR_BASE_RADIUS + lineLength;
    dot.parent = container;
    collectedMeshes.push(dot);

    container.rotation.z = Math.random() * Math.PI * 2;

    return container;
  }

  private generateSpaceHUD(count: number, radiusFromCenter: number, scene: Scene): TransformNode {
    const rootNode = new TransformNode('shieldRoot', scene);
    const tempContainers: TransformNode[] = [];
    const meshesToMerge: Mesh[] = [];

    const minScale = this.isMobile
      ? SHIELD_CONFIG.MOBILE_MIN_GLYPH_SCALE
      : SHIELD_CONFIG.DESKTOP_MIN_GLYPH_SCALE;
    const maxScale = this.isMobile
      ? SHIELD_CONFIG.MOBILE_MAX_GLYPH_SCALE
      : SHIELD_CONFIG.DESKTOP_MAX_GLYPH_SCALE;

    for (let i = 0; i < count; i++) {
      const glyphContainer = Math.random() > 0.3
        ? this.createConcentricGlyph(scene, meshesToMerge)
        : this.createConnectorGlyph(scene, meshesToMerge);

      glyphContainer.parent = rootNode;
      tempContainers.push(glyphContainer);

      const phi = Math.acos(2 * Math.random() - 1);
      const theta = Math.random() * 2 * Math.PI;
      const r = radiusFromCenter + (Math.random() * SHIELD_CONFIG.RADIUS_VARIATION);

      glyphContainer.position = new Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi)
      );

      glyphContainer.lookAt(Vector3.Zero());
      glyphContainer.rotation.x -= Math.PI / 2;

      const scale = minScale + Math.random() * (maxScale - minScale);
      glyphContainer.scaling = new Vector3(scale, scale, scale);
    }

    // Bake world transforms and merge all static shield geometry into a single draw call
    rootNode.computeWorldMatrix(true);
    for (const container of tempContainers) {
      container.computeWorldMatrix(true);
    }
    for (const mesh of meshesToMerge) {
      mesh.computeWorldMatrix(true);
      mesh.bakeCurrentTransformIntoVertices();
      mesh.parent = null;
    }
    for (const container of tempContainers) {
      container.dispose();
    }

    if (meshesToMerge.length > 0) {
      const merged = Mesh.MergeMeshes(meshesToMerge, true, true, undefined, false, false);
      if (merged) {
        merged.name = 'shieldMergedHUD';
        merged.parent = rootNode;
        merged.material = this.neonMaterial;
        merged.isPickable = false;
        this.mergedShieldMesh = merged;
      }
    }

    return rootNode;
  }

  public get shieldRootNode(): TransformNode | null {
    return this.shieldRoot;
  }

  public get isShieldAnimating(): boolean {
    return this.isAnimating;
  }
}
