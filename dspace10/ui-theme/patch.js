// Small changes to DSpace's own files. Stops the build if DSpace changed and a line is no longer found.
const fs = require('fs');
const edit = (f, pairs) => {
  let t = fs.readFileSync(f, 'utf8');
  for (const [a, b] of pairs) {
    if (!t.includes(a)) throw new Error(`${f}: not found: ${a}`);
    t = t.replace(a, () => b);
  }
  fs.writeFileSync(f, t);
};
edit('src/app/app.menus.ts', [
  ["import { buildMenuStructure }", "import { AboutMenuProvider, ContributorsMenuProvider, FaqMenuProvider, HomeMenuProvider } from './aksp/links.menu';\nimport { buildMenuStructure }"],
  ['[MenuID.PUBLIC]: [\n    CommunityListMenuProvider,\n    BrowseMenuProvider,\n    StatisticsMenuProvider,',
    '[MenuID.PUBLIC]: [\n    HomeMenuProvider,\n    CommunityListMenuProvider,\n    BrowseMenuProvider,\n    AboutMenuProvider,\n    ContributorsMenuProvider,\n    FaqMenuProvider,'],
  // No Statistics page on AKSP
  ["import { StatisticsMenuProvider } from './shared/menu/providers/statistics.menu';\n", ''],
]);
edit('src/app/app-routes.ts', [
  [`        path: 'statistics',
        loadChildren: () => import('./statistics-page/statistics-page-routes')
          .then((m) => m.ROUTES),
        canActivate: [endUserAgreementCurrentUserGuard],`,
  `        path: 'statistics',
        redirectTo: '/home',
        pathMatch: 'prefix',`],
]);
// Alphabetical browse (member state, author, title, type): an A to Z bar above the "first few letters" box
edit('src/app/shared/starts-with/text/starts-with-text.component.html', [
  ['<form class="w-100" [formGroup]="formData" (ngSubmit)="submitForm(formData.value)">',
    `<nav class="aksp-az" [attr.aria-label]="'aksp.az.label' | translate">
  <button type="button" class="aksp-az__all" [class.active]="!getStartsWith()" [attr.aria-pressed]="!getStartsWith()"
          (click)="startsWith = '-1'; setStartsWithParam()">{{ 'aksp.az.all' | translate }}</button>
  @for (l of letters; track l) {
    <button type="button" [class.active]="getStartsWith().toUpperCase() === l" [attr.aria-pressed]="getStartsWith().toUpperCase() === l"
            (click)="startsWith = l; setStartsWithParam()">{{ l }}</button>
  }
  <button type="button" [class.active]="getStartsWith() === '0'" [attr.aria-pressed]="getStartsWith() === '0'"
          (click)="startsWith = '0'; setStartsWithParam()">0-9</button>
</nav>
<form class="w-100" [formGroup]="formData" (ngSubmit)="submitForm(formData.value)">`],
]);
edit('src/app/shared/starts-with/text/starts-with-text.component.ts', [
  ['export class StartsWithTextComponent extends StartsWithAbstractComponent {',
    "export class StartsWithTextComponent extends StartsWithAbstractComponent {\n\n  letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');"],
]);
edit('src/app/info/info-routes.ts', [
  ["import { AccessibilitySettingsComponent }", "import { AboutComponent, ContributorsComponent, DisclaimerComponent, FaqComponent } from '../aksp/about.component';\nimport { SubjectsComponent } from '../aksp/subjects.component';\nimport { AccessibilitySettingsComponent }"],
  ['export const ROUTES: Routes = [', `export const ROUTES: Routes = [
  {
    path: 'about',
    component: AboutComponent,
    resolve: { breadcrumb: i18nBreadcrumbResolver },
    data: { title: 'info.about.title', breadcrumbKey: 'info.about' },
  },
  {
    path: 'contributors',
    component: ContributorsComponent,
    resolve: { breadcrumb: i18nBreadcrumbResolver },
    data: { title: 'contrib.title', breadcrumbKey: 'contrib' },
  },
  {
    path: 'faq',
    component: FaqComponent,
    resolve: { breadcrumb: i18nBreadcrumbResolver },
    data: { title: 'faq.title', breadcrumbKey: 'faq' },
  },
  {
    path: 'disclaimer',
    component: DisclaimerComponent,
    resolve: { breadcrumb: i18nBreadcrumbResolver },
    data: { title: 'disclaimer.title', breadcrumbKey: 'disclaimer' },
  },
  {
    path: 'subjects',
    component: SubjectsComponent,
    resolve: { breadcrumb: i18nBreadcrumbResolver },
    data: { title: 'aksp.subjects.title', breadcrumbKey: 'aksp.subjects' },
  },`],
]);
// Record page: records linked from partners show where the document is (source page, PDF, other languages)
edit('src/app/item-page/simple/item-types/untyped-item/untyped-item.component.html', [
  [`    <ds-item-page-uri-field [item]="object"
      [fields]="['dc.identifier.uri']"`,
  `    <ds-item-page-uri-field [item]="object" [fields]="['dc.source.uri']" [label]="'aksp.item.source'"></ds-item-page-uri-field>
    <ds-item-page-uri-field [item]="object" [fields]="['dc.relation.uri']" [label]="'aksp.item.fulltext'"></ds-item-page-uri-field>
    <ds-item-page-uri-field [item]="object" [fields]="['dc.relation.hasversion']" [label]="'aksp.item.versions'"></ds-item-page-uri-field>
    <ds-item-page-uri-field [item]="object"
      [fields]="['dc.identifier.uri']"`],
]);
// No cover: records show a plain card with their source, title and year (src/app/aksp/cover.component.ts)
edit('src/app/thumbnail/thumbnail.component.ts', [
  ["import { ThemedLoadingComponent }", "import { DSpaceObject } from '@dspace/core/shared/dspace-object.model';\n\nimport { CoverComponent } from '../aksp/cover.component';\nimport { ThemedLoadingComponent }"],
  ['  imports: [\n    SafeUrlPipe,', '  imports: [\n    CoverComponent,\n    SafeUrlPipe,'],
  ['  @Input() defaultImage? = null;', '  @Input() defaultImage? = null;\n\n  /** The record, for its plain cover when it has no thumbnail */\n  @Input() akspItem?: DSpaceObject;'],
]);
edit('src/themes/custom/app/thumbnail/thumbnail.component.ts', [   // DSpace's sample theme uses the same template
  ['import { SafeUrlPipe }', "import { CoverComponent } from '../../../../app/aksp/cover.component';\nimport { SafeUrlPipe }"],
  ['  imports: [', '  imports: [\n    CoverComponent,'],
]);
edit('src/app/thumbnail/themed-thumbnail.component.ts', [
  ["import { ThemedComponent }", "import { DSpaceObject } from '@dspace/core/shared/dspace-object.model';\n\nimport { ThemedComponent }"],
  ['  @Input() alt?: string;', '  @Input() akspItem?: DSpaceObject;\n\n  @Input() alt?: string;'],
  ["    'defaultImage',", "    'defaultImage',\n    'akspItem',"],
]);
edit('src/app/thumbnail/thumbnail.component.html', [
  ['  @if (src() === null && isLoading() === false) {', '  @if (src() === null && isLoading() === false && akspItem) {\n    <ds-aksp-cover [item]="akspItem"></ds-aksp-cover>\n  }\n  @if (src() === null && isLoading() === false && !akspItem) {'],
]);
for (const [f, v, n] of [
  ['src/app/shared/object-list/search-result-list-element/item-search-result/item-types/item/item-search-result-list-element.component.html', 'dso', 2],
  ['src/app/shared/object-grid/search-result-grid-element/item-search-result/item/item-search-result-grid-element.component.html', 'dso', 2],
  ['src/app/item-page/simple/item-types/untyped-item/untyped-item.component.html', 'object', 1],
]) {
  const a = `<ds-thumbnail [thumbnail]="${v}?.thumbnail | async"`;
  const t = fs.readFileSync(f, 'utf8');
  if (t.split(a).length !== n + 1) throw new Error(`${f}: expected ${n} of: ${a}`);
  fs.writeFileSync(f, t.split(a).join(`<ds-thumbnail [akspItem]="${v}" [thumbnail]="${v}?.thumbnail | async"`));
}
// Language switch: show the current language by name, not only a globe, so readers find it
edit('src/app/shared/lang-switch/lang-switch.component.html', [
  ['<i class="fas fa-globe-asia fa-lg fa-fw"></i>',
    '<i class="fas fa-language fa-fw" aria-hidden="true"></i><span class="aksp-lang-name">{{ currentLangLabel() }}</span>'],
]);
// Partner tiles and other /handle/ links: open the page inside the site. DSpace reloads the whole site for them.
// A handle address opened from outside (first page of a visit) still gets DSpace's own redirect from the server.
edit('src/app/core/data/dso-redirect.service.ts', [
  ['  findByIdAndIDType(id: string, identifierType = IdentifierType.UUID): Observable<RemoteData<DSpaceObject>> {',
    '  findByIdAndIDType(id: string, identifierType = IdentifierType.UUID, redirect = true): Observable<RemoteData<DSpaceObject>> {'],
  ['        if (response.hasSucceeded) {', '        if (redirect && response.hasSucceeded) {'],
]);
edit('src/app/lookup-by-id/lookup-guard.ts', [
  ["import { inject } from '@angular/core';", "import { isPlatformBrowser } from '@angular/common';\nimport {\n  inject,\n  PLATFORM_ID,\n} from '@angular/core';"],
  ['  CanActivateFn,\n', '  CanActivateFn,\n  Router,\n'],
  ['  RouterStateSnapshot,\n}', '  RouterStateSnapshot,\n  UrlTree,\n}'],
  ["import { DSpaceObject }", "import { getDSORoute } from '@dspace/core/router/utils/dso-route.utils';\nimport { DSpaceObject }"],
  ['  dsoService: DsoRedirectService = inject(DsoRedirectService),\n): Observable<boolean> => {',
    '  dsoService: DsoRedirectService = inject(DsoRedirectService),\n  router: Router = inject(Router),\n  inBrowser: boolean = isPlatformBrowser(inject(PLATFORM_ID)),\n): Observable<boolean | UrlTree> => {'],
  ['  return dsoService.findByIdAndIDType(params.id, params.type).pipe(\n    map((response: RemoteData<DSpaceObject>) => response.hasFailed),',
    `  return dsoService.findByIdAndIDType(params.id, params.type, !inBrowser).pipe(
    map((response: RemoteData<DSpaceObject>) => {
      const page = inBrowser && response.hasSucceeded && response.payload?.uuid ? getDSORoute(response.payload) : null;
      return page ? router.parseUrl(page) : response.hasFailed;
    }),`],
]);
// Back button: from a collection or community, one step back leaves it. DSpace adds the page twice, so the first Back does nothing.
edit('src/app/shared/comcol/comcol-page-browse-by/comcol-page-browse-by.component.ts', [
  ['            this.currentOption$.next(option[0]);\n            void this.router.navigate([option.routerLink], { queryParams: option.params });',
    '            this.currentOption$.next(option[0]);\n            void this.router.navigate([option.routerLink], { queryParams: option.params, replaceUrl: true });'],
]);
// One missed answer from the data service showed the "500 Service unavailable" page at once. In the browser, ask again first (after 1 and 2 seconds).
edit('src/app/core/server-check/server-check.guard.ts', [
  ["import { inject } from '@angular/core';", "import { isPlatformBrowser } from '@angular/common';\nimport {\n  inject,\n  PLATFORM_ID,\n} from '@angular/core';"],
  ["import { Observable } from 'rxjs';\nimport {\n  map,\n", "import {\n  Observable,\n  of,\n  timer,\n} from 'rxjs';\nimport {\n  map,\n  switchMap,\n"],
  ['  router: Router = inject(Router),\n): Observable<boolean | UrlTree> => {\n  return rootDataService.checkServerAvailability().pipe(\n    take(1),',
    `  router: Router = inject(Router),
  inBrowser: boolean = isPlatformBrowser(inject(PLATFORM_ID)),
): Observable<boolean | UrlTree> => {
  const check = (waits: number[]): Observable<boolean> => rootDataService.checkServerAvailability().pipe(
    take(1),
    switchMap((isAvailable: boolean) => {
      if (isAvailable || waits.length === 0) {
        return of(isAvailable);
      }
      rootDataService.invalidateRootCache();
      return timer(waits[0]).pipe(switchMap(() => check(waits.slice(1))));
    }),
  );
  return check(inBrowser ? [1000, 2000] : []).pipe(`],
]);
// Browse pages opened directly: wait for the texts, or the browser tab says "Browsing by browse.metadata.country"
edit('src/app/browse-by/browse-by-guard.ts', [
  ["import {\n  Observable,\n  of,\n} from 'rxjs';", "import {\n  forkJoin,\n  Observable,\n  of,\n} from 'rxjs';"],
  ["  map,\n  switchMap,\n}", "  map,\n  switchMap,\n  take,\n}"],
  ['  const metadataTranslated = translate.instant(`browse.metadata.${id}`);\n  return browseDefinition$.pipe(\n    switchMap((browseDefinition: BrowseDefinition | undefined) => {',
    '  return forkJoin([browseDefinition$, translate.get(`browse.metadata.${id}`).pipe(take(1))]).pipe(\n    switchMap(([browseDefinition, metadataTranslated]: [BrowseDefinition | undefined, string]) => {'],
  // "By Subject" opens the subject guide (themes that open to their subjects) instead of one long flat list. One subject's own list opens as usual.
  ['  RouterStateSnapshot,\n}', '  RouterStateSnapshot,\n  UrlTree,\n}'],
  ['): Observable<boolean> => {', '): Observable<boolean | UrlTree> => {'],
  ['  const value = route.queryParams.value;\n', "  const value = route.queryParams.value;\n  if (id === 'subject' && !scope && !value) {\n    return of(router.parseUrl('/info/subjects'));\n  }\n"],
]);
// One subject's list: its name in the reader's language
edit('src/app/browse-by/browse-by-metadata/browse-by-metadata.component.html', [
  ["value: (value)? '&quot;' + value + '&quot;': ''", "value: (value)? '&quot;' + (browseId === 'subject' ? (('aksp.subject.' + value) | translate: {default: value}) : value) + '&quot;': ''"],
]);
// By issue date: newest first
edit('src/app/browse-by/browse-by-date/browse-by-date.component.ts', [
  ['      this.browseService.getConfiguredSortDirection(this.browseId, SortDirection.ASC).pipe(', '      of(SortDirection.DESC).pipe('],
]);
// Collections list: read all communities and keep the top ones. DSpace asks for them at an address with "/search", which Cloudflare blocks.
edit('src/app/community-list-page/community-list-service.ts', [
  ['    return this.communityDataService.findTop({\n      currentPage: options.currentPage,\n      elementsPerPage: this.pageSize,',
    '    return this.communityDataService.findAll({\n      currentPage: options.currentPage,\n      elementsPerPage: 100,'],
  ["    },\n    followLink('subcommunities', { findListOptions: this.configOnePage }),\n    followLink('collections', { findListOptions: this.configOnePage }))\n      .pipe(\n        getFirstSucceededRemoteData(),\n        map((results) => results.payload),",
    `    }, true, true,
    followLink('parentCommunity'),
    followLink('subcommunities', { findListOptions: this.configOnePage }),
    followLink('collections', { findListOptions: this.configOnePage }))
      .pipe(
        getFirstSucceededRemoteData(),
        switchMap((results) => observableCombineLatest(results.payload.page.map((c: Community) => c.parentCommunity.pipe(
          getFirstCompletedRemoteData(),
          map((parent) => hasValue(parent.payload) ? null : c),
        ))).pipe(
          map((tops) => buildPaginatedList(results.payload.pageInfo, tops.filter((c) => hasValue(c)))),
        )),`],
]);
// Search pages: when Cloudflare asks "are you human?" for a background request, reload the page so the reader sees the question and can answer it
edit('src/app/app.config.ts', [
  ["import { AuthInterceptor }", "import { HumanCheckInterceptor } from './aksp/human-check.interceptor';\nimport { AuthInterceptor }"],
  ['    {\n      provide: HashedFileMapping,', '    {\n      provide: HTTP_INTERCEPTORS,\n      useClass: HumanCheckInterceptor,\n      multi: true,\n    },\n    {\n      provide: HashedFileMapping,'],
]);
// Search, browse and collection lists are made in the browser. Until they are ready: "AKSP" in the tab and a moving circle, not a white page.
edit('src/index.html', [
  ['<title>DSpace</title>', '<title>AKSP</title>'],
  ['<ds-app></ds-app>', `<ds-app>
    <style>@keyframes aksp-turn { to { transform: rotate(360deg) } }</style>
    <div role="status" aria-label="Loading" style="width:48px;height:48px;margin:40vh auto 0;border:5px solid #e2ddd7;border-top-color:#c0a262;border-radius:50%;animation:aksp-turn 1s linear infinite"></div>
  </ds-app>`],
]);
// Ready-made pages (config.yml, cache): one copy per language. DSpace keeps one per address, so a French reader could get the English page.
edit('server.ts', [
  ['  return req.url;\n', `  const lang = req.cookies?.dsLanguage;
  const known = environment.languages.some((l) => l.active && l.code === lang);
  return req.url + '\\n' + (known ? lang : environment.fallbackLanguage);
`],
]);
// First visit: English, whatever the browser's language. A language the reader picks is kept in a cookie, as before.
edit('src/app/core/locale/locale.service.ts', [
  [`      // Attempt to get the browser language from the user
      return this.getLanguageCodeList()
        .pipe(
          map(browserLangs => {
            return browserLangs
              .map(browserLang => browserLang.split(';')[0])
              .find(browserLang =>
                this.translate.getLangs().some(userLang => userLang.toLowerCase() === browserLang.toLowerCase()),
              ) || this.appConfig.fallbackLanguage;
          }),
        );`,
  '      return of(this.appConfig.fallbackLanguage);'],
]);
// Arabic reads right to left: DSpace sets the page language but not its direction
{
  const f = 'src/app/core/locale/locale.service.ts';
  const a = 'this.document.documentElement.lang = lang;';
  const t = fs.readFileSync(f, 'utf8');
  if (t.split(a).length !== 3) throw new Error(`${f}: expected 2 of: ${a}`);
  fs.writeFileSync(f, t.split(a).join(`${a}\n      this.document.documentElement.dir = lang.startsWith('ar') ? 'rtl' : 'ltr';`));
}
// Record page: subjects show in the reader's language (the record stores the English name; see texts-subjects.js) and open the subject's list
edit('src/app/item-page/field-components/metadata-values/metadata-values.component.html', [
  ['[routerLink]="[\'/search\']"\n     [queryParams]="getSearchQueryParams(value)">\n    {{ value }}', '[routerLink]="[\'/browse\', searchFilter]"\n     [queryParams]="{ value: value }">\n    {{ (\'aksp.subject.\' + value) | translate: {default: value} }}'],
]);
// Search box: after a topic tile, show the topic's name, not the long query behind it. Unchanged, it searches the same topic again.
edit('src/app/shared/search-form/search-form.component.html', [
  ['[(ngModel)]="query"', '[ngModel]="topicKey(query) ? (topicKey(query) | translate) : query"'],
]);
edit('src/app/shared/search-form/search-form.component.ts', [
  ["import { TranslateModule } from '@ngx-translate/core';", "import { TranslateModule, TranslateService } from '@ngx-translate/core';\n\nimport { topicKey } from '../../aksp/topics';"],
  ['  EventEmitter,\n', '  EventEmitter,\n  inject,\n'],
  ['  @Input() query: string;', '  @Input() query: string;\n\n  protected topicKey = topicKey;\n  protected topicTranslate = inject(TranslateService);'],
  ['  onSubmit(data: any) {', `  onSubmit(data: any) {
    const topic = topicKey(this.query);
    if (topic && data.query === this.topicTranslate.instant(topic)) {
      data = Object.assign({}, data, { query: this.query });
    }`],
]);

// Texts: AKSP's own words in each language offered (see texts.js and config.yml)
const languages = require('./texts.js');
const dspaceGaps = require('./texts-dspace.js'); // DSpace's own texts it left in English
const pages = require('./texts-pages.js');    // Contributors page, menu and subject guide
const info = require('./texts-info.js');      // About, FAQ and Disclaimer pages
const subjects = require('./texts-subjects.js'); // subject names in each language
const files = { en: 'en', fr: 'fr', pt: 'pt-PT', es: 'es', ar: 'ar' };
for (const [lang, ours] of Object.entries(languages)) {
  const texts = { ...(dspaceGaps[lang] || {}), ...ours, ...(pages[lang] || {}), ...(info[lang] || {}), ...(subjects[lang] || {}) };
  const f = `src/assets/i18n/${files[lang]}.json5`;
  let t = fs.readFileSync(f, 'utf8');
  for (const [k, v] of Object.entries(texts)) {
    const line = new RegExp(`^  "${k.replace(/\./g, '\.')}": .*$`, 'm');
    const now = `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`;
    t = line.test(t) ? t.replace(line, now) : t.replace('{', `{\n${now}`);
  }
  // "DSpace" in the texts visitors and staff see
  t = t.replace(/^(  "(?:login|mydspace|nav|info\.feedback|register-page|error-page)[^"]*": )(".*")/gm,
    (m, k, v) => k + v.replace(/MyDSpace/g, 'My AKSP').replace(/DSpace/g, 'AKSP'));
  fs.writeFileSync(f, t);
}
// robots.txt: keep AI training crawlers out (K-Hub63 meeting, 3 July 2026: AI bots restricted even on public content).
// Search engines (Google, Bing) and OAI-PMH harvesting are not affected.
fs.appendFileSync('src/robots.txt.ejs', `
##########################
# AI training crawlers: not allowed
##########################
${['GPTBot', 'ChatGPT-User', 'OAI-SearchBot', 'ClaudeBot', 'anthropic-ai', 'CCBot', 'Google-Extended',
  'Applebot-Extended', 'Bytespider', 'PerplexityBot', 'Meta-ExternalAgent', 'Amazonbot', 'cohere-ai', 'Diffbot']
  .map((bot) => `User-agent: ${bot}\nDisallow: /\n`).join('\n')}`);
