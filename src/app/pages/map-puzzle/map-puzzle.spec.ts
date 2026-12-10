import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { vi } from 'vitest';

import { MapPuzzleComponent } from './map-puzzle';
import { BabylonSceneService } from '@app/@core/services';

describe('MapPuzzleComponent', () => {
  let component: MapPuzzleComponent;
  let fixture: ComponentFixture<MapPuzzleComponent>;

  beforeEach(async () => {
    const babylonStub = {
      initScene: vi.fn(),
      startAnimation: vi.fn(),
      stopAnimation: vi.fn(),
      dispose: vi.fn(),
      loadModel: vi.fn(),
      currentScene: null,
      currentCamera: null,
      parentBox: null,
    };

    await TestBed.configureTestingModule({
      imports: [MapPuzzleComponent, TranslateModule.forRoot()],
      providers: [
        provideRouter([]),
        { provide: BabylonSceneService, useValue: babylonStub },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(MapPuzzleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
