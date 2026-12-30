/**
 * The home page topics: the subjects behind each tile, in tile order. The tile names are aksp.asp.1 to aksp.asp.14 in texts.js.
 * Every AKSP subject is in at least one topic. The search box uses this list too: it shows the topic's name instead of the
 * long query (see patch.js).
 */
export const TOPICS: string[][] = [
  // Economic development: the economy, jobs, industry and poverty. Trade, health, education and farming have their own tiles.
  ['Economic development', 'Macroeconomics', 'Monetary policy and banking', 'Public finance', 'Taxation', 'Debt',
    'Industrialization', 'Private sector and entrepreneurship', 'Employment and labour', 'Poverty and inequality'],
  // Regional integration
  ['Regional integration', 'Regional economic communities', 'Pan-Africanism', 'African Union', 'Agenda 2063',
    'African Continental Free Trade Area (AfCFTA)', 'Transport', 'Migration and refugees', 'Institutional reform',
    'AU treaties and legal instruments', 'Pan-African Parliament (PAP)'],
  // Governance
  ['Governance', 'Democracy', 'Elections', 'Constitutional law', 'Public administration', 'Corruption',
    'Human rights', 'International law', 'Courts and judiciary', 'Civil society', 'Institutional reform',
    'Crime and crime prevention', 'International criminal justice', 'Prisons', 'Policing', 'Drugs'],
  // Peace and security
  ['Peace and security', 'Peacekeeping', 'Conflict prevention', 'Conflict resolution and mediation',
    'Post-conflict reconstruction', 'Terrorism and violent extremism', 'Organized crime', 'Maritime security',
    'Security sector reform', 'Border issues', 'Military and defence', 'Arms control and disarmament', 'Human trafficking'],
  // African culture and heritage
  ['Culture and arts', 'Cultural heritage', 'History', 'Colonialism and liberation movements',
    'Slavery and slave trade', 'Languages', 'Literature', 'Religion', 'Libraries and archives',
    'Media and communication', 'Sport'],
  // Social development
  ['Gender', 'Women', 'Violence against women', 'Youth', 'Children', 'Persons with disabilities',
    'Skills and vocational training', 'Social protection', 'Population'],
  // Global partnership
  ['Foreign policy and international relations', 'United Nations', 'International cooperation and partnerships',
    'Development aid', 'Debt', 'African diaspora', 'Space and earth observation'],
  // Trade and investment
  ['Trade', 'African Continental Free Trade Area (AfCFTA)', 'Investment', 'Tourism'],
  // Health
  ['Health', 'HIV/AIDS', 'Epidemics and public health emergencies', 'Nutrition'],
  // Education
  ['Education', 'Higher education', 'Teacher education', 'Literacy', 'Skills and vocational training'],
  // Agriculture and food security
  ['Agriculture and food security', 'Land and rural development', 'Livestock and animal health',
    'Fisheries and blue economy', 'Forestry', 'Nutrition'],
  // Climate and environment
  ['Climate change', 'Environment', 'Water', 'Biodiversity and conservation', 'Forestry', 'Disaster risk management'],
  // Energy and infrastructure
  ['Energy', 'Transport', 'Natural resources and mining', 'Urban development', 'Housing'],
  // Science and technology
  ['Science, technology and innovation', 'Information and communication technology', 'Artificial intelligence',
    'Cybersecurity', 'Statistics and data', 'Space and earth observation'],
];

/** Whole subject names only: "Trade" does not find "Slavery and slave trade" */
export const TOPIC_QUERIES: string[] = TOPICS.map((subjects) => 'subject_keyword:(' + subjects.map((s) => `"${s}"`).join(' OR ') + ')');

/** The text key of the topic this search belongs to, or null for any other search */
export function topicKey(query: string): string | null {
  const i = TOPIC_QUERIES.indexOf(query);
  return i < 0 ? null : `aksp.asp.${i + 1}`;
}
