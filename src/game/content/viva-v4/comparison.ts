import type { ComparisonForm, Misconception } from './types';

/**
 * Stage VI: comparative reasoning. Sort features into "only A", "only B",
 * "both, alike" and "looks alike, works differently", then write a
 * comparison that names a similarity and a difference and explains the
 * difference without ranking. Facts from verified v3 content (c5-rome,
 * c5-han, c5-silk, c9-gunpowder, e9 evidence cards, c10-haiti,
 * c10-slavery), except where the claim register says otherwise.
 */

const v3 = 'v3-content' as const;

/** Ranking is what reciprocal comparison avoids. */
const RANKING: Misconception = {
  id: 'ranking',
  pattern: '\\b(more|less) (advanced|civili[sz]ed|developed|sophisticated|backward|primitive|enlightened)\\b|\\b(superior|inferior) (to|civili[sz]ation|culture|society|empire|state)\\b',
  unless: '\\b(not|rather than|instead of|without|avoid)\\b',
  note: 'Ranks the societies instead of explaining their differences.',
};

export const COMPARISON: ComparisonForm[] = [
  {
    stage: 'comparison',
    id: 'cmp-romehan',
    theme: 'rome',
    a: { name: 'Rome', when: 'c. 200 BCE – 220 CE' },
    b: { name: 'Han China', when: '206 BCE – 220 CE' },
    framing: 'Two great empires at opposite ends of Eurasia, which knew each other mostly at second hand.',
    statements: [
      { id: 's1', text: 'Counted its people in tens of millions: perhaps 60–75 million in one, almost 58 million at a census of 2 CE in the other.', accept: ['both'] },
      { id: 's2', text: 'Made almost all free inhabitants citizens by an edict of 212 CE.', accept: ['a'] },
      { id: 's3', text: 'A court historian\'s work in 130 chapters became the model for later official histories.', accept: ['b'] },
      { id: 's4', text: 'Enslaved people were perhaps a tenth of the population, and more in the heartland.', accept: ['a'] },
      { id: 's5', text: 'An envoy set out towards the other empire in 97 CE, but turned back.', accept: ['b'] },
      { id: 's6', text: 'Ruled vast territories won by conquest, holding many peoples.', accept: ['both'] },
      { id: 's7', text: 'A sacred ruler: in each, the emperor\'s power was clothed in religion in the same way.', accept: ['false'] },
    ],
    written: {
      id: 'cmp-romehan-w',
      prompt: 'Compare the two empires on one axis of your choice. Name a real similarity and a significant difference, and explain why the difference arose, without ranking them.',
      minWords: 40,
      maxWords: 170,
      criteria: ['comparison', 'mechanism', 'evidence'],
      anchors: [
        { id: 'rome', terms: ['rome', 'roman', 'caracalla', 'senate', 'latin', 'italy'], kind: 'a' },
        { id: 'rome-specific', terms: ['citizen', '212', 'constitutio', 'slaver', 'enslaved', 'manumission', 'deified', 'divus'], kind: 'a' },
        { id: 'han', terms: ['han', 'china', 'chinese', 'sima qian', 'shiji', 'gan ying'], kind: 'b' },
        { id: 'han-specific', terms: ['census', 'households', '58 million', 'son of heaven', 'mandate', 'official histor', 'historian'], kind: 'b' },
        { id: 'scale', terms: ['million', 'population', 'territor', 'conquest', 'peoples'] },
        { id: 'religion', terms: ['sacred', 'religio', 'god', 'heaven', 'cult'] },
      ],
      minAnchors: 3,
      misconceptions: [
        RANKING,
        { id: 'contact', pattern: '\\b(rome|romans)\\b[^.]{0,40}\\b(han|china|chinese)\\b[^.]{0,30}\\b(regular|direct|close)\\b[^.]{0,20}\\b(contact|diplomacy|embassies|relations)\\b', unless: '\\b(no|not|never|little|without)\\b', note: 'Assumes close direct contact; each knew the other mostly at second hand.' },
        { id: 'han-citizens', pattern: '\\bhan\\b[^.]{0,30}\\b(granted|gave|extended)\\b[^.]{0,20}\\bcitizenship\\b', note: 'Gives the Han a Roman institution.' },
      ],
      scholars: ['Scheidel', 'Sima Qian', 'Ban Gu', 'Lewis', 'Beard', 'Wong'],
      models: [
        'Both empires counted tens of millions of people and ruled peoples conquered over centuries, so each had to turn conquest into routine rule. They did it differently. Rome extended citizenship in stages, culminating in Caracalla\'s edict of 212, so belonging was a legal status that could be granted; the Han court recorded its own past through official history on Sima Qian\'s model, binding rule to a written tradition. The difference arose from different inheritances, a city-state\'s law of citizens on one side and a long tradition of court record-keeping on the other, not from one empire being more advanced.',
      ],
    },
    claims: [
      { text: 'Rome perhaps 60–75 million in the 2nd century CE; Constitutio Antoniniana 212; enslaved perhaps a tenth; Han census of 2 CE almost 58 million; Shiji in 130 chapters; Gan Ying turned back in 97 CE.', status: 'strong', basis: v3, sources: [{ author: 'Walter Scheidel (ed.)', work: 'Rome and China: Comparative Perspectives on Ancient World Empires', year: 2009 }] },
      { text: 'Roman emperors were deified after death; the Han emperor ruled as Son of Heaven under Heaven\'s mandate (standard textbook distinction, not re-verified this session).', status: 'consensus', basis: 'unverified-hedged', sources: [{ author: 'Walter Scheidel (ed.)', work: 'Rome and China: Comparative Perspectives on Ancient World Empires', year: 2009 }] },
    ],
  },
  {
    stage: 'comparison',
    id: 'cmp-ottoman-mughal',
    theme: 'gunpowder',
    a: { name: 'The Ottoman empire', when: 'c. 1450–1700' },
    b: { name: 'The Mughal empire', when: 'c. 1526–1700' },
    framing: 'Two Muslim dynasties ruling diverse subjects, often grouped together as "gunpowder empires".',
    statements: [
      { id: 's1', text: 'Every officer held a numbered rank obliging him to keep a set number of horsemen.', accept: ['b'] },
      { id: 's2', text: 'Drew many of its highest officers from the coerced devşirme.', accept: ['a'] },
      { id: 's3', text: 'Ruled subjects of many faiths, and built arrangements to hold their elites together.', accept: ['both'] },
      { id: 's4', text: 'Pursued "peace with all" (sulh-i kull) and alliances with Rajput rulers.', accept: ['b'] },
      { id: 's5', text: 'Won a decisive battle with guns in the early sixteenth century.', accept: ['both'] },
      { id: 's6', text: 'Ruled from Hungary to Iraq and Egypt under Süleyman.', accept: ['a'] },
      { id: 's7', text: 'Measured fields, averaged yields over ten years and fixed revenue in cash.', accept: ['b'] },
      { id: 's8', text: 'A "gunpowder empire": guns explain its power in the same way as the other\'s.', accept: ['false'] },
    ],
    written: {
      id: 'cmp-ottoman-mughal-w',
      prompt: 'Compare the two empires on one axis of your choice. Name a real similarity and a significant difference, and explain why the difference arose, without ranking them.',
      minWords: 40,
      maxWords: 170,
      criteria: ['comparison', 'mechanism', 'evidence'],
      anchors: [
        { id: 'ottoman', terms: ['ottoman', 'süleyman', 'suleyman', 'istanbul', 'constantinople', 'chaldiran', 'hungary'], kind: 'a' },
        { id: 'ottoman-specific', terms: ['devşirme', 'devshirme', 'devsirme', 'kul', 'christian and jewish', 'communities'], kind: 'a' },
        { id: 'mughal', terms: ['mughal', 'akbar', 'babur', 'panipat', 'hindustan', 'india'], kind: 'b' },
        { id: 'mughal-specific', terms: ['mansab', 'rajput', 'sulh', 'peace with all', 'survey', 'revenue', 'ten years'], kind: 'b' },
        { id: 'guns', terms: ['gun', 'gunpowder', 'cannon', 'artillery'] },
        { id: 'elites', terms: ['elite', 'officer', 'faith', 'religio', 'loyalty', 'subjects'] },
      ],
      minAnchors: 3,
      misconceptions: [
        RANKING,
        { id: 'guns-explain', pattern: '\\b(guns|gunpowder|cannon)\\b[^.]{0,20}\\b(explains?|caused|were the reason)\\b[^.]{0,30}\\b(both|their|the two)\\b', unless: '\\b(not|alone|only one|one factor|partly)\\b', note: 'Lets the "gunpowder empire" label do the explaining; guns were one factor among many.' },
        { id: 'akbar-ottoman', pattern: '\\b(ottomans?|süleyman|suleyman)\\b[^.]{0,30}\\b(mansab|sulh-i kull|rajput)', note: 'Gives the Ottomans a Mughal institution.' },
        { id: 'devshirme-mughal', pattern: '\\b(mughals?|akbar|babur)\\b[^.]{0,30}\\b(devşirme|devshirme|devsirme)', note: 'Gives the Mughals an Ottoman institution.' },
      ],
      scholars: ['Hodgson', 'McNeill', 'Streusand', 'Abu\'l-Fazl', 'Busbecq'],
      models: [
        'Both empires ruled subjects of many faiths and had to bind powerful elites to the dynasty. They chose different tools. The Ottomans drew many of their highest officers from the coerced devşirme, men who owed everything to the sultan; Akbar instead ranked his officers in numbered mansabs tied to cavalry quotas, and pursued "peace with all" and alliances with Rajput rulers. The difference reflects different starting points: the Mughals ruled a largely non-Muslim land with entrenched local princes to win over. Calling both "gunpowder empires" hides this: guns won battles at Chaldiran and Panipat, but institutions held the empires together.',
      ],
    },
    claims: [
      { text: 'Süleyman\'s extent; Chaldiran 1514 and Panipat 1526; devşirme; mansab ranks; Akbar\'s survey; sulh-i kull and Rajput alliances; Hodgson (1974) and McNeill (1989) grouped "gunpowder empires", Streusand (2011) treats guns as one factor.', status: 'strong', basis: v3, sources: [{ author: 'Marshall G. S. Hodgson', work: 'The Venture of Islam', year: 1974 }, { author: 'William H. McNeill', work: 'The Age of Gunpowder Empires', year: 1989 }] },
    ],
  },
  {
    stage: 'comparison',
    id: 'cmp-usa-haiti',
    theme: 'revolutions',
    a: { name: 'The United States', when: '1775–1865' },
    b: { name: 'Saint-Domingue / Haiti', when: '1791–1862' },
    framing: 'Two revolutions against European empires in the Atlantic world, a generation apart.',
    statements: [
      { id: 's1', text: 'Won independence from a European empire by war.', accept: ['both'] },
      { id: 's2', text: 'Abolished slavery during its revolution, in 1793–94.', accept: ['b'] },
      { id: 's3', text: 'Kept slavery for generations after independence, until 1865.', accept: ['a'] },
      { id: 's4', text: 'Fought its war of independence between 1775 and 1783.', accept: ['a'] },
      { id: 's5', text: 'Defeated an expedition sent by Napoleon in 1802–03.', accept: ['b'] },
      { id: 's6', text: 'Had to agree an indemnity of 150 million francs, later reduced, for France\'s recognition.', accept: ['b'] },
      { id: 's7', text: 'Drew on the language of rights that circulated around the Atlantic in these decades.', accept: ['both'] },
      { id: 's8', text: 'Fought for "liberty", and meant the same thing by it.', accept: ['false'] },
    ],
    written: {
      id: 'cmp-usa-haiti-w',
      prompt: 'Compare the two revolutions on one axis of your choice. Name a real similarity and a significant difference, and explain why the difference arose, without ranking them.',
      minWords: 40,
      maxWords: 170,
      criteria: ['comparison', 'mechanism', 'evidence'],
      anchors: [
        { id: 'us', terms: ['united states', 'american', 'america', 'thirteen colonies', 'british north america', '1776', '1775', '1783'], kind: 'a' },
        { id: 'us-specific', terms: ['1865', 'slaveholders', 'kept slavery', 'slaveholding republic', 'british'], kind: 'a' },
        { id: 'haiti', terms: ['haiti', 'saint-domingue', 'saint domingue', 'haitian', 'toussaint', 'dessalines'], kind: 'b' },
        { id: 'haiti-specific', terms: ['1791', '1793', '1794', '1804', 'napoleon', 'indemnity', '150 million', 'enslaved', 'sugar', 'coffee'], kind: 'b' },
        { id: 'liberty', terms: ['liberty', 'freedom', 'rights', 'abolition', 'abolish'] },
        { id: 'recognition', terms: ['recognition', 'recognised', 'recognized', '1825', '1862'] },
      ],
      minAnchors: 3,
      misconceptions: [
        RANKING,
        { id: 'us-abolished', pattern: '\\b(american revolution|united states|americans)\\b[^.]{0,30}\\b(abolished|ended)\\b[^.]{0,10}\\bslavery\\b[^.]{0,20}\\b(1776|1783|during|in its revolution)', note: 'Has the American revolution abolish slavery; it lasted until 1865.' },
        { id: 'same-liberty', pattern: '\\b(same|identical)\\b[^.]{0,20}\\b(liberty|freedom|meaning)\\b', unless: '\\b(not|never|different|differ)\\b', note: 'Treats "liberty" as meaning the same in a slaveholding republic and in a revolution of the enslaved.' },
      ],
      scholars: ['James', 'Trouillot', 'Dubois', 'Geggus', 'Ferrer', 'Palmer', 'Godechot'],
      models: [
        'Both were wars of independence against European empires, fought in the language of rights. But "liberty" meant different things. In Saint-Domingue the revolution began as an insurrection of the enslaved, abolished slavery in 1793–94 and defeated Napoleon\'s attempt to restore control; in the United States independence left slavery in place until 1865. The difference arose from who made each revolution: enslaved people themselves in Saint-Domingue, slaveholding and free colonists in North America. It shaped the aftermath too: France demanded an indemnity of 150 million francs, and the United States withheld recognition until 1862.',
      ],
    },
    claims: [
      { text: 'Saint-Domingue insurrection 1791; abolition 1793–94; defeat of Napoleon\'s expedition 1802–03; independence 1804; French recognition 1825 for 150 million francs (later 90 million); US recognition withheld until 1862; US slavery ended 1865.', status: 'consensus', basis: v3, sources: [{ author: 'C. L. R. James', work: 'The Black Jacobins: Toussaint L\'Ouverture and the San Domingo Revolution', year: 1938 }, { author: 'Laurent Dubois', work: 'Avengers of the New World: The Story of the Haitian Revolution', year: 2004 }, { author: 'Michel-Rolph Trouillot', work: 'Silencing the Past: Power and the Production of History', year: 1995 }] },
    ],
  },
];
