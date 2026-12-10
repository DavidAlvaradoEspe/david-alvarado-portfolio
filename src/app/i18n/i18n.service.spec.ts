import { TestBed } from '@angular/core/testing';
import { TranslateModule } from '@ngx-translate/core';
import { I18nService } from './i18n.service';
import { DataProviderService } from '@app/shared/mockedData';

describe('I18nService & DataProviderService', () => {
  let i18nService: I18nService;
  let dataProvider: DataProviderService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [TranslateModule.forRoot()],
    });
    i18nService = TestBed.inject(I18nService);
    i18nService.init('en-US', ['en-US', 'es-ES']);
    dataProvider = TestBed.inject(DataProviderService);
  });

  it('should switch languages and update CV data reactively', () => {
    i18nService.language = 'en-US';
    const enData = dataProvider.getCVData();
    expect(enData.find((s) => s.id === 'about')?.label).toBe('KNOW ME');

    i18nService.language = 'es-ES';
    const esData = dataProvider.getCVData();
    expect(esData.find((s) => s.id === 'about')?.label).toBe('CONÓCEME');
  });

  it('should list projects in the expected order for both EN and ES', () => {
    const expectedOrder = [
      'Dispatch (Noti API)',
      'My Useless Degree',
      'Remates Sin Amarres',
      'SiteBio',
      'SoundContent360',
      'FASE ZERO Music',
      'ROTTU Systems',
      '3DCAL',
      'AMPDC',
      'PBYA',
    ];

    for (const lang of ['en-US', 'es-ES']) {
      const sections = dataProvider.getDataForLanguage(lang);
      const projectsSection = sections.find((s) => s.type === 'projects');
      expect(projectsSection?.type).toBe('projects');
      if (projectsSection?.type === 'projects') {
        expect(projectsSection.content.map((p) => p.name)).toEqual(expectedOrder);
      }
    }
  });
});
