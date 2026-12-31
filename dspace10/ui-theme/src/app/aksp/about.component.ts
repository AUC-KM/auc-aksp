import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

import { RichTextComponent } from './rich-text.component';

/** Photo banner shared by the About, Contributors, FAQ and Disclaimer pages. */
@Component({
  selector: 'ds-aksp-info-head',
  template: `
    <img class="au-info-banner" src="assets/dspace/images/aksp-reader.jpg" [alt]="'aksp.banner.alt' | translate">
  `,
  styles: [`
    :host { display: block; margin-bottom: 1.75rem; }
    .au-info-banner { display: block; width: 100%; height: 190px; object-fit: cover; object-position: center 40%; border-radius: 6px; }
  `],
  imports: [TranslateModule],
})
export class InfoHeadComponent {}

const PAGE = `:host { display: block; } .container { max-width: 900px; padding-top: .5rem; padding-bottom: 2.5rem; }
  h1 { margin-bottom: 1rem; } h2 { font-size: 1.35rem; margin: 2rem 0 .75rem; } p, li { line-height: 1.65; } li { margin-bottom: .4rem; }`;

@Component({
  selector: 'ds-aksp-about',
  template: `
    <div class="container">
      <ds-aksp-info-head></ds-aksp-info-head>
      <h1>{{ 'aksp.about.title' | translate }}</h1>
      <p class="au-tagline">{{ 'aksp.about.tagline' | translate }}</p>
      <ds-aksp-rich-text [text]="'aksp.about.body' | translate"></ds-aksp-rich-text>
      <h2>{{ 'disclaimer.title' | translate }}</h2>
      <ds-aksp-rich-text [text]="'aksp.disclaimer.text' | translate"></ds-aksp-rich-text>
      <ds-aksp-rich-text [text]="'aksp.about.contact' | translate"></ds-aksp-rich-text>
    </div>
  `,
  styles: [PAGE + ' .au-tagline { font-size: 1.1rem; font-style: italic; }'],
  imports: [TranslateModule, InfoHeadComponent, RichTextComponent],
})
export class AboutComponent {}

/** Linked from the footer (Quick Links) and the FAQ; the About page shows the same text. */
@Component({
  selector: 'ds-aksp-disclaimer',
  template: `
    <div class="container">
      <ds-aksp-info-head></ds-aksp-info-head>
      <h1>{{ 'disclaimer.title' | translate }}</h1>
      <ds-aksp-rich-text [text]="'aksp.disclaimer.text' | translate"></ds-aksp-rich-text>
    </div>
  `,
  styles: [PAGE],
  imports: [TranslateModule, InfoHeadComponent, RichTextComponent],
})
export class DisclaimerComponent {}

/** Contributing institutions, grouped, each linked to its collection. */
const GROUPS: [string, [string, string][]][] = [
  ['aksp.contrib.g.au', [['AfCFTA Secretariat', '2596'], ['African Capacity Building Foundation (ACBF)', '33'], ['African Centre for the Study and Research on Terrorism (ACSRT)', '34'],
    ['African Peer Review Mechanism (APRM)', '30'], ['AUDA-NEPAD', '29'], ['AU Inter-African Bureau for Animal Resources (AU-IBAR)', '31']]],
  ['aksp.contrib.g.rec', [['Arab Maghreb Union (AMU)', '37'], ['COMESA', '38'], ['East African Community (EAC)', '39'], ['ECOWAS', '40'], ['IGAD', '41'], ['SADC', '42']]],
  ['aksp.contrib.g.research', [['African Economic Research Consortium (AERC)', '2599'], ['African Studies Centre Leiden', '52'], ['ACCORD', '50'], ['ADEA', '53'], ['ECDPM', '51'],
    ['Nordic Africa Institute (NAI)', '48'], ['South African Institute of International Affairs (SAIIA)', '49'], ['University of Cape Town', '2598'], ['University of South Africa (UNISA)', '54']]],
  ['aksp.contrib.g.fin', [['African Development Bank (AfDB)', '46'], ['World Bank', '45']]],
];

@Component({
  selector: 'ds-aksp-contributors',
  template: `
    <div class="container">
      <ds-aksp-info-head></ds-aksp-info-head>
      <h1>{{ 'contrib.title' | translate }}</h1>
      <p>{{ 'aksp.contrib.intro' | translate }}</p>
      @for (g of groups; track g[0]) {
        <h2>{{ g[0] | translate }}</h2>
        <ul class="au-contrib">
          @for (i of g[1]; track i[1]) { <li><a [routerLink]="'/handle/aksp/' + i[1]">{{ i[0] }}</a></li> }
        </ul>
      }
      <h2>{{ 'aksp.contrib.why' | translate }}</h2>
      <ul>
        @for (n of [1, 2, 3, 4]; track n) { <li>{{ 'aksp.contrib.why' + n | translate }}</li> }
      </ul>
      <h2>{{ 'aksp.contrib.join' | translate }}</h2>
      <p>{{ 'aksp.contrib.join.text' | translate }} <a href="mailto:km@africanunion.org">km&#64;africanunion.org</a></p>
    </div>
  `,
  styles: [PAGE + `
    .au-contrib { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: .6rem; }
    .au-contrib li { margin: 0; }
    .au-contrib a { display: block; height: 100%; padding: .7rem .9rem; border: 1px solid #e2ddd7; border-left: 4px solid var(--au-green); border-radius: 4px;
      color: #000; text-decoration: none; line-height: 1.35; }
    .au-contrib a:hover, .au-contrib a:focus { border-color: var(--au-gold); border-left-color: var(--au-green); background: var(--au-green-lt); }
    :host-context([dir='rtl']) .au-contrib a { border-left-width: 1px; border-right: 4px solid var(--au-green); }
  `],
  imports: [RouterLink, TranslateModule, InfoHeadComponent],
})
export class ContributorsComponent {
  groups = GROUPS;
}

/** Questions in each FAQ section, as in texts-info.js */
const FAQ = [7, 10, 9, 5, 5].map((size, i) => ({ key: `aksp.faq.s${i + 1}`, questions: Array.from({ length: size }, (_, n) => n + 1) }));

@Component({
  selector: 'ds-aksp-faq',
  template: `
    <div class="container">
      <ds-aksp-info-head></ds-aksp-info-head>
      <h1>{{ 'faq.title' | translate }}</h1>
      <p>{{ 'aksp.faq.intro' | translate }}</p>
      @for (s of sections; track s.key) {
        <h2>{{ $index + 1 }}. {{ s.key | translate }}</h2>
        @for (n of s.questions; track n) {
          <details class="au-faq">
            <summary>{{ s.key + '.q' + n | translate }}</summary>
            <ds-aksp-rich-text [text]="s.key + '.a' + n | translate"></ds-aksp-rich-text>
          </details>
        }
        @if (s.key === 'aksp.faq.s4') {
          <p class="au-faq-more"><a routerLink="/info/disclaimer">{{ 'aksp.faq.disclaimer' | translate }}</a></p>
        }
      }
      <p class="au-faq-closing">{{ 'aksp.faq.closing' | translate }}</p>
    </div>
  `,
  styles: [PAGE + `
    .au-faq { border-bottom: 1px solid #e2ddd7; padding-inline-start: 1.1rem; }
    .au-faq summary { cursor: pointer; padding: 1rem 0; font-weight: 600; font-size: 1.05rem; list-style-position: outside; }
    .au-faq summary:hover { color: var(--au-green); }
    .au-faq ds-aksp-rich-text { color: #222; }
    .au-faq-more { margin-top: 1rem; }
    .au-faq-more a { font-weight: 600; text-decoration: underline; text-underline-offset: 2px; }
    .au-faq-closing { margin-top: 2rem; font-weight: 700; }
  `],
  imports: [RouterLink, TranslateModule, InfoHeadComponent, RichTextComponent],
})
export class FaqComponent {
  sections = FAQ;
}
