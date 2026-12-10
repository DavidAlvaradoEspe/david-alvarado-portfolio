import { DestroyRef, inject, Injectable } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BehaviorSubject } from 'rxjs';
import { I18nService } from '@app/i18n';
import { CVSection } from './cv.model';
import { CV_DATA } from './data';
import { CV_DATA_ES } from './dataEs';

@Injectable({
  providedIn: 'root'
})
export class DataProviderService {
  private readonly destroyRef = inject(DestroyRef);
  private readonly _currentData$ = new BehaviorSubject<CVSection[]>(CV_DATA);
  public readonly currentData$ = this._currentData$.asObservable();

  constructor(private readonly i18nService: I18nService) {
    this.updateDataBasedOnLanguage();

    this.i18nService.languageObservable
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((language) => {
        this._currentData$.next(this.getDataForLanguage(language));
      });
  }

  getCVData(): CVSection[] {
    return this.getDataForLanguage(this.i18nService.language);
  }

  getDataForLanguage(language: string): CVSection[] {
    if (language?.startsWith('es')) {
      return CV_DATA_ES;
    }
    return CV_DATA;
  }

  private updateDataBasedOnLanguage(): void {
    this._currentData$.next(this.getCVData());
  }
}
