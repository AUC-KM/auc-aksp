import {
  DecimalPipe,
  isPlatformBrowser,
} from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  Inject,
  OnInit,
  PLATFORM_ID,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

/**
 * Home page figures: records, collections, years covered (oldest record to the current year, so it moves on by itself each 1 January).
 * Live counts read from the AKSP API in the browser; each figure opens the matching list. Never read them from an address with
 * "/search": Cloudflare blocks those for background requests, and the whole strip then stays hidden.
 */
@Component({
  selector: 'ds-aksp-stats',
  template: `
    @if (ready) {
      <section class="au-stats" [attr.aria-label]="'aksp.stats.label' | translate">
        <a class="au-stat" routerLink="/browse/title">
          <strong>{{ shown.records | number }}+</strong><span>{{ 'aksp.stats.records' | translate }}</span>
        </a>
        <a class="au-stat" routerLink="/community-list">
          <strong>{{ shown.collections | number }}+</strong><span>{{ 'aksp.stats.collections' | translate }}</span>
        </a>
        <a class="au-stat" routerLink="/browse/dateissued">
          <strong>{{ first }} - {{ last }}</strong><span>{{ 'aksp.stats.years' | translate }}</span>
        </a>
      </section>
    }
  `,
  styles: [`
    :host { display: block; background: #fff; border-top: 1px solid #e2ddd7; }
    .au-stats {
      display: grid; grid-template-columns: repeat(3, 1fr);
      max-width: var(--au-width); margin: 0 auto; padding: 1.25rem 1.5rem;
    }
    .au-stat {
      display: flex; flex-direction: column; align-items: center; padding: 1.6rem .5rem;
      color: #000; text-decoration: none;
    }
    .au-stat + .au-stat { border-inline-start: 1px solid #efe8db; }
    .au-stat strong {
      font-family: inherit; font-weight: 700; font-size: 2.4rem; line-height: 1.1; letter-spacing: -.01em;
      color: var(--au-green); font-variant-numeric: tabular-nums; white-space: nowrap;
    }
    .au-stat span { margin-top: .4rem; font-size: 1rem; color: #333; }
    .au-stat:hover strong, .au-stat:focus strong { color: #000; }
    .au-stat:hover, .au-stat:focus { text-decoration: none; background: #faf6ee; }
    @media (max-width: 767px) {
      .au-stats { grid-template-columns: repeat(2, 1fr); padding: .5rem 1rem; }
      .au-stat + .au-stat:nth-child(3) { grid-column: 1 / -1; border-inline-start: 0; border-top: 1px solid #efe8db; }
      .au-stat strong { font-size: 1.8rem; }
    }
  `],
  imports: [DecimalPipe, RouterLink, TranslateModule],
})
export class StatsComponent implements OnInit {
  ready = false;
  records = 0;
  collections = 0;
  first = '';
  last = new Date().getFullYear();
  shown = { records: 0, collections: 0 };

  constructor(@Inject(PLATFORM_ID) private platformId: object, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.load();
    }
  }

  /** Count up from 0 once the strip is on screen (skipped for people who ask for reduced motion). */
  private countWhenSeen(): void {
    const target = { records: this.records, collections: this.collections };
    const el = document.querySelector('ds-aksp-stats .au-stats');
    if (!el || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.shown = target; this.cdr.markForCheck(); return;
    }
    const io = new IntersectionObserver((seen) => {
      if (!seen.some(e => e.isIntersecting)) { return; }
      io.disconnect();
      const start = performance.now(), ms = 1400;
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / ms), k = 1 - Math.pow(1 - t, 3);
        this.shown = { records: Math.round(target.records * k), collections: Math.round(target.collections * k) };
        this.cdr.markForCheck();
        if (t < 1) { requestAnimationFrame(step); }
      };
      requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
  }

  private async load(): Promise<void> {
    const api = 'server/api/';
    const get = (p: string) => fetch(api + p).then(r => r.json());
    try {
      const [items, colls, oldest] = await Promise.all([
        get('discover/browses/title/items?size=1'),
        get('core/collections?size=1'),
        get('discover/browses/dateissued/items?size=1&sort=default,ASC'),
      ]);
      this.records = items?.page?.totalElements || 0;
      this.collections = colls?.page?.totalElements || 0;
      this.first = String(oldest?._embedded?.items?.[0]?.metadata?.['dc.date.issued']?.[0]?.value || '').slice(0, 4);
      this.ready = this.records > 0 && !!this.first;
      if (this.ready) { this.cdr.markForCheck(); setTimeout(() => this.countWhenSeen()); }
    } catch {
      this.ready = false;
    }
    this.cdr.markForCheck();
  }
}
