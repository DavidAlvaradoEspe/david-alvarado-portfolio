import { DestroyRef, inject, Injectable } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BehaviorSubject, concatMap, delay, of, Subject, switchMap, tap } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root',
})
export class SplashScreenService {
  private readonly destroyRef = inject(DestroyRef);

  private readonly _show$ = new BehaviorSubject<boolean>(false);
  public readonly show$ = this._show$.asObservable();

  private readonly _message$ = new BehaviorSubject<string>('');
  public readonly message$ = this._message$.asObservable();

  private readonly _image$ = new BehaviorSubject<string>('assets/icons/map-icon.png');
  public readonly image$ = this._image$.asObservable();

  private readonly _showButton$ = new BehaviorSubject<boolean>(false);
  public readonly showButton$ = this._showButton$.asObservable();

  private readonly _buttonText$ = new BehaviorSubject<string>('');
  public readonly buttonText$ = this._buttonText$.asObservable();

  private readonly _textVisible$ = new BehaviorSubject<boolean>(true);
  public readonly textVisible$ = this._textVisible$.asObservable();

  private readonly _messageRequest$ = new Subject<string>();

  private readonly _isExiting$ = new BehaviorSubject<boolean>(false);
  public readonly isExiting$ = this._isExiting$.asObservable();

  private exitTimer: ReturnType<typeof setTimeout> | null = null;

  public isTransparent = false;
  public autoHide = true;

  public get buttonText(): string {
    return this._buttonText$.value;
  }

  public set buttonText(value: string) {
    this.updateButtonText(value);
  }

  constructor(private readonly translateService: TranslateService) {
    this.initializeTranslations();

    this.translateService.onLangChange
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.initializeTranslations();
      });

    this._messageRequest$
      .pipe(
        concatMap((msg) => {
          this._textVisible$.next(false);
          return of(msg).pipe(
            delay(300),
            switchMap((newMsg) => this.translateService.get(newMsg)),
            tap((translatedMsg) => {
              this._message$.next(translatedMsg);
              this._textVisible$.next(true);
            }),
            delay(500)
          );
        }),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe();
  }

  private initializeTranslations(): void {
    this._message$.next(this.translateService.instant('Engaging Mechanism'));
    this._buttonText$.next(this.translateService.instant('LAUNCH'));
  }

  public forceClose(): void {
    this._isExiting$.next(true);

    if (this.exitTimer) {
      clearTimeout(this.exitTimer);
    }

    this.exitTimer = setTimeout(() => {
      this.show = false;
      this._isExiting$.next(false);
      this.exitTimer = null;
    }, 500);
  }

  public updateMessage(msg: string): void {
    this._messageRequest$.next(msg);
  }

  public updateButtonText(text: string): void {
    this._buttonText$.next(this.translateService.instant(text));
  }

  public get show(): boolean {
    return this._show$.value;
  }

  public set show(v: boolean) {
    this._show$.next(v);
    this.toggleScroll(v);
  }

  public hide(): void {
    if (this.autoHide) {
      this.show = false;
    } else {
      this._showButton$.next(true);
      this.updateMessage('!COORDINATES LOCKED!');
    }
  }

  private toggleScroll(disable: boolean): void {
    if (disable) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }
  }

  public updateImage(src: string): void {
    this._image$.next(src);
  }
}
