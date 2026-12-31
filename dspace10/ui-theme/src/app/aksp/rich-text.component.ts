import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  computed,
  input,
} from '@angular/core';
import { RouterLink } from '@angular/router';

interface Span { text: string; bold?: boolean; route?: string; href?: string; }
interface Block { type: 'h2' | 'ul' | 'p'; lines: Span[][]; }

/** **bold** and [text](address); addresses that start with "/" are pages of this site */
const spans = (line: string): Span[] => line.split(/(\*\*.+?\*\*|\[[^\]]+\]\([^)]+\))/).filter(Boolean).map((part) => {
  const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
  if (link) { return link[2].startsWith('/') ? { text: link[1], route: link[2] } : { text: link[1], href: link[2] }; }
  return part.startsWith('**') ? { text: part.slice(2, -2), bold: true } : { text: part };
});

const blocks = (text: string): Block[] => text.split('\n\n').map((block): Block => {
  const lines = block.split('\n');
  if (block.startsWith('## ')) { return { type: 'h2', lines: [spans(block.slice(3))] }; }
  if (lines.every((l) => l.startsWith('- '))) { return { type: 'ul', lines: lines.map((l) => spans(l.slice(2))) }; }
  return { type: 'p', lines: lines.map(spans) };
});

/** Shows a text of texts-info.js: headings, paragraphs, lists, bold and links (the marks are described there). */
@Component({
  selector: 'ds-aksp-rich-text',
  template: `
    @for (b of blocks(); track $index) {
      @switch (b.type) {
        @case ('h2') { <h2>{{ b.lines[0][0].text }}</h2> }
        @case ('ul') {
          <ul>
            @for (l of b.lines; track $index) { <li><ng-container [ngTemplateOutlet]="line" [ngTemplateOutletContext]="{ $implicit: l }"></ng-container></li> }
          </ul>
        }
        @default {
          <p>@for (l of b.lines; track $index) {@if (!$first) {<br>}<ng-container [ngTemplateOutlet]="line" [ngTemplateOutletContext]="{ $implicit: l }"></ng-container>}</p>
        }
      }
    }
    <ng-template #line let-parts>@for (s of parts; track $index) {@if (s.route) {<a [routerLink]="s.route">{{ s.text }}</a>} @else if (s.href) {<a [href]="s.href">{{ s.text }}</a>} @else if (s.bold) {<strong>{{ s.text }}</strong>} @else {<ng-container>{{ s.text }}</ng-container>}}</ng-template>
  `,
  styles: [`
    :host { display: block; }
    h2 { font-size: 1.35rem; margin: 2rem 0 .75rem; } p, li { line-height: 1.65; } li { margin-bottom: .4rem; }
    ul { padding-left: 0; padding-inline-start: 1.75rem; }
    a { text-decoration: underline; text-underline-offset: 2px; }
  `],
  imports: [NgTemplateOutlet, RouterLink],
})
export class RichTextComponent {
  text = input.required<string>();
  blocks = computed(() => blocks(this.text()));
}
