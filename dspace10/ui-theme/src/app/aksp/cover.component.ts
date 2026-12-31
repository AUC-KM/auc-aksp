import {
  Component,
  computed,
  input,
} from '@angular/core';
import { DSpaceObject } from '@dspace/core/shared/dspace-object.model';
import { TranslateModule } from '@ngx-translate/core';

// Sources whose short name says little to readers
const NAMES: Record<string, string> = {
  NAI: 'Nordic Africa Institute',
  PAPS: 'AU Peace and Security',
  'AU Basic Documents': 'African Union',
};

/**
 * A plain cover for a record without a picture: source, title and year. A real cover, once added, is shown instead.
 * All sizes follow the width of the card (cqw), so it works in result lists and on the record page.
 */
@Component({
  selector: 'ds-aksp-cover',
  template: `
    <div class="card" [class]="'card ' + size()" role="img" [attr.aria-label]="title()">
      <div class="source"><span>{{ source() }}</span></div>
      <div class="title" dir="auto">{{ title() }}</div>
      <div class="year">{{ year() }}</div>
      <div class="foot">{{ 'aksp.footer.platform' | translate }}</div>
    </div>
  `,
  styles: [`
    :host { display: block; container-type: inline-size; }
    .card {
      display: flex; flex-direction: column; aspect-ratio: 300 / 424; overflow: hidden;
      background: #fff; border: 1px solid #d9cfba; color: #000; text-align: start; line-height: 1.25;
    }
    .source { background: #c9c09b; border-bottom: 2cqw solid #7a5a1e; padding: 6cqw 7cqw; font-size: 5.7cqw; font-weight: 700; line-height: 1.15; }
    .title {
      margin: 7cqw 7cqw 0; font-size: 6.6cqw; font-weight: 700; overflow: hidden; overflow-wrap: break-word;
      display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 9;
    }
    .short .title { font-size: 8cqw; }
    .long .title { font-size: 5.4cqw; -webkit-line-clamp: 11; }
    .year { margin: auto 7cqw 5cqw; color: #4a3612; font-size: 5.4cqw; }
    .year::before { content: ''; display: block; width: 17cqw; height: 1cqw; margin-bottom: 3cqw; background: #c0a265; }
    .foot { background: #f4f4f2; color: #4a3612; padding: 3cqw 7cqw; font-size: 3.7cqw; }
    @container (max-width: 130px) {   /* result lists: fewer, larger words */
      .source { font-size: 10cqw; padding: 5cqw 6cqw; line-height: 1.1; }
      .title, .short .title, .long .title { margin: 6cqw 6cqw 0; font-size: 10cqw; line-height: 1.2; -webkit-line-clamp: 5; }
      .year { margin: auto 6cqw 5cqw; font-size: 10cqw; }
      .foot { display: none; }
    }
  `],
  imports: [TranslateModule],
})
export class CoverComponent {
  item = input.required<DSpaceObject>();

  title = computed(() => this.item().firstMetadataValue('dc.title') || '');
  year = computed(() => (this.item().firstMetadataValue('dc.date.issued') || '').slice(0, 4));
  source = computed(() => {
    const name = this.item().firstMetadataValue('aksp.source.name') || '';
    return NAMES[name] || name;
  });
  size = computed(() => this.title().length < 45 ? 'short' : this.title().length > 120 ? 'long' : '');
}
