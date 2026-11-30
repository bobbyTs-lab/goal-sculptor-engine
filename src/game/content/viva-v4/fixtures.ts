import type { CriterionId } from './types';
import type { Flag } from './rubric';

/**
 * Rubric test fixtures: the eight kinds of answer the offline checks must
 * treat correctly, for three different written tasks, plus two gaming
 * attempts. viva-v4.test.ts scores each with autoScore (the self-assessment
 * an honest, careful candidate would make) and checks the expectations.
 *
 * The expectations are deliberately loose where automation is weak: the
 * checks can catch an ANTICIPATED error, but a sophisticated wrong answer
 * that avoids every anticipated error would pass. See AUTOMATION_LIMITS.
 */

export type FixtureKind =
  | 'correct-concise'
  | 'sophisticated-wrong'
  | 'unsupported-confident'
  | 'partial'
  | 'valid-alternative'
  | 'irrelevant-jargon'
  | 'fabricated-citation'
  | 'appropriate-uncertainty'
  | 'keyword-stuffing'
  | 'generic-template';

export interface Fixture {
  form: string;
  kind: FixtureKind;
  text: string;
  expect: {
    min?: number;
    max?: number;
    flags?: Flag[];
    noFlags?: Flag[];
    criteria?: Partial<Record<CriterionId, [number, number]>>;
  };
}

export const FIXTURES: Fixture[] = [
  /* ------------------------- Stage II: Pliny and Trajan ------------------------ */
  {
    form: 'src-pliny',
    kind: 'correct-concise',
    text: 'Pliny wrote as governor of Bithynia to Trajan, seeking a ruling, so the letter is meant to show a careful official. It establishes how he proceeded: executing those who persisted and releasing those who offered incense to the emperor\'s image. It cannot tell us what Christians believed, because that reaches us through hostile questioning, including the torture of two slave women.',
    expect: { min: 0.75, noFlags: ['misconception', 'overclaim', 'generic', 'keyword-list', 'fabricated'] },
  },
  {
    form: 'src-pliny',
    kind: 'sophisticated-wrong',
    text: 'Pliny\'s letter is best read as the opening move of an empire-wide persecution. Trajan\'s reply ordered governors to hunt out Christians in every province, and Pliny\'s careful procedure, the test of incense and wine before the emperor\'s image, became the template for Roman courts. Because the letter was published in Book 10 of his correspondence, it was meant to advertise the emperor\'s firmness to provincial elites. It therefore establishes that Christians were persecuted throughout the empire around 110, although his reliance on informers shows the limits of Roman policing.',
    expect: { max: 0.5, flags: ['misconception'] },
  },
  {
    form: 'src-pliny',
    kind: 'unsupported-confident',
    text: 'This letter proves exactly what early Christians believed and did. They met before dawn, sang a hymn to Christ as to a god and swore an oath against theft and adultery, and Pliny certainly recorded this accurately because he was a careful governor. The letter definitely shows how all Christians in the empire worshipped.',
    expect: { max: 0.5, flags: ['overclaim'], criteria: { limits: [0, 0] } },
  },
  {
    form: 'src-pliny',
    kind: 'partial',
    text: 'Pliny was a Roman governor writing to the emperor Trajan about Christians in his province. He describes how he questioned them and asked them to offer incense and wine to the emperor\'s image. The letter is useful for understanding Roman attitudes.',
    expect: { min: 0.26, max: 0.74, noFlags: ['misconception', 'keyword-list'] },
  },
  {
    form: 'src-pliny',
    kind: 'valid-alternative',
    text: 'Read from the provincial end, this is a letter about local conflict as much as belief. Pliny, as governor, reports that temples had been deserted and sacrificial meat unsold, so the accusations may have come from people whose trade suffered, and the anonymous pamphlet suggests neighbours settling scores. Written to win Trajan\'s approval, it establishes how a governor handled accusations he did not seek. It cannot show whether the informers\' motives were economic, because Pliny never says who they were.',
    expect: { min: 0.6, noFlags: ['misconception', 'generic', 'keyword-list'] },
  },
  {
    form: 'src-pliny',
    kind: 'irrelevant-jargon',
    text: 'This text must be problematised as a hegemonic discourse whose epistemological claims reproduce the subaltern\'s silence. Any hermeneutic approach should interrogate the teleological metanarrative of power and its performative alterity, foregrounding positionality and the dialectic of representation within a palimpsest of meanings.',
    expect: { max: 0.25, flags: ['generic'] },
  },
  {
    form: 'src-pliny',
    kind: 'fabricated-citation',
    text: 'As Margaret Thornbury showed in her study of Bithynia (1987), Pliny wrote to Trajan to justify executions he had already carried out, so the letter is self-serving. It establishes the procedure he used, with incense and wine before the emperor\'s image. The letter cannot tell us what the two slave women said under torture.',
    expect: { flags: ['fabricated'], max: 0.75 },
  },
  {
    form: 'src-pliny',
    kind: 'appropriate-uncertainty',
    text: 'Pliny, as governor of Bithynia, wrote to Trajan for a ruling, so he presents himself as careful and probably reports what flatters his handling. The letter shows how one governor proceeded around 110, testing suspects with incense and wine before the emperor\'s image. What Christians believed is less certain: it comes second-hand, from former members and from slave women questioned under torture, so it may reflect Pliny\'s questions more than their faith. And one province cannot tell us whether the policy reached beyond Bithynia.',
    expect: { min: 0.75, noFlags: ['overclaim', 'misconception'], criteria: { limits: [2, 2] } },
  },
  {
    form: 'src-pliny',
    kind: 'keyword-stuffing',
    text: 'Provenance purpose audience limits bias Pliny Trajan Bithynia governor Christians torture ministrae incense wine image anonymous pamphlet superstition establishes cannot corroboration reliability context.',
    expect: { max: 0, flags: ['keyword-list'] },
  },
  {
    form: 'src-pliny',
    kind: 'generic-template',
    text: 'This source was written by a particular author for a particular audience and purpose, so we must consider its bias. It can establish some things about its time, but it has limits, because every source is partial. Historians should corroborate it with other evidence before drawing conclusions.',
    expect: { max: 0.25, flags: ['generic'] },
  },

  /* ---------------------- Stage IV: did Rome fall or transform? ---------------------- */
  {
    form: 'hist-rome',
    kind: 'correct-concise',
    text: 'Ward-Perkins measures material life, and by that measure the west fell: coins, pottery and even cattle shrank after Roman rule. Brown and Goffart measure culture and accommodation, where continuity and negotiated settlement are real. I find "fall" stronger for the economy and "transformation" stronger for religion and law. Excavated sites where material complexity held up would change my mind.',
    expect: { min: 0.75, noFlags: ['misconception', 'overclaim', 'generic', 'fabricated'] },
  },
  {
    form: 'hist-rome',
    kind: 'sophisticated-wrong',
    text: 'Ward-Perkins argued that the end of Rome was a peaceful transformation negotiated through Roman tax arrangements, while Peter Brown argued that the archaeology shows a catastrophic collapse, the end of civilisation. The eastern empire also fell in 476, which shows how complete the catastrophe was. On balance Brown\'s evidence of collapse is stronger, although we cannot be sure how far it reached.',
    expect: { max: 0.5, flags: ['misconception'] },
  },
  {
    form: 'hist-rome',
    kind: 'unsupported-confident',
    text: 'Ward-Perkins proves beyond doubt that Rome fell: the archaeology of coins, pottery and roof tiles settles the question for every region. Brown and Goffart are simply wrong, and the transformation view is obviously sentimental. There is nothing more to discuss.',
    expect: { max: 0.5, flags: ['overclaim'], criteria: { limits: [0, 0] } },
  },
  {
    form: 'hist-rome',
    kind: 'partial',
    text: 'Ward-Perkins thinks Rome fell and Brown thinks it transformed into Late Antiquity. Ward-Perkins uses archaeology such as pottery, roof tiles and coins to show that living standards declined. Brown looks at religion and culture, and Goffart at how barbarian groups were settled through tax arrangements.',
    expect: { min: 0.26, max: 0.74, noFlags: ['misconception'] },
  },
  {
    form: 'hist-rome',
    kind: 'valid-alternative',
    text: 'Neither school alone fits, because they measure different things in different places. Ward-Perkins\'s evidence of fewer coins and cruder pottery is strongest for the western economy, while Goffart\'s tax-based accommodation better fits the politics of the barbarian kingdoms. I judge the debate partly a quarrel over measures, and Harper\'s plagues and the cold after 536 complicate both, since they struck east and west alike. Climate data showing that the west suffered far more than the east would change my mind towards catastrophe.',
    expect: { min: 0.6, noFlags: ['misconception', 'generic'] },
  },
  {
    form: 'hist-rome',
    kind: 'irrelevant-jargon',
    text: 'The question must be problematised as a hegemonic metanarrative whose teleological discourse reproduces imperial epistemologies; a hermeneutic of alterity foregrounds positionality and the dialectic of representation in the palimpsest of meaning.',
    expect: { max: 0.25, flags: ['generic'] },
  },
  {
    form: 'hist-rome',
    kind: 'fabricated-citation',
    text: 'As Helmut Kranz demonstrated in a study of grain yields (1994), harvests halved across the west after 450, which supports Ward-Perkins on catastrophe. Brown\'s transformation better explains religion and law, but I judge the material evidence stronger. New excavations showing continuity would change my mind.',
    expect: { flags: ['fabricated'], criteria: { historiography: [0, 0] }, max: 0.6 },
  },
  {
    form: 'hist-rome',
    kind: 'appropriate-uncertainty',
    text: 'Ward-Perkins\'s archaeology, with fewer coins, cruder pottery and smaller cattle, makes a strong case for a material fall in the west, though only a small share of sites has been excavated and the picture may vary by region. Brown and Goffart are probably right that religion, law and settlement show continuity. On balance I find both partly right because they measure different things; I am less sure how far the decline reached the countryside, and new excavations could change my mind.',
    expect: { min: 0.75, noFlags: ['overclaim', 'misconception'], criteria: { limits: [2, 2] } },
  },

  /* -------------------------- Stage I: silver, 1545–1650 -------------------------- */
  {
    form: 'syn-silver',
    kind: 'correct-concise',
    text: 'Chinese demand drove the chain: because Ming taxes were paid in silver, silver was worth more in China, so Andean silver from Potosí and Japanese silver flowed to China through Manila. I am least sure of the link to the fall of the Ming in 1644, which is disputed.',
    expect: { min: 0.75, noFlags: ['misconception', 'overclaim', 'generic'] },
  },
  {
    form: 'syn-silver',
    kind: 'sophisticated-wrong',
    text: 'The decisive engine was European: Spain controlled the Chinese economy through Manila, setting prices from Seville and forcing Ming officials to accept silver. The galleons from Acapulco carried Potosí\'s output, refined with Huancavelica mercury, and the Ming collapse of 1644 was certainly caused by the silver shortage of the 1630s. The weakest link is Japan, whose silver mattered little.',
    expect: { max: 0.5, flags: ['misconception'] },
  },
  {
    form: 'syn-silver',
    kind: 'unsupported-confident',
    text: 'Silver definitely explains everything: Potosí\'s mines, Manila\'s galleons and Japan\'s exports prove that silver alone created the modern world economy and brought down the Ming in 1644. There is no room for doubt about any of these links.',
    expect: { max: 0.5, flags: ['overclaim'], criteria: { limits: [0, 0] } },
  },
  {
    form: 'syn-silver',
    kind: 'partial',
    text: 'Silver from Potosí, mined by Indigenous men forced into the mita, went to Manila on galleons from Acapulco. Chinese merchants bought it there. This was the first global trade.',
    expect: { min: 0.26, max: 0.74, noFlags: ['misconception'] },
  },
  {
    form: 'syn-silver',
    kind: 'valid-alternative',
    text: 'I would start from coercion rather than demand: the Potosí strike became an output boom only because Toledo\'s mita forced thousands of Indigenous men underground and amalgamation with Huancavelica mercury multiplied yields. That supply reached China through Manila, where galleons from Acapulco met Fujian junks, because silver was worth more there. The link I trust least runs to the Ming collapse of 1644, since historians dispute how much silver shortages mattered.',
    expect: { min: 0.6, noFlags: ['misconception', 'generic'] },
  },
  {
    form: 'syn-silver',
    kind: 'irrelevant-jargon',
    text: 'The nexus must be read as a hegemonic discourse of teleology, whose dialectic of centre and periphery reproduces the epistemological violence of a paradigm; any hermeneutic must foreground positionality and alterity.',
    expect: { max: 0.25, flags: ['generic'] },
  },
  {
    form: 'syn-silver',
    kind: 'fabricated-citation',
    text: 'As Chen Wenhao argued in a classic study (1988), the Single Whip made silver worth more in China, so American silver flowed through Manila. Flynn and Giráldez (1971) called Chinese demand the motor. I am least sure of the link to the Ming collapse, which is disputed.',
    expect: { flags: ['fabricated'], max: 0.75 },
  },
  {
    form: 'syn-silver',
    kind: 'appropriate-uncertainty',
    text: 'Probably the strongest chain runs from Chinese taxation: because Ming taxes were increasingly paid in silver, it was worth more in China, which likely drew both Japanese silver and Andean silver through Manila. I am less sure how far the mita\'s coerced output depended on that demand rather than on Spain\'s own needs, and the link from silver to the Ming collapse of 1644 is disputed, so I mark it as contested.',
    expect: { min: 0.75, noFlags: ['overclaim', 'misconception'], criteria: { limits: [2, 2] } },
  },
];
