import { Component, DestroyRef, ElementRef, HostListener, inject, NgZone, OnDestroy, OnInit, signal, ViewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BabylonSceneService, ShieldSystemService, NebulaBackgroundService } from '@app/@core/services';
import { PuzzleStore } from '@app/@core/store/puzzle.store';
import { SplashScreenService } from '@app/shared/components/splash-screen/splash-screen-service';
import { CVSection, DataProviderService, ProjectItem } from '@app/shared/mockedData';
import { LanguageSelectorComponent } from '@app/i18n';

// --- BABYLON CORE ---
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { Color3, Color4 } from '@babylonjs/core/Maths/math.color';
import { ActionManager } from '@babylonjs/core/Actions/actionManager';
import { ExecuteCodeAction } from '@babylonjs/core/Actions/directActions';
import { Observer } from '@babylonjs/core/Misc/observable';
import { Nullable } from '@babylonjs/core/types';
import { Scene } from '@babylonjs/core/scene';

// --- MESHES ---
import { Mesh } from '@babylonjs/core/Meshes/mesh';
import { AbstractMesh } from '@babylonjs/core/Meshes/abstractMesh';
import { MeshBuilder } from '@babylonjs/core/Meshes/meshBuilder';

// --- MATERIALS & TEXTURES ---
import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial';
import { DynamicTexture } from '@babylonjs/core/Materials/Textures/dynamicTexture';
import { Texture } from '@babylonjs/core/Materials/Textures/texture';
import { GridMaterial } from '@babylonjs/materials/grid/gridMaterial';

// --- ANIMATION ---
import { Animation } from '@babylonjs/core/Animations/animation';
import { CubicEase, EasingFunction } from '@babylonjs/core/Animations/easing';

// --- PARTICLES ---
import { ParticleSystem } from '@babylonjs/core/Particles/particleSystem';
import { MeshParticleEmitter } from '@babylonjs/core/Particles/EmitterTypes/meshParticleEmitter';
import '@babylonjs/core/Particles/particleSystemComponent';

import { isMobileDevice } from '@app/@core/utils';
import { TranslateDirective } from '@ngx-translate/core';

export type ProjectFilter = 'all' | 'own' | 'client';

const JSON_LD_SCRIPT_ID = 'holographic-room-jsonld';

@Component({
  selector: 'app-holographic-room',
  templateUrl: './holographic-room.html',
  styleUrl: './holographic-room.scss',
  imports: [LanguageSelectorComponent, TranslateDirective],
})
export class HolographicRoomComponent implements OnInit, OnDestroy {
  @ViewChild('renderCanvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('panelContent') panelContentRef?: ElementRef<HTMLDivElement>;

  private readonly destroyRef = inject(DestroyRef);

  // UI State Signals
  public readonly sections = signal<CVSection[]>([]);
  public readonly activeSection = signal<CVSection | null>(null);
  public readonly isDetailsOpen = signal<boolean>(false);
  public readonly projectFilter = signal<ProjectFilter>('all');

  private isTransitioning = false;
  private floatingObserver: Nullable<Observer<Scene>> = null;
  private readonly isMobile = isMobileDevice();
  private cvData: CVSection[] = [];
  private readonly labelTextures = new Map<string, DynamicTexture>();
  private initTimer: ReturnType<typeof setTimeout> | null = null;
  private splashTimer: ReturnType<typeof setTimeout> | null = null;
  private closeTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(
    private readonly babylonService: BabylonSceneService,
    private readonly ngZone: NgZone,
    protected readonly puzzleStore: PuzzleStore,
    private readonly splashService: SplashScreenService,
    private readonly shieldService: ShieldSystemService,
    private readonly nebulaService: NebulaBackgroundService,
    private readonly dataProvider: DataProviderService
  ) {}

  @HostListener('window:keydown.escape')
  public onEscapePressed(): void {
    if (this.isDetailsOpen()) {
      this.closeDetails();
    }
  }

  ngOnInit(): void {
    this.cvData = this.dataProvider.getCVData();
    this.sections.set(this.cvData);

    // Reactively update CV data and 3D planet labels without full page reload
    this.dataProvider.currentData$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((sections) => {
        this.cvData = sections;
        this.sections.set(sections);

        const currentActive = this.activeSection();
        if (currentActive) {
          const updatedActive = sections.find((s) => s.id === currentActive.id) ?? null;
          this.activeSection.set(updatedActive);
        }

        for (const section of sections) {
          const dt = this.labelTextures.get(section.id);
          if (dt) {
            this.drawLabelTexture(dt, section.label);
          }
        }
      });

    this.splashService.updateImage('assets/icons/opened-map.png');
    this.splashService.autoHide = false;
    this.splashService.buttonText = 'Go';
    this.splashService.show = true;
    this.puzzleStore.setLoading(true);
    this.splashService.updateMessage('Unlocking Map');

    this.injectStructuredData();

    this.ngZone.runOutsideAngular(() => {
      this.initTimer = setTimeout(() => {
        this.initScene().catch(console.error);
      }, 0);
    });
  }

  private injectStructuredData(): void {
    document.getElementById(JSON_LD_SCRIPT_ID)?.remove();

    const script = document.createElement('script');
    script.id = JSON_LD_SCRIPT_ID;
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'David Alvarado',
      jobTitle: 'AI Software Engineer & Full-Stack Developer',
      description: 'Systems Engineer specializing in AI engineering, multi-LLM workflows, enterprise RAG systems, and full-stack software architecture.',
      url: 'https://www.david-alvarado.com',
      image: 'https://www.david-alvarado.com/assets/images/DavidAboutMe.jpg',
      sameAs: [
        'https://www.linkedin.com/in/david-alvarado-dev/',
        'https://github.com/DavidAlvaradoEspe',
        'https://www.youtube.com/@D4veCovers'
      ]
    });
    document.head.appendChild(script);
  }

  private async initScene(): Promise<void> {
    const canvas = this.canvasRef.nativeElement;

    if (!canvas) {
      console.error('Canvas element not found!');
      return;
    }

    try {
      this.babylonService.initScene(
        canvas,
        {
          createEnvironmentTexture: false,
          createLights: true,
          allowCamControls: true,
          createGlowLayer: true
        },
        {
          removeKeyBoardInputs: true,
          autoElevation: false,
          disablePanning: true
        }
      );

      const scene = this.babylonService.currentScene;
      if (!scene) {
        console.error('Scene initialization failed!');
        return;
      }

      scene.clearColor = new Color4(0.02, 0.02, 0.08, 1);

      const camera = this.babylonService.currentCamera;
      if (camera) {
        camera.radius = 35;
        camera.beta = Math.PI / 2.3;
        camera.alpha = Math.PI * 2;
        camera.wheelPrecision = 30;
        camera.angularSensibilityX = 1500;
        camera.angularSensibilityY = 1500;

        camera.lowerRadiusLimit = 5;
        camera.upperRadiusLimit = 80;

        camera.lowerBetaLimit = 0.1;
        camera.upperBetaLimit = Math.PI - 0.1;
      }

      this.createGridUniverse();

      // Load all 3D GLB assets in parallel for faster startup
      await Promise.all([
        this.loadNebulaDome(),
        this.loadGalaxyModel(),
        this.createCentralHologram()
      ]);

      this.spawnCVConstellations();
      this.createShieldSystem();
      this.createNebulaBackground();

      this.babylonService.startAnimation();

      this.ngZone.run(() => {
        this.puzzleStore.setLoading(false);
        this.splashTimer = setTimeout(() => {
          this.splashService.hide();
        }, 500);
      });
    } catch (error) {
      console.error('Failed to initialize holographic room:', error);
      this.ngZone.run(() => {
        this.splashService.updateMessage('Error loading holographic interface');
        this.puzzleStore.setLoading(false);
      });
    }
  }

  private createGridUniverse(): void {
    const scene = this.babylonService.currentScene;
    if (!scene) return;

    const segments = this.isMobile ? 24 : 48;

    const gridSphere = MeshBuilder.CreateSphere('universe', { diameter: 100, segments }, scene);
    const gridMat = new GridMaterial('gridMat', scene);
    gridMat.majorUnitFrequency = 5;
    gridMat.minorUnitVisibility = 1;
    gridMat.gridRatio = 4;
    gridMat.mainColor = Color3.FromHexString('#005555');
    gridMat.lineColor = Color3.FromHexString('#00ffff');
    gridMat.opacity = 0.4;
    gridMat.backFaceCulling = false;
    gridMat.freeze();

    gridSphere.material = gridMat;
    gridSphere.isPickable = false;
    gridSphere.freezeWorldMatrix();
  }

  private async loadGalaxyModel(): Promise<void> {
    const scene = this.babylonService.currentScene;
    if (!scene) return;

    try {
      const assetContainer = await this.babylonService.loadModel('assets/models/solar_system.glb');
      assetContainer.addAllToScene();

      const loadedMeshes = assetContainer.meshes;
      if (loadedMeshes.length > 0) {
        const galaxyRoot = loadedMeshes[0];
        galaxyRoot.position = Vector3.Zero();
        galaxyRoot.scaling = new Vector3(0.1, 0.1, 0.1);

        const glowLayer = this.babylonService.currentGlowLayer;
        loadedMeshes.forEach((mesh: AbstractMesh) => {
          mesh.isPickable = false;
          if (mesh.material) {
            const material = mesh.material as StandardMaterial;
            material.alpha = 0.4;
            material.backFaceCulling = false;
          }
          if (glowLayer && mesh instanceof Mesh) {
            glowLayer.addExcludedMesh(mesh);
          }
        });
      }
    } catch (error) {
      console.error('Failed to load solar_system.glb:', error);
    }
  }

  private async loadNebulaDome(): Promise<void> {
    const scene = this.babylonService.currentScene;
    if (!scene) return;

    try {
      const assetContainer = await this.babylonService.loadModel('assets/models/nebula_dome.glb');
      assetContainer.addAllToScene();

      const loadedMeshes = assetContainer.meshes;
      if (loadedMeshes.length > 0) {
        const nebulaRoot = loadedMeshes[0];
        nebulaRoot.position = Vector3.Zero();
        nebulaRoot.scaling = new Vector3(100, 100, 100);

        const glowLayer = this.babylonService.currentGlowLayer;
        loadedMeshes.forEach((mesh: AbstractMesh) => {
          mesh.isPickable = false;
          if (mesh.material) {
            const material = mesh.material as StandardMaterial;
            material.backFaceCulling = false;
          }
          if (glowLayer && mesh instanceof Mesh) {
            glowLayer.addExcludedMesh(mesh);
          }
        });
      }
    } catch (error) {
      console.error('Failed to load nebula_dome.glb:', error);
    }
  }

  private async createCentralHologram(): Promise<AbstractMesh> {
    const scene = this.babylonService.currentScene;
    if (!scene) throw new Error('Scene not initialized');
    const coreGroup = new Mesh('coreGroup', scene);

    try {
      const assetContainer = await this.babylonService.loadModel('assets/models/treasure_map.glb');
      assetContainer.addAllToScene();

      const loadedMeshes = assetContainer.meshes;
      if (loadedMeshes.length > 0) {
        const treasureMap = loadedMeshes[0];
        treasureMap.parent = coreGroup;
        treasureMap.scaling = new Vector3(1, 1, 1);

        // Reuse a single frozen material across all treasure_map sub-meshes
        const sharedGreenMat = new StandardMaterial('treasureMapGreen', scene);
        sharedGreenMat.emissiveColor = Color3.FromHexString('#038a03');
        sharedGreenMat.diffuseColor = Color3.Black();
        sharedGreenMat.specularColor = Color3.Black();
        sharedGreenMat.disableLighting = true;
        sharedGreenMat.alpha = 0.3;
        sharedGreenMat.freeze();

        loadedMeshes.forEach((mesh: AbstractMesh) => {
          mesh.isPickable = false;
          if (mesh.material) {
            mesh.material = sharedGreenMat;
          }
        });
      }
    } catch (error) {
      console.error('Failed to load treasure_map.glb, using fallback sphere', error);

      const planet = MeshBuilder.CreateSphere('corePlanet', {
        diameter: 10,
        segments: this.isMobile ? 24 : 48
      }, scene);
      planet.parent = coreGroup;

      const planetMat = new StandardMaterial('planetMat', scene);
      planetMat.diffuseColor = Color3.FromHexString('#00aa00');
      planetMat.specularColor = Color3.FromHexString('#33ff33');
      planetMat.emissiveColor = Color3.Black();
      planetMat.alpha = 1.0;
      planet.material = planetMat;
    }

    let floatTime = 0;
    this.floatingObserver = scene.onBeforeRenderObservable.add(() => {
      const dtSeconds = Math.min(scene.getEngine().getDeltaTime() / 1000, 0.1);
      floatTime += dtSeconds * 1.8;
      coreGroup.position.y = Math.sin(floatTime) * 0.25;
    });

    // RING 1
    const ring1 = MeshBuilder.CreateTorus('ring1', {
      diameter: 25,
      thickness: 0.12,
      tessellation: this.isMobile ? 32 : 48
    }, scene);
    ring1.parent = coreGroup;
    ring1.position = Vector3.Zero();
    ring1.rotation.x = Math.PI + Math.PI / 8;
    ring1.isPickable = false;

    const ring1Mat = new StandardMaterial('ring1Mat', scene);
    ring1Mat.emissiveColor = Color3.FromHexString('#00ff00');
    ring1Mat.diffuseColor = Color3.Black();
    ring1Mat.specularColor = Color3.Black();
    ring1Mat.disableLighting = true;
    ring1Mat.alpha = 0.85;
    ring1Mat.freeze();
    ring1.material = ring1Mat;

    // RING 2
    const particleSystem = this.createParticlesRing();
    const ring2Base = particleSystem?.emitter as AbstractMesh | undefined;
    if (ring2Base) {
      ring2Base.parent = coreGroup;
      ring2Base.position = Vector3.Zero();
      ring2Base.rotation.x = Math.PI - Math.PI / 8;
    }

    return coreGroup;
  }

  private spawnCVConstellations(): void {
    const radius = 14;
    const sections = this.cvData;
    const total = sections.length;

    sections.forEach((section: CVSection, index: number) => {
      const angle = (index / total) * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const y = Math.sin(angle * 3) * 1.5;

      const pos = new Vector3(x, y, z);
      const color = '#00ffff';
      const sectionId = section.id;

      const node = this.createOrbitalNode(sectionId, section.label, pos, color, () => {
        const latestSection = this.cvData.find((s) => s.id === sectionId);
        if (latestSection) {
          this.onNodeClicked(latestSection, node);
        }
      });
    });
  }

  private onNodeClicked(section: CVSection, mesh: AbstractMesh): void {
    if (this.isDetailsOpen()) return;

    this.ngZone.run(() => {
      this.flyToMesh(mesh, 7, () => {
        this.ngZone.run(() => {
          this.projectFilter.set('all');
          this.activeSection.set(section);
          this.isDetailsOpen.set(true);
        });
      });
    });
  }

  public selectSectionById(sectionId: string): void {
    const target = this.cvData.find((s) => s.id === sectionId);
    if (!target) return;

    this.projectFilter.set('all');
    this.activeSection.set(target);

    const contentEl = this.panelContentRef?.nativeElement;
    if (contentEl) {
      if (typeof contentEl.scrollTo === 'function') {
        contentEl.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        contentEl.scrollTop = 0;
      }
    }
  }

  public setProjectFilter(filter: ProjectFilter): void {
    this.projectFilter.set(filter);
  }

  public isOwnProduct(project: ProjectItem): boolean {
    return project.category === 'Own Product' || project.category === 'Producto Propio';
  }

  public countOwnProducts(projects: ProjectItem[]): number {
    return projects.filter((project) => this.isOwnProduct(project)).length;
  }

  public getFilteredProjects(projects: ProjectItem[]): ProjectItem[] {
    const filter = this.projectFilter();
    if (filter === 'own') {
      return projects.filter((project) => this.isOwnProduct(project));
    }
    if (filter === 'client') {
      return projects.filter((project) => !this.isOwnProduct(project));
    }
    return projects;
  }

  public closeDetails(): void {
    this.isDetailsOpen.set(false);
    this.projectFilter.set('all');
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
    }
    this.closeTimer = setTimeout(() => {
      this.activeSection.set(null);
      this.resetCameraView();
      this.closeTimer = null;
    }, 100);
  }

  public createOrbitalNode(
    sectionId: string,
    label: string,
    position: Vector3,
    colorHex: string,
    onClick: () => void
  ): AbstractMesh {
    const scene = this.babylonService.currentScene;
    if (!scene) throw new Error('Scene not initialized');

    const segments = this.isMobile ? 8 : 16;

    const nodeGroup = new Mesh(`${sectionId}_group`, scene);
    nodeGroup.position = position;

    const planet = MeshBuilder.CreateSphere(sectionId, { diameter: 2, segments }, scene);
    planet.parent = nodeGroup;
    const mat = new StandardMaterial(`${sectionId}_mat`, scene);
    mat.emissiveColor = Color3.FromHexString(colorHex);
    mat.alpha = 0.8;
    planet.material = mat;

    const atmo = MeshBuilder.CreateSphere(`${sectionId}_atmo`, { diameter: 1.5, segments }, scene);
    atmo.parent = nodeGroup;
    const atmoMat = new StandardMaterial(`${sectionId}_atmoMat`, scene);
    atmoMat.emissiveColor = Color3.FromHexString(colorHex);
    atmoMat.alpha = 0.3;
    atmo.material = atmoMat;

    planet.isPickable = true;
    atmo.isPickable = false;
    nodeGroup.isPickable = false;

    planet.actionManager = new ActionManager(scene);
    planet.actionManager.registerAction(
      new ExecuteCodeAction(ActionManager.OnPickTrigger, () => {
        if (!this.isTransitioning) onClick();
      })
    );

    this.setupConstellationHoverEffect(planet, atmo, colorHex);
    this.createHolographicLabel(sectionId, label, nodeGroup);
    this.createConnectionBeam(Vector3.Zero(), position);

    return nodeGroup;
  }

  private setupConstellationHoverEffect(
    planet: Mesh,
    atmosphere: Mesh,
    originalColorHex: string
  ): void {
    const scene = this.babylonService.currentScene;
    if (!scene) return;

    if (!planet.actionManager) {
      planet.actionManager = new ActionManager(scene);
    }

    const originalColor = Color3.FromHexString(originalColorHex);
    const hoverColor = Color3.FromHexString('#FF8C00');
    const brightHoverColor = Color3.FromHexString('#FFA500');

    const planetMat = planet.material as StandardMaterial;
    const atmoMat = atmosphere.material as StandardMaterial;

    planet.actionManager.registerAction(
      new ExecuteCodeAction(ActionManager.OnPointerOverTrigger, () => {
        if (!this.isTransitioning) {
          planetMat.emissiveColor = brightHoverColor;
          atmoMat.emissiveColor = hoverColor;
        }
      })
    );

    planet.actionManager.registerAction(
      new ExecuteCodeAction(ActionManager.OnPointerOutTrigger, () => {
        planetMat.emissiveColor = originalColor;
        atmoMat.emissiveColor = originalColor;
      })
    );
  }

  private createConnectionBeam(start: Vector3, end: Vector3): void {
    const scene = this.babylonService.currentScene;
    if (!scene) return;

    const line = MeshBuilder.CreateLines('beam', { points: [start, end] }, scene);
    line.color = Color3.FromHexString('#00ffff');
    line.alpha = 0.3;
    line.isPickable = false;
  }

  private createParticlesRing(): ParticleSystem | undefined {
    const scene = this.babylonService.currentScene;
    if (!scene) return undefined;

    const particleCount = this.isMobile ? 400 : 1000;
    const tessellation = this.isMobile ? 24 : 48;

    const torusEmitter = MeshBuilder.CreateTorus(
      'torusEmitter',
      {
        diameter: 25,
        thickness: 0.5,
        tessellation
      },
      scene
    );
    torusEmitter.isVisible = false;
    torusEmitter.isPickable = false;
    torusEmitter.scaling.y = 0.01;

    const cloudSystem = new ParticleSystem('clouds', particleCount, scene);
    cloudSystem.particleTexture = new Texture('assets/textures/flame.png', scene);
    cloudSystem.emitter = torusEmitter;
    cloudSystem.particleEmitterType = new MeshParticleEmitter(torusEmitter);

    cloudSystem.color1 = new Color4(0.2, 1.0, 0.3, 0.8);
    cloudSystem.color2 = new Color4(0.0, 1.0, 0.1, 0.7);
    cloudSystem.colorDead = new Color4(0.0, 0.5, 0.1, 0.0);

    cloudSystem.minSize = 0.8;
    cloudSystem.maxSize = 1.5;

    cloudSystem.updateSpeed = 0.002;
    cloudSystem.minLifeTime = 10800 * 60 * cloudSystem.updateSpeed;
    cloudSystem.maxLifeTime = cloudSystem.minLifeTime;

    cloudSystem.emitRate = 0;
    cloudSystem.manualEmitCount = particleCount;
    cloudSystem.gravity = Vector3.Zero();

    cloudSystem.minEmitPower = 0;
    cloudSystem.maxEmitPower = 0;

    cloudSystem.minAngularSpeed = 0;
    cloudSystem.maxAngularSpeed = Math.PI * 2;

    cloudSystem.blendMode = ParticleSystem.BLENDMODE_ONEONE;
    cloudSystem.isBillboardBased = true;

    cloudSystem.start();
    return cloudSystem;
  }

  private createHolographicLabel(sectionId: string, text: string, parent: AbstractMesh): void {
    const scene = this.babylonService.currentScene;
    if (!scene) return;

    const plane = MeshBuilder.CreatePlane(`label_${sectionId}`, { width: 12, height: 3 }, scene);
    plane.parent = parent;
    plane.position.y = -2.8;
    plane.billboardMode = Mesh.BILLBOARDMODE_ALL;
    plane.isPickable = false;

    const texWidth = this.isMobile ? 512 : 1024;
    const texHeight = this.isMobile ? 128 : 256;
    const dt = new DynamicTexture(`labelTex_${sectionId}`, { width: texWidth, height: texHeight }, scene);
    dt.hasAlpha = true;

    this.drawLabelTexture(dt, text);
    this.labelTextures.set(sectionId, dt);

    const mat = new StandardMaterial(`labelMat_${sectionId}`, scene);
    mat.diffuseTexture = dt;
    mat.emissiveColor = Color3.FromHexString('#ffffff').scaleInPlace(1.3);
    mat.opacityTexture = dt;
    mat.alpha = 1.0;
    mat.disableLighting = true;
    mat.backFaceCulling = false;
    plane.material = mat;

    this.babylonService.currentGlowLayer?.addExcludedMesh(plane);
  }

  private drawLabelTexture(dt: DynamicTexture, text: string): void {
    const { width, height } = dt.getSize();
    const scale = width / 2048;
    const ctx = dt.getContext();

    ctx.clearRect(0, 0, width, height);

    const upperText = text.toUpperCase();
    const fontSize = Math.round(140 * scale);
    ctx.font = `700 ${fontSize}px "TreasurePlanet", sans-serif`;

    const textMetrics = ctx.measureText(upperText);
    const x = (width - textMetrics.width) / 2;
    const y = Math.round(280 * scale);

    const blueGlow = '#003875';

    ctx.shadowColor = blueGlow;
    ctx.shadowBlur = Math.round(24 * scale);
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    ctx.fillStyle = blueGlow;
    ctx.fillText(upperText, x, y);

    ctx.shadowBlur = 0;
    ctx.lineWidth = Math.max(2, Math.round(8 * scale));
    ctx.strokeStyle = '#000000';
    ctx.strokeText(upperText, x, y);

    ctx.shadowBlur = Math.round(8 * scale);
    ctx.shadowColor = '#ffffff';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(upperText, x, y);

    dt.update();
  }

  public flyToMesh(targetMesh: AbstractMesh, radius = 4, onComplete?: () => void): void {
    const scene = this.babylonService.currentScene;
    const camera = this.babylonService.currentCamera;
    if (!scene || !camera || this.isTransitioning) return;

    this.isTransitioning = true;
    const frameRate = 30;
    const duration = 60;

    const targetPos = targetMesh.absolutePosition.clone();

    const animRadius = new Animation('zoom', 'radius', frameRate, Animation.ANIMATIONTYPE_FLOAT, Animation.ANIMATIONLOOPMODE_CONSTANT);
    const animTarget = new Animation('move', 'target', frameRate, Animation.ANIMATIONTYPE_VECTOR3, Animation.ANIMATIONLOOPMODE_CONSTANT);

    const easing = new CubicEase();
    easing.setEasingMode(EasingFunction.EASINGMODE_EASEINOUT);
    animRadius.setEasingFunction(easing);
    animTarget.setEasingFunction(easing);

    animRadius.setKeys([{ frame: 0, value: camera.radius }, { frame: duration, value: radius }]);
    animTarget.setKeys([{ frame: 0, value: camera.target }, { frame: duration, value: targetPos }]);

    scene.beginDirectAnimation(camera, [animRadius, animTarget], 0, duration, false, 1, () => {
      this.isTransitioning = false;
      onComplete?.();
    });
  }

  public resetCameraView(onComplete?: () => void): void {
    const scene = this.babylonService.currentScene;
    const camera = this.babylonService.currentCamera;
    if (!scene || !camera) return;

    this.isTransitioning = true;
    const frameRate = 60;
    const duration = 90;

    const animRadius = new Animation('zoomOut', 'radius', frameRate, Animation.ANIMATIONTYPE_FLOAT, Animation.ANIMATIONLOOPMODE_CONSTANT);
    const animTarget = new Animation('resetTarget', 'target', frameRate, Animation.ANIMATIONTYPE_VECTOR3, Animation.ANIMATIONLOOPMODE_CONSTANT);

    const easing = new CubicEase();
    easing.setEasingMode(EasingFunction.EASINGMODE_EASEINOUT);
    animRadius.setEasingFunction(easing);
    animTarget.setEasingFunction(easing);

    animRadius.setKeys([{ frame: 0, value: camera.radius }, { frame: duration, value: 40 }]);
    animTarget.setKeys([{ frame: 0, value: camera.target }, { frame: duration, value: Vector3.Zero() }]);

    scene.beginDirectAnimation(camera, [animRadius, animTarget], 0, duration, false, 1, () => {
      this.isTransitioning = false;
      onComplete?.();
    });
  }

  private createNebulaBackground(): void {
    const scene = this.babylonService.currentScene;
    if (!scene) return;

    const starsCount = this.isMobile ? 900 : 1800;
    const nebulaCount = this.isMobile ? 75 : 150;

    this.nebulaService.createNebulaBackground(scene, true, starsCount, nebulaCount);
    this.nebulaService.startSystems();
  }

  private createShieldSystem(): void {
    const scene = this.babylonService.currentScene;
    if (!scene) return;

    this.shieldService.createShieldSystem(scene, 0, 25);
    this.shieldService.startAnimation();
  }

  ngOnDestroy(): void {
    if (this.initTimer) clearTimeout(this.initTimer);
    if (this.splashTimer) clearTimeout(this.splashTimer);
    if (this.closeTimer) clearTimeout(this.closeTimer);

    document.getElementById(JSON_LD_SCRIPT_ID)?.remove();

    if (this.floatingObserver && this.babylonService.currentScene) {
      this.babylonService.currentScene.onBeforeRenderObservable.remove(this.floatingObserver);
      this.floatingObserver = null;
    }

    this.labelTextures.clear();
    this.dispose();
  }

  dispose(): void {
    this.nebulaService.dispose();
    this.shieldService.dispose();
    this.babylonService.dispose();
  }
}
