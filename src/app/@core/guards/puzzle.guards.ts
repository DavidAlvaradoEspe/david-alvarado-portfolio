import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { PuzzleStore } from '../store/puzzle.store';

/**
 * Guard to prevent access to holographic-room if puzzle is not unlocked
 */
export const puzzleUnlockedGuard: CanActivateFn = () => {
  const store = inject(PuzzleStore);
  const router = inject(Router);

  return store.isUnlocked() ? true : router.createUrlTree(['/select-language']);
};

/**
 * Guard to prevent access to map-puzzle if puzzle is already unlocked
 */
export const puzzleLockedGuard: CanActivateFn = () => {
  const store = inject(PuzzleStore);
  const router = inject(Router);

  return !store.isUnlocked() ? true : router.createUrlTree(['/holographic-room']);
};
