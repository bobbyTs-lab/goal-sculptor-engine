import type { MethodForm } from './types';

/**
 * Stage V: method design. Pick sources and methods within a budget, say what
 * each can show and what limits it, then justify the design. The questions
 * and their evidence base come from verified v3 content (c9-exchange,
 * d11-seminar, d7-seminar).
 */

const v3 = 'v3-content' as const;

export const LIMIT_TAGS: { id: import('./types').LimitTag; label: string }[] = [
  { id: 'outsider', label: 'Made by rulers or outsiders whose purposes shape it' },
  { id: 'survival', label: 'What survives is not a fair sample' },
  { id: 'proxy', label: 'A proxy: measures something related, not the thing itself' },
  { id: 'baseline', label: 'Depends on an assumed baseline or model' },
  { id: 'resolution', label: 'Dates or places too coarse for the question' },
  { id: 'late', label: 'Recorded long after the events' },
  { id: 'access', label: 'Access restricted or politically controlled' },
  { id: 'sample', label: 'Small or unrepresentative sample' },
];

export const METHOD: MethodForm[] = [
  {
    stage: 'method',
    id: 'meth-americas',
    theme: 'conquest',
    question: 'How many people lived in the Americas in 1492, and how fast did their numbers fall?',
    context: 'Estimates for 1492 range from about 8 million to over 100 million; many scholars now favour roughly 50–60 million, with losses of around 90 per cent by 1600. Disease, conquest, enslavement and displacement all played a part.',
    needs: [
      { id: 'n1', text: 'A baseline for 1492' },
      { id: 'n2', text: 'The pace and timing of decline' },
      { id: 'n3', text: 'An independent check that does not rely on writing' },
      { id: 'n4', text: 'Indigenous experience, not only colonial counts' },
    ],
    budget: 6,
    tools: [
      { id: 'tribute', label: 'Spanish tribute and census records', detail: 'Counts of tributaries made by colonial officials after the conquest.', cost: 2, kind: 'number', serves: ['n2', 'n1'], limits: ['outsider', 'baseline'] },
      { id: 'chronicles', label: 'Conquerors\' and missionaries\' chronicles', detail: 'Narratives of conquest and conversion, with impressions of numbers.', cost: 1, kind: 'text', serves: ['n2'], limits: ['outsider', 'late'] },
      { id: 'settlement', label: 'Settlement archaeology and lidar survey', detail: 'Counting and dating house sites, fields and earthworks across a region.', cost: 3, kind: 'material', serves: ['n1', 'n3'], limits: ['proxy', 'sample', 'resolution'] },
      { id: 'charcoal', label: 'Lake-sediment charcoal and pollen cores', detail: 'Burning and forest regrowth around lakes, layer by layer.', cost: 2, kind: 'material', serves: ['n3', 'n2'], limits: ['proxy', 'resolution'] },
      { id: 'adna', label: 'Ancient DNA from burials', detail: 'Genomes from people buried before and after contact.', cost: 3, kind: 'material', serves: ['n3'], limits: ['sample', 'proxy'] },
      { id: 'annals', label: 'Indigenous annals and pictorial histories', detail: 'Nahuatl-language annals and painted histories, many written down after the conquest.', cost: 2, kind: 'testimony', serves: ['n4', 'n2'], limits: ['late', 'survival'] },
      { id: 'modern', label: 'Present-day census of Indigenous peoples', detail: 'Modern national census figures.', cost: 1, kind: 'number', serves: [], limits: ['resolution'], distractor: true },
      { id: 'columbus', label: 'Columbus\'s letters on first contact', detail: 'One voyager\'s impressions of a few Caribbean islands in 1492–93.', cost: 1, kind: 'text', serves: [], limits: ['outsider', 'sample'], distractor: true },
    ],
    written: {
      id: 'meth-americas-w',
      prompt: 'Explain how your sources check one another, and what your design still cannot show.',
      minWords: 40,
      maxWords: 160,
      criteria: ['design', 'limits'],
      anchors: [
        { id: 'tribute', terms: ['tribute', 'census', 'colonial records', 'tributar', 'counts'] },
        { id: 'chronicle', terms: ['chronicle', 'missionar', 'conqueror', 'narrative'] },
        { id: 'archaeology', terms: ['archaeolog', 'lidar', 'settlement', 'house', 'earthwork', 'field'] },
        { id: 'cores', terms: ['charcoal', 'pollen', 'sediment', 'core', 'forest', 'regrowth', 'burning'] },
        { id: 'dna', terms: ['dna', 'genom', 'genetic'] },
        { id: 'annals', terms: ['annals', 'nahuatl', 'indigenous', 'pictorial', 'painted'] },
        { id: 'baseline', terms: ['baseline', 'back-project', 'project back', 'model', 'assum', 'death rate', 'estimate'] },
        { id: 'scale', terms: ['1492', '1600', '90 per cent', 'million', 'continent', 'region'] },
      ],
      minAnchors: 3,
      misconceptions: [
        { id: 'exact', pattern: '\\b(we|historians|this design|it)\\b[^.]{0,20}\\b(can )?(know|establish|determine|fix)\\b[^.]{0,10}\\b(exactly|precisely|for certain)\\b', unless: '\\b(not|never|cannot|can\'t)\\b', note: 'Promises an exact total; no design can deliver one.' },
        { id: 'single-cause', pattern: '\\b(disease|epidemics?|war|warfare|violence|conquest)\\b[^.]{0,10}\\balone\\b[^.]{0,20}\\b(killed|explains|caused)', note: 'Treats one cause as the whole story; disease, conquest, enslavement and displacement acted together.' },
        { id: 'modern-census', pattern: '\\b(modern|present-day|today\'s)\\b[^.]{0,20}\\bcensus\\b[^.]{0,40}\\b(shows?|measures?|tells us|gives)\\b[^.]{0,30}\\b1492\\b', note: 'Uses a modern census to measure 1492.' },
      ],
      scholars: ['Crosby', 'Koch', 'Reséndez', 'Resendez', 'Townsend', 'Denevan', 'Cook', 'Borah'],
      models: [
        'I would pair Spanish tribute and census records with lake-sediment charcoal and pollen. The records give numbers for the decline after contact, but they are colonial counts made for taxation, and projecting them back to 1492 depends on assumed death rates. Charcoal and pollen are an independent, unwritten check: falling burning and regrowing forest should track depopulation, though only as a proxy, region by region and with coarse dating. Where the two agree, confidence rises. Neither gives Indigenous experience, so I would add Nahuatl annals; and none of it can fix a single continental total.',
      ],
    },
    claims: [
      { text: 'Estimates for 1492 from about 8 million to over 100 million; many favour 50–60 million and losses of around 90 per cent by 1600.', status: 'disputed', basis: v3, sources: [{ author: 'Alfred W. Crosby', work: 'The Columbian Exchange: Biological and Cultural Consequences of 1492', year: 1972 }] },
      { text: 'Forest regrowth on abandoned fields and the carbon dioxide dip around 1610 (debated).', status: 'disputed', basis: 'scite', sources: [{ author: 'Alexander Koch, Chris Brierley, Mark Maslin et al.', work: '"Earth system impacts of the European arrival and Great Dying in the Americas after 1492", Quaternary Science Reviews', year: 2019 }] },
      { text: 'Nahuatl-language annals as sources for Mexica history.', status: 'consensus', basis: v3, sources: [{ author: 'Camilla Townsend', work: 'Fifth Sun: A New History of the Aztecs', year: 2019 }] },
    ],
  },
  {
    stage: 'method',
    id: 'meth-famine',
    theme: 'famine',
    question: 'How many people died in China\'s Great Leap famine of 1958–61, and where, and why?',
    context: 'No reliable count was published at the time. Estimates run from under 20 million to 45 million or more. Every total is an estimate of deaths that would not otherwise have happened. Treat the dead as people, and the numbers with care.',
    needs: [
      { id: 'n1', text: 'A national estimate of excess deaths' },
      { id: 'n2', text: 'Where deaths concentrated, and why there' },
      { id: 'n3', text: 'What leaders knew and decided' },
      { id: 'n4', text: 'Survivors\' experience' },
    ],
    budget: 6,
    tools: [
      { id: 'census', label: 'The 1964 and 1982 censuses and registration data', detail: 'Population counts used to reconstruct births and deaths.', cost: 2, kind: 'number', serves: ['n1'], limits: ['baseline'] },
      { id: 'archives', label: 'Provincial and county Party archives', detail: 'Internal reports, investigations and orders.', cost: 3, kind: 'text', serves: ['n2', 'n3'], limits: ['access', 'outsider'] },
      { id: 'county', label: 'County-level death and weather data', detail: 'As in Bramall\'s study of Sichuan\'s counties.', cost: 2, kind: 'number', serves: ['n2'], limits: ['sample', 'baseline'] },
      { id: 'oral', label: 'Oral testimony of survivors and their families', detail: 'Interviews recorded decades later.', cost: 2, kind: 'testimony', serves: ['n4', 'n2'], limits: ['late', 'sample'] },
      { id: 'procurement', label: 'Records of grain procurement and exports', detail: 'What the state took from the countryside, and what it sold abroad.', cost: 2, kind: 'number', serves: ['n3'], limits: ['access', 'outsider'] },
      { id: 'weather', label: 'Meteorological records', detail: 'Rainfall and temperature for the famine years.', cost: 1, kind: 'number', serves: ['n2'], limits: ['proxy'] },
      { id: 'harvests', label: 'Harvest figures reported by officials at the time', detail: 'The numbers sent up the chain in 1958–60.', cost: 1, kind: 'number', serves: [], limits: ['outsider'], distractor: true },
      { id: 'official', label: 'Official histories published in China', detail: 'Later Party accounts of the period.', cost: 1, kind: 'text', serves: [], limits: ['access', 'outsider'], distractor: true },
    ],
    written: {
      id: 'meth-famine-w',
      prompt: 'Explain how your sources check one another, and what your design still cannot show.',
      minWords: 40,
      maxWords: 160,
      criteria: ['design', 'limits'],
      anchors: [
        { id: 'census', terms: ['census', '1964', '1982', 'registration', 'demograph', 'reconstruct'] },
        { id: 'archives', terms: ['archive', 'party', 'provincial', 'county', 'internal report'] },
        { id: 'baseline', terms: ['baseline', 'normal death rate', 'death rate', 'assum', 'excess'] },
        { id: 'oral', terms: ['oral', 'testimony', 'interview', 'survivor', 'families'] },
        { id: 'procurement', terms: ['procurement', 'export', 'grain', 'quota'] },
        { id: 'weather', terms: ['weather', 'rainfall', 'drought', 'flood', 'meteorolog', 'bramall', 'sichuan'] },
        { id: 'access', terms: ['access', 'restricted', 'closed', 'political'] },
        { id: 'harvest', terms: ['harvest', 'reported', 'inflated', 'false figures'] },
      ],
      minAnchors: 3,
      misconceptions: [
        { id: 'harvests', pattern: '\\b(official|reported) harvest\\b[^.]{0,30}\\b(show|shows|prove|proves|measure|measures|tell us)\\b[^.]{0,20}\\b(how many|the number|deaths?)', unless: '\\b(not|never|cannot|can\'t|inflated|false)\\b', note: 'Trusts the inflated harvest reports as a measure of deaths.' },
        { id: 'exact', pattern: '\\b(we|historians|this design|it)\\b[^.]{0,20}\\b(can )?(know|establish|determine|fix)\\b[^.]{0,10}\\b(exactly|precisely|for certain)\\b', unless: '\\b(not|never|cannot|can\'t)\\b', note: 'Promises an exact total; every total depends on its baseline.' },
        { id: 'weather', pattern: '\\b(weather|drought|natural disasters?)\\b[^.]{0,20}\\b(caused|explains|was responsible for)\\b[^.]{0,20}\\b(most|the bulk|the famine)\\b', unless: '\\b(not|never|minor|little)\\b', note: 'Blames the weather for most of the famine; few scholars doubt it was made by policy.' },
      ],
      scholars: ['Ashton', 'Banister', 'Yang', 'Dikötter', 'Dikotter', 'Wemheuer', 'Bramall', 'Ó Gráda', 'O Grada'],
      models: [
        'I would start with the 1964 and 1982 censuses and registration data, because they cover the whole population; but every total depends on the "normal" death rate assumed, which is why estimates run from under 20 to 45 million. County data like Bramall\'s for Sichuan can test where deaths concentrated and whether weather or local cadres mattered. Party archives show what leaders knew and decided, but access is now restricted and officials wrote under pressure. Where census reconstructions and archival counts converge, I trust the order of magnitude; neither can settle questions of intent, and survivors\' testimony is needed for what the numbers leave out.',
      ],
    },
    claims: [
      { text: 'Ashton et al. (1984) almost 30 million excess deaths; Yang Jisheng about 36 million; Dikötter at least 45 million; estimates depend on baseline death rates; archives now harder to access; Bramall\'s Sichuan county data (2011).', status: 'disputed', basis: v3, sources: [{ author: 'Basil Ashton, Kenneth Hill, Alan Piazza & Robin Zeitz', work: '"Famine in China, 1958–61", Population and Development Review', year: 1984 }, { author: 'Yang Jisheng', work: 'Mubei (Tombstone)', year: 2008 }, { author: 'Frank Dikötter', work: 'Mao\'s Great Famine: The History of China\'s Most Devastating Catastrophe, 1958–62', year: 2010 }] },
    ],
  },
  {
    stage: 'method',
    id: 'meth-zimbabwe',
    theme: 'zimbabwe',
    question: 'When was Great Zimbabwe built and occupied, and was it one capital in a succession or one of several centres of power at once?',
    context: 'The builders are not in doubt: ancestors of Shona-speaking peoples raised the walls between about the twelfth and fifteenth centuries. But R. N. Hall\'s clearances of 1902–04 destroyed much of the evidence, so dates must be modelled.',
    needs: [
      { id: 'n1', text: 'Absolute dates for building and occupation' },
      { id: 'n2', text: 'A way round the layers destroyed by early clearances' },
      { id: 'n3', text: 'Evidence of overlap, or not, with other centres such as Mapungubwe' },
      { id: 'n4', text: 'How power worked there: trade, religion, rule' },
    ],
    budget: 6,
    tools: [
      { id: 'radiocarbon', label: 'Radiocarbon dates, modelled statistically', detail: 'Dates from surviving deposits combined in a Bayesian model.', cost: 3, kind: 'material', serves: ['n1', 'n3'], limits: ['sample', 'baseline'] },
      { id: 'imports', label: 'Datable imported goods in the layers', detail: 'Objects from the Indian Ocean trade found in excavated deposits.', cost: 2, kind: 'material', serves: ['n1', 'n4'], limits: ['resolution', 'survival'] },
      { id: 'pockets', label: 'Undisturbed pockets missed by the clearances', detail: 'Intact layers, like those Caton-Thompson dug in 1929.', cost: 2, kind: 'material', serves: ['n2', 'n1'], limits: ['sample'] },
      { id: 'clearance', label: 'Records and photographs of the early clearances', detail: 'What was removed, and from where.', cost: 1, kind: 'text', serves: ['n2'], limits: ['outsider', 'survival'] },
      { id: 'mapungubwe', label: 'Dated sequences from other centres', detail: 'The chronologies of Mapungubwe and related sites.', cost: 2, kind: 'material', serves: ['n3'], limits: ['baseline'] },
      { id: 'walls', label: 'Survey of wall styles and enclosure plans', detail: 'Building styles and layout across the site.', cost: 2, kind: 'material', serves: ['n4', 'n1'], limits: ['proxy'] },
      { id: 'oral', label: 'Oral traditions of Shona-speaking communities', detail: 'Remembered histories of rulers, shrines and places.', cost: 2, kind: 'testimony', serves: ['n4'], limits: ['late'] },
      { id: 'bent', label: 'J. Theodore Bent, The Ruined Cities of Mashonaland (1892)', detail: 'An early visitor\'s account of the ruins.', cost: 1, kind: 'text', serves: [], limits: ['outsider'], distractor: true },
    ],
    written: {
      id: 'meth-zimbabwe-w',
      prompt: 'Explain how your sources check one another, and what your design still cannot show.',
      minWords: 40,
      maxWords: 160,
      criteria: ['design', 'limits'],
      anchors: [
        { id: 'radiocarbon', terms: ['radiocarbon', 'carbon dat', 'bayesian', 'model', 'dates'] },
        { id: 'imports', terms: ['import', 'trade goods', 'indian ocean', 'beads', 'ceramic'] },
        { id: 'layers', terms: ['layer', 'pocket', 'deposit', 'stratigraph', 'undisturbed', 'intact'] },
        { id: 'clearance', terms: ['clearance', 'hall', 'destroyed', 'removed', 'vandal'] },
        { id: 'mapungubwe', terms: ['mapungubwe', 'other centres', 'overlap', 'succession', 'capitals'] },
        { id: 'walls', terms: ['wall', 'enclosure', 'style', 'architecture', 'building'] },
        { id: 'oral', terms: ['oral', 'tradition', 'shona', 'remembered'] },
      ],
      minAnchors: 3,
      misconceptions: [
        { id: 'builders', pattern: '\\b(phoenician|arab|sabaean|foreign|outsider|sheba)\\w*\\b[^.]{0,30}\\b(built|builders|constructed)\\b', unless: '\\b(not|never|myth|colonial|claimed|false|wrongly)\\b', note: 'Revives the discredited foreign-builder theory.' },
        { id: 'exact', pattern: '\\b(radiocarbon|dates?)\\b[^.]{0,30}\\b(gives?|tells? us|fix(es)?)\\b[^.]{0,20}\\b(the exact|an exact|exact) (year|date)', unless: '\\b(not|never|cannot|can\'t)\\b', note: 'Treats radiocarbon as giving exact years; dates come as modelled ranges.' },
        { id: 'bent', pattern: '\\bbent\\b[^.]{0,40}\\b(reliable|best|trustworthy|accurate)\\b', unless: '\\b(not|never|un)\\w*', note: 'Trusts Bent\'s account, written to support foreign builders.' },
      ],
      scholars: ['Caton-Thompson', 'Randall-MacIver', 'Garlake', 'Chirikure', 'Huffman', 'Bent', 'Hall'],
      models: [
        'I would model radiocarbon dates from the undisturbed pockets, the kind Caton-Thompson found, and check them against datable imports in the same layers: two independent clocks, one physical and one tied to the Indian Ocean trade. Comparing the result with Mapungubwe\'s sequence tests whether the centres overlapped, as Chirikure and colleagues argue, or succeeded one another, as Huffman proposed. Hall\'s clearances mean the surviving sample is small and patchy, so every date is a modelled range, and none of this tells us much about how rulers used religion as well as trade.',
      ],
    },
    claims: [
      { text: 'Built by ancestors of Shona-speaking peoples, c. twelfth to fifteenth centuries; Hall\'s clearances of 1902–04 destroyed evidence; Caton-Thompson (1929; 1931) confirmed African builders; Chirikure et al. (2013) Bayesian chronology argues overlap with Mapungubwe against Huffman\'s succession.', status: 'consensus', basis: v3, sources: [{ author: 'Gertrude Caton-Thompson', work: 'The Zimbabwe Culture: Ruins and Reactions', year: 1931 }, { author: 'Shadreck Chirikure and colleagues', work: '"A Bayesian chronology for Great Zimbabwe: re-threading the sequence of a vandalised monument", Antiquity 87', year: 2013 }, { author: 'Peter S. Garlake', work: 'Great Zimbabwe', year: 1973 }] },
    ],
  },
];
