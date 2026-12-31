import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

import { TOPIC_QUERIES } from '../../../../../app/aksp/topics';

/**
 * Topics as tiles: the seven Agenda 2063 aspirations, then seven more. Each tile searches the AKSP subjects that belong to it.
 * Prototype: once records carry their own Agenda 2063 field, the tiles should filter on that field instead.
 */
// Icon (Font Awesome, already part of DSpace) and square colour for each aspiration; white icons pass contrast on all
const ICONS: string[][] = [
  ['fa-chart-line', '#a8741a'],        // 1 prosperity: ochre
  ['fa-handshake', '#2e7d32'],         // 2 integration: green
  ['fa-scale-balanced', '#55636f'],    // 3 governance: slate
  ['fa-dove', '#1d6fa5'],              // 4 peace and security: blue
  ['fa-masks-theater', '#8e4a80'],     // 5 culture: plum
  ['fa-people-group', '#b5533c'],      // 6 people, women and youth: terracotta
  ['fa-earth-africa', '#3a3a3a'],      // 7 global partner: charcoal
  ['fa-ship', '#0f6670'],              // 8 trade and investment: teal
  ['fa-heart-pulse', '#a23b52'],       // 9 health: crimson
  ['fa-graduation-cap', '#3d5a99'],    // 10 education: indigo
  ['fa-wheat-awn', '#6b7520'],         // 11 agriculture: olive
  ['fa-leaf', '#2f6f4a'],              // 12 climate and environment: forest
  ['fa-bolt', '#8a5300'],              // 13 energy and infrastructure: amber
  ['fa-microchip', '#5b4b8a'],         // 14 science and technology: violet
];

@Component({
  selector: 'ds-aksp-themes',
  template: `
    <section class="au-themes" aria-labelledby="au-themes-head">
      <h2 id="au-themes-head">{{ 'aksp.themes.head' | translate }}</h2>
      <ul class="au-themes__row">
        @for (tile of tiles; track tile.n) {
          <li>
            <a class="au-theme" routerLink="/search" [queryParams]="{ query: tile.query }"
               [title]="('aksp.asp.' + tile.n + '.text') | translate">
              <span class="au-theme__icon" [style.background]="tile.color" aria-hidden="true">
                <i class="fas" [class]="'fas ' + tile.icon"></i>
              </span>
              <span class="au-theme__label">{{ 'aksp.asp.' + tile.n | translate }}</span>
            </a>
          </li>
        }
      </ul>
    </section>
  `,
  styles: [`
    :host { display: block; background: #fff; }
    .au-themes { max-width: var(--au-width); margin: 0 auto; padding: 2.75rem 1.5rem 3rem; text-align: center; }
    h2 { color: #222; font-size: 2rem; font-weight: 400; margin: 0 0 1.75rem; }
    .au-themes__row {
      list-style: none; margin: 0; padding: 0;
      display: grid; grid-template-columns: repeat(7, 1fr); gap: 1.25rem .75rem;
    }
    .au-theme { display: flex; flex-direction: column; align-items: center; gap: .6rem; text-decoration: none; }
    .au-theme__icon {
      display: flex; align-items: center; justify-content: center;
      width: 92px; height: 92px; color: #fff; font-size: 2.6rem;
      transition: transform .15s ease-in-out, box-shadow .15s ease-in-out;
    }
    .au-theme__label { color: var(--au-green); font-size: 1.05rem; line-height: 1.35; }
    .au-theme:hover .au-theme__icon, .au-theme:focus .au-theme__icon { transform: translateY(-3px); box-shadow: 0 6px 16px rgba(0, 0, 0, .18); }
    .au-theme:hover .au-theme__label, .au-theme:focus .au-theme__label { text-decoration: underline; }
    @media (max-width: 991px) { .au-themes__row { grid-template-columns: repeat(4, 1fr); } }
    @media (max-width: 575px) { .au-themes__row { grid-template-columns: repeat(2, 1fr); } h2 { font-size: 1.6rem; } }
    @media (prefers-reduced-motion: reduce) { .au-theme__icon { transition: none; } }
  `],
  imports: [RouterLink, TranslateModule],
})
export class ThemesComponent {
  tiles = TOPIC_QUERIES.map((query, i) => ({
    n: i + 1,
    icon: ICONS[i][0],
    color: ICONS[i][1],
    query,
  }));
}
