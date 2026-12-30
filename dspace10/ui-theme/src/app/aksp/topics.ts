/**
 * The home page topics: the subjects behind each tile, in tile order. The tile names are aksp.asp.1 to aksp.asp.14 in texts.js.
 * The search box uses this list too: it shows the topic's name instead of the long query (see patch.js).
 */
export const TOPICS: string[][] = [
  ['Economic development', 'Trade', 'African Continental Free Trade Area (AfCFTA)', 'Industrialization',
    'Private sector and entrepreneurship', 'Investment', 'Employment and labour', 'Agriculture and food security',
    'Climate change', 'Environment', 'Water', 'Energy', 'Health', 'Education', 'Poverty and inequality',
    'Science, technology and innovation'],
  ['Regional integration', 'Regional economic communities', 'Pan-Africanism', 'African Union', 'Agenda 2063',
    'African Continental Free Trade Area (AfCFTA)', 'Transport', 'Migration and refugees'],
  ['Governance', 'Democracy', 'Elections', 'Constitutional law', 'Public administration', 'Corruption',
    'Human rights', 'International law', 'Courts and judiciary', 'Civil society'],
  ['Peace and security', 'Peacekeeping', 'Conflict prevention', 'Conflict resolution and mediation',
    'Post-conflict reconstruction', 'Terrorism and violent extremism', 'Organized crime', 'Maritime security',
    'Security sector reform', 'Border issues'],
  ['Culture and arts', 'Cultural heritage', 'History', 'Colonialism and liberation movements',
    'Slavery and slave trade', 'Languages', 'Literature', 'Religion'],
  ['Gender', 'Women', 'Violence against women', 'Youth', 'Children', 'Persons with disabilities',
    'Skills and vocational training', 'Social protection'],
  ['Foreign policy and international relations', 'United Nations', 'International cooperation and partnerships',
    'Development aid', 'Debt', 'African diaspora', 'Space and earth observation'],
  // More topics, after the seven aspirations
  ['Trade', 'African Continental Free Trade Area (AfCFTA)', 'Investment', 'Tourism'],
  ['Health'],
  ['Education', 'Skills and vocational training'],
  ['Agriculture and food security'],
  ['Climate change', 'Environment', 'Water'],
  ['Energy', 'Transport', 'Natural resources and mining', 'Urban development', 'Housing'],
  ['Science, technology and innovation', 'Information and communication technology', 'Artificial intelligence', 'Space and earth observation'],
];

export const TOPIC_QUERIES: string[] = TOPICS.map((subjects) => 'dc.subject:(' + subjects.map((s) => `"${s}"`).join(' OR ') + ')');

/** The text key of the topic this search belongs to, or null for any other search */
export function topicKey(query: string): string | null {
  const i = TOPIC_QUERIES.indexOf(query);
  return i < 0 ? null : `aksp.asp.${i + 1}`;
}
