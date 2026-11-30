import type { HistoriographyForm } from './types';

/**
 * Stage IV: historiographical disagreement. Real schools, scholars and works,
 * as verified for the v3 Gates (Ages V, VII and X). The task here is new:
 * attribute, weigh and evaluate, not recall.
 */

const v3 = 'v3-content' as const;

export const HISTORIOGRAPHY: HistoriographyForm[] = [
  {
    stage: 'historiography',
    id: 'hist-rome',
    theme: 'rome',
    question: 'Did the western Roman empire "fall" in catastrophe, or transform into something new?',
    schools: {
      a: {
        name: 'Fall and catastrophe',
        scholars: [{ author: 'Bryan Ward-Perkins', work: 'The Fall of Rome and the End of Civilization', year: 2005 }],
      },
      b: {
        name: 'Transformation and accommodation',
        scholars: [
          { author: 'Peter Brown', work: 'The World of Late Antiquity, AD 150–750', year: 1971 },
          { author: 'Walter Goffart', work: 'Barbarians and Romans, A.D. 418–584: The Techniques of Accommodation', year: 1980 },
        ],
      },
    },
    claims4: [
      { id: 'c1', text: 'Pottery, roof tiles and coins became scarcer in the post-Roman west: living standards fell.', accept: ['a'] },
      { id: 'c2', text: 'Barbarian groups were settled through Roman fiscal arrangements, more by negotiation than seizure.', accept: ['b'] },
      { id: 'c3', text: 'The period\'s religious and cultural creativity deserves study on its own terms, not only as decay.', accept: ['b'] },
      { id: 'c4', text: 'The western empire\'s political structure broke apart in the fifth century.', accept: ['both'] },
      { id: 'c5', text: 'Even cattle became smaller after Roman rule ended.', accept: ['a'] },
      { id: 'c6', text: 'Roman law, Latin and Christianity continued and changed.', accept: ['both', 'b'] },
    ],
    evidence: [
      { id: 'e1', text: 'Excavated post-Roman sites: fewer coins, cruder pottery, fewer tiled roofs.', accept: ['a'] },
      { id: 'e2', text: 'Barbarian groups settled through Roman tax arrangements, in kingdoms shaped by Roman politics.', accept: ['b'] },
      { id: 'e3', text: 'Pandemics and the cold decades after 536 struck east and west alike.', accept: ['neither'] },
      { id: 'e4', text: 'New religious forms flourished from the Atlantic to Iran.', accept: ['b'] },
    ],
    written: {
      id: 'hist-rome-w',
      prompt: 'Which account better explains the western provinces in the fifth and sixth centuries, and by what measure? Name the scholars you weigh, and say what evidence would change your mind.',
      minWords: 50,
      maxWords: 190,
      criteria: ['historiography', 'evaluation', 'limits'],
      anchors: [
        { id: 'material', terms: ['pottery', 'tile', 'coin', 'cattle', 'archaeolog', 'living standard', 'material', 'econom'] },
        { id: 'culture', terms: ['religio', 'culture', 'creativ', 'late antiquity', 'christian', 'law', 'latin'] },
        { id: 'accommodation', terms: ['tax', 'accommodat', 'negotiat', 'settled', 'fiscal', 'kingdom'] },
        { id: 'violence', terms: ['violen', 'collapse', 'catastroph', 'fall', 'decline'] },
        { id: 'east', terms: ['east', '476', '1453', 'western date', 'constantinople'] },
        { id: 'climate', terms: ['plague', 'pandemic', 'climate', '536', 'harper'] },
        { id: 'politics', terms: ['political', 'structure', 'emperor', 'state'] },
      ],
      minAnchors: 3,
      misconceptions: [
        { id: 'wp-transform', pattern: '\\bward[- ]perkins\\b[^.]{0,20}\\b(argued|argues|showed|claimed|says|thinks)\\b[^.]{0,40}\\b(transformation|peaceful|negotiat|accommodat)', unless: '\\b(not|against|rather than|reject)', note: 'Attributes the transformation view to Ward-Perkins, its main critic.' },
        { id: 'brown-fall', pattern: '\\b(peter )?brown\\b[^.]{0,20}\\b(argued|argues|showed|claimed|says|thinks)\\b[^.]{0,40}\\b(catastroph|collapse|end of civili)', unless: '\\b(not|against|rather than|reject)', note: 'Attributes the catastrophe view to Brown, who championed transformation.' },
        { id: 'east-476', pattern: '\\b(the )?eastern (empire|roman empire)\\b[^.]{0,20}\\b(fell|ended|collapsed)\\b[^.]{0,10}\\b476\\b', note: 'Puts the eastern empire\'s end in 476; it endured until 1453.' },
      ],
      scholars: ['Ward-Perkins', 'Brown', 'Goffart', 'Halsall', 'Harper', 'Gibbon', 'Pirenne', 'Heather'],
      models: [
        'Ward-Perkins measures material life (coins, pottery, roof tiles, even cattle) and by that measure the fifth-century west suffered a real fall. Brown and Goffart measure something else: religious and cultural creativity, and how barbarian groups were settled through Roman tax arrangements. I think "fall" better explains the economy of the western provinces and "transformation" better explains law, Latin and Christianity, so the answer depends on what we measure. What would change my mind: excavated western sites where material complexity held up through the sixth century, or evidence that settlement was mostly seizure rather than accommodation.',
      ],
    },
    claims: [
      { text: 'Positions of Ward-Perkins (2005), Brown (1971) and Goffart (1980); Harper (2017) on climate and pathogens; most historians hold the western political structure broke apart while law, Latin and Christianity continued.', status: 'disputed', basis: v3, sources: [{ author: 'Bryan Ward-Perkins', work: 'The Fall of Rome and the End of Civilization', year: 2005 }, { author: 'Peter Brown', work: 'The World of Late Antiquity, AD 150–750', year: 1971 }, { author: 'Walter Goffart', work: 'Barbarians and Romans, A.D. 418–584: The Techniques of Accommodation', year: 1980 }, { author: 'Kyle Harper', work: 'The Fate of Rome: Climate, Disease, and the End of an Empire', year: 2017 }] },
    ],
  },
  {
    stage: 'historiography',
    id: 'hist-divergence',
    theme: 'divergence',
    question: 'When, and why, did north-western Europe\'s economies pull away from the rest of the world?',
    schools: {
      a: {
        name: 'The California school',
        scholars: [
          { author: 'R. Bin Wong', work: 'China Transformed: Historical Change and the Limits of European Experience', year: 1997 },
          { author: 'Kenneth Pomeranz', work: 'The Great Divergence: China, Europe, and the Making of the Modern World Economy', year: 2000 },
        ],
      },
      b: {
        name: 'Culture and institutions',
        scholars: [{ author: 'David S. Landes', work: 'The Wealth and Poverty of Nations', year: 1998 }],
      },
    },
    claims4: [
      { id: 'c1', text: 'Around 1750 the Yangzi delta and England were broadly comparable.', accept: ['a'] },
      { id: 'c2', text: 'Accessible coal and the land of the Americas let Britain escape limits it shared with others.', accept: ['a'] },
      { id: 'c3', text: 'Europe\'s culture of work and inquiry, and secure property, explain its lead.', accept: ['b'] },
      { id: 'c4', text: 'Compare regions with regions: the Yangzi delta with England, not "China" with "Europe".', accept: ['a'] },
      { id: 'c5', text: 'The gap in income per head became enormous after 1800.', accept: ['both'] },
      { id: 'c6', text: 'Cultural explanation is unfashionable but necessary.', accept: ['b'] },
    ],
    evidence: [
      { id: 'e1', text: 'Historical national accounts show China falling behind Europe\'s leaders before 1800.', accept: ['neither'] },
      { id: 'e2', text: 'Cheap, accessible coal near Britain\'s industrial regions.', accept: ['a'] },
      { id: 'e3', text: 'An "Industrial Enlightenment" linking science, craft skill and a culture of improvement (Mokyr).', accept: ['b'] },
      { id: 'e4', text: 'Indian cotton competition and wood scarcity, met by British state policy (Parthasarathi).', accept: ['a'] },
    ],
    written: {
      id: 'hist-divergence-w',
      prompt: 'Which school better explains the Great Divergence, and on which part of the question: timing or mechanism? Name the scholars you weigh, and say what evidence would change your mind.',
      minWords: 50,
      maxWords: 190,
      criteria: ['historiography', 'evaluation', 'limits'],
      anchors: [
        { id: 'yangzi', terms: ['yangzi', 'delta', 'england', 'like with like', 'region'] },
        { id: 'coal', terms: ['coal', 'energy', 'fossil'] },
        { id: 'americas', terms: ['americas', 'ghost acres', 'colon', 'empire', 'new world'] },
        { id: 'culture', terms: ['culture', 'institution', 'property', 'work ethic', 'protestant'] },
        { id: 'timing', terms: ['1750', '1800', 'timing', 'before 1800', 'after 1800', 'when'] },
        { id: 'data', terms: ['wage', 'national accounts', 'output', 'quantitative', 'data', 'broadberry', 'allen'] },
        { id: 'india', terms: ['india', 'cotton', 'parthasarathi', 'wood'] },
        { id: 'knowledge', terms: ['mokyr', 'enlightenment', 'science', 'knowledge'] },
      ],
      minAnchors: 3,
      misconceptions: [
        { id: 'pom-culture', pattern: '\\bpomeranz\\b[^.]{0,20}\\b(argued|argues|claimed|says|thinks)\\b[^.]{0,40}\\b(culture|protestant|work ethic)\\b', unless: '\\b(not|against|rather than|reject)', note: 'Attributes a cultural explanation to Pomeranz, who argued for coal and colonies.' },
        { id: 'landes-coal', pattern: '\\blandes\\b[^.]{0,20}\\b(argued|argues|claimed|says|thinks)\\b[^.]{0,40}\\b(coal|ghost acres|ecolog)', unless: '\\b(not|against|rather than|reject)', note: 'Attributes the ecological explanation to Landes, who argued for culture and institutions.' },
        { id: 'always-poor', pattern: '\\b(china|asia|india)\\b[^.]{0,20}\\b(was )?(always|already)\\b[^.]{0,20}\\b(poor|backward|behind)\\b[^.]{0,20}\\b(1500|1600|1700|before)', note: 'Pushes the gap far earlier than even the quantitative critics of the California school do.' },
      ],
      scholars: ['Pomeranz', 'Wong', 'Landes', 'Broadberry', 'Allen', 'Mokyr', 'Parthasarathi', 'Jones', 'Weber', 'Wrigley', 'Goldstone', 'Frank'],
      models: [
        'Pomeranz and Wong compare like with like and find the Yangzi delta and England broadly similar around 1750; for them coal and the Americas\' "ghost acres" explain Britain\'s escape. Landes answers that culture and secure property made the difference. The national accounts of Broadberry and colleagues cut across both: China fell behind Europe\'s leaders before 1800, earlier than Pomeranz argued but far later than Landes\'s story implies. I find the California school stronger on mechanism, why the gap exploded after 1800, but weaker on timing. Better eighteenth-century wage and output series for the Yangzi delta would change my mind, as would proof that the reconstructions are not really comparable.',
      ],
    },
    claims: [
      { text: 'Wong (1997), Pomeranz (2000), Landes (1998), Parthasarathi (2011), Broadberry, Guan & Li (2018); quantitative work suggests a lead before 1800, earlier than Pomeranz but later than Eurocentric accounts.', status: 'disputed', basis: v3, sources: [{ author: 'Kenneth Pomeranz', work: 'The Great Divergence: China, Europe, and the Making of the Modern World Economy', year: 2000 }, { author: 'David S. Landes', work: 'The Wealth and Poverty of Nations', year: 1998 }, { author: 'Stephen Broadberry, Hanhui Guan & David Daokui Li', work: '"China, Europe, and the Great Divergence", Journal of Economic History', year: 2018 }, { author: 'Prasannan Parthasarathi', work: 'Why Europe Grew Rich and Asia Did Not: Global Economic Divergence, 1600–1850', year: 2011 }] },
    ],
  },
  {
    stage: 'historiography',
    id: 'hist-brenner',
    theme: 'plague',
    question: 'After the Black Death, was it population or power that shaped Europe\'s rural future?',
    schools: {
      a: {
        name: 'The demographic model',
        scholars: [
          { author: 'Emmanuel Le Roy Ladurie', work: 'Les paysans de Languedoc', year: 1966 },
          { author: 'M. M. Postan', work: 'The Medieval Economy and Society', year: 1972 },
        ],
      },
      b: {
        name: 'Class power',
        scholars: [
          { author: 'Robert Brenner', work: '"Agrarian Class Structure and Economic Development in Pre-Industrial Europe", Past and Present 70', year: 1976 },
          { author: 'Guy Bois', work: 'Crise du féodalisme', year: 1976 },
        ],
      },
    },
    claims4: [
      { id: 'c1', text: 'Population outran resources by about 1300; famine and plague then cut it.', accept: ['a'] },
      { id: 'c2', text: 'The same demographic collapse produced opposite results in western and eastern Europe.', accept: ['b'] },
      { id: 'c3', text: 'Wages, rents and serfdom followed the number of people on the land.', accept: ['a'] },
      { id: 'c4', text: 'The balance of power between lords and peasants decided whether serfdom ended.', accept: ['b'] },
      { id: 'c5', text: 'The Black Death killed a large share of Europe\'s people.', accept: ['both'] },
      { id: 'c6', text: 'Falling lords\' revenues expressed a structural crisis of the feudal system.', accept: ['b'] },
    ],
    evidence: [
      { id: 'e1', text: 'English real wages rose and rents fell in the century after 1348, despite the Statute of Labourers.', accept: ['a'] },
      { id: 'e2', text: 'In much of eastern Europe a harsher "second serfdom" followed a similar collapse.', accept: ['b'] },
      { id: 'e3', text: 'Climate change and pandemic disease interacted with commercial and social structures (Campbell).', accept: ['neither'] },
      { id: 'e4', text: 'The Peasants\' Revolt of 1381 grew from lords\' efforts to hold the line.', accept: ['b'] },
    ],
    written: {
      id: 'hist-brenner-w',
      prompt: 'Which school better explains what followed the Black Death, and where? Name the scholars you weigh, and say what evidence would change your mind.',
      minWords: 50,
      maxWords: 190,
      criteria: ['historiography', 'evaluation', 'limits'],
      anchors: [
        { id: 'population', terms: ['population', 'demograph', 'malthus', 'numbers', 'people on the land'] },
        { id: 'land', terms: ['land', 'labour', 'labor', 'wage', 'rent'] },
        { id: 'serfdom', terms: ['serfdom', 'serf', 'second serfdom', 'eastern europe', 'east'] },
        { id: 'power', terms: ['class', 'lords', 'peasant', 'power', 'feudal'] },
        { id: 'revolt', terms: ['1381', 'revolt', 'statute', 'ordinance'] },
        { id: 'nature', terms: ['climate', 'disease', 'campbell', 'nature'] },
        { id: 'compare', terms: ['west', 'england', 'compar', 'opposite', 'diverge'] },
      ],
      minAnchors: 3,
      misconceptions: [
        { id: 'brenner-pop', pattern: '\\bbrenner\\b[^.]{0,20}\\b(argued|argues|claimed|says|thinks)\\b (that )?(population|demograph\\w*) (decided|explains|drove|caused)', note: 'Attributes the demographic explanation to Brenner, who argued against it.' },
        { id: 'postan-class', pattern: '\\bpostan\\b[^.]{0,20}\\b(argued|argues|claimed|says|thinks)\\b (that )?(class|power|lords)', note: 'Attributes the class explanation to Postan, a demographic historian.' },
        { id: 'serfdom-all', pattern: '\\b(serfdom|serfs)\\b[^.]{0,20}\\b(ended|disappeared|was abolished|vanished)\\b[^.]{0,20}\\b(everywhere|across europe|throughout europe|all over europe)', note: 'Says serfdom ended everywhere; in the east it was intensified.' },
      ],
      scholars: ['Postan', 'Le Roy Ladurie', 'Ladurie', 'Brenner', 'Bois', 'Hatcher', 'Campbell', 'Aston', 'Philpin'],
      models: [
        'Postan and Le Roy Ladurie explain late-medieval change by numbers: population outran land by 1300, plague cut it, and wages, rents and serfdom followed. Brenner\'s comparison is the sharper test: a similar collapse ended serfdom in much of the west but fed a second serfdom in the east, so the shock was filtered through class power. I find Brenner more convincing on the divergence between regions, while the demographic model better explains why English wages rose despite the Statute of Labourers. Eastern regions where population fell as far yet lords failed to tighten control would weaken Brenner; Campbell reminds us that both models left climate and disease out.',
      ],
    },
    claims: [
      { text: 'Postan (1972), Le Roy Ladurie (1966), Brenner (1976), Bois (1976), Campbell (2016); The Brenner Debate collected 1985.', status: 'disputed', basis: v3, sources: [{ author: 'T. H. Aston & C. H. E. Philpin (eds.)', work: 'The Brenner Debate', year: 1985 }, { author: 'Bruce M. S. Campbell', work: 'The Great Transition: Climate, Disease and Society in the Late-Medieval World', year: 2016 }] },
    ],
  },
];
