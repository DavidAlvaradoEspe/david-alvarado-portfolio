import { environment } from '@env/environment';

/**
 * Simple logger service that silences debug/info logs in production
 */
export class Logger {
  constructor(private readonly source?: string) {}

  debug(...args: unknown[]): void {
    if (!environment.production && console?.log) {
      const prefix = this.source ? `[${this.source}]` : '';
      console.log(prefix, ...args);
    }
  }

  info(...args: unknown[]): void {
    if (!environment.production && console?.info) {
      const prefix = this.source ? `[${this.source}]` : '';
      console.info(prefix, ...args);
    }
  }

  warn(...args: unknown[]): void {
    if (console?.warn) {
      const prefix = this.source ? `[${this.source}]` : '';
      console.warn(prefix, ...args);
    }
  }

  error(...args: unknown[]): void {
    if (console?.error) {
      const prefix = this.source ? `[${this.source}]` : '';
      console.error(prefix, ...args);
    }
  }
}
