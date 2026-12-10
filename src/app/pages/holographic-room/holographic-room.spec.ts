import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateModule } from '@ngx-translate/core';
import { vi } from 'vitest';

import { HolographicRoomComponent } from './holographic-room';
import { BabylonSceneService, NebulaBackgroundService, ShieldSystemService } from '@app/@core/services';

describe('HolographicRoomComponent', () => {
  let component: HolographicRoomComponent;
  let fixture: ComponentFixture<HolographicRoomComponent>;

  beforeEach(async () => {
    const babylonStub = {
      initScene: vi.fn(),
      startAnimation: vi.fn(),
      stopAnimation: vi.fn(),
      dispose: vi.fn(),
      loadModel: vi.fn(),
      currentScene: null,
      currentCamera: null,
      currentGlowLayer: null,
    };

    const nebulaStub = {
      createNebulaBackground: vi.fn(),
      startSystems: vi.fn(),
      dispose: vi.fn(),
    };

    const shieldStub = {
      createShieldSystem: vi.fn(),
      startAnimation: vi.fn(),
      dispose: vi.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [HolographicRoomComponent, TranslateModule.forRoot()],
      providers: [
        { provide: BabylonSceneService, useValue: babylonStub },
        { provide: NebulaBackgroundService, useValue: nebulaStub },
        { provide: ShieldSystemService, useValue: shieldStub },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(HolographicRoomComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should close details when Escape is pressed', () => {
    component.isDetailsOpen.set(true);
    component.onEscapePressed();
    expect(component.isDetailsOpen()).toBe(false);
  });

  it('should switch active section directly via selectSectionById', () => {
    component.selectSectionById('projects');
    expect(component.activeSection()?.id).toBe('projects');
    expect(component.projectFilter()).toBe('all');

    const projectsSection = component.activeSection();
    if (projectsSection?.type === 'projects') {
      expect(component.countOwnProducts(projectsSection.content)).toBe(4);

      component.setProjectFilter('own');
      expect(component.getFilteredProjects(projectsSection.content).length).toBe(4);

      component.setProjectFilter('client');
      expect(component.getFilteredProjects(projectsSection.content).length).toBe(6);
    }
  });
});
