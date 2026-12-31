import { isPlatformBrowser } from '@angular/common';
import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Observable, tap } from 'rxjs';

const KEY = 'aksp-human-check';

/**
 * Cloudflare asks "are you human?" for addresses with /search. A background request cannot show that question, so its answer
 * is only an error (403 with the header cf-mitigated: challenge) and the page stays empty. On a search page, load the page
 * again: then the reader sees the question. At most once a minute, so a page that stays blocked does not keep reloading.
 */
@Injectable()
export class HumanCheckInterceptor implements HttpInterceptor {
  constructor(@Inject(PLATFORM_ID) private platform: object) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    if (!isPlatformBrowser(this.platform)) { return next.handle(request); }
    return next.handle(request).pipe(tap({
      error: (e: unknown) => {
        if (!(e instanceof HttpErrorResponse) || e.status !== 403 || e.headers.get('cf-mitigated') !== 'challenge') { return; }
        if (!/\/search$/.test(location.pathname)) { return; }
        try {
          if (Date.now() - Number(sessionStorage.getItem(KEY)) < 60000) { return; }
          sessionStorage.setItem(KEY, String(Date.now()));
        } catch { return; }                                 // no storage: a reload could repeat without end
        location.reload();
      },
    }));
  }
}
