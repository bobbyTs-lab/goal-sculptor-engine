/**
 * Citations shared across labs. Every entry is a real work with its first-publication year.
 * Keys are referenced by claims, facts and dilemmas; validate.ts checks they resolve.
 */
import type { LabCitation } from "./types";

const c = (
  key: string,
  author: string,
  work: string,
  year: number,
  extra: Partial<LabCitation> = {},
): LabCitation => ({ key, author, work, year, ...extra });

export const CITE = {
  harris1979: c(
    "harris1979",
    "Edward C. Harris",
    "Principles of Archaeological Stratigraphy",
    1979,
    { locator: "2nd edn 1989" },
  ),
  reimer2020: c(
    "reimer2020",
    "Paula J. Reimer et al.",
    "The IntCal20 Northern Hemisphere radiocarbon age calibration curve (0-55 cal kBP)",
    2020,
    {
      locator: "Radiocarbon 62(4): 725-757",
      doi: "10.1017/RDC.2020.41",
      licence: "CC BY 4.0",
    },
  ),
  hogg2020: c(
    "hogg2020",
    "Alan G. Hogg et al.",
    "SHCal20 Southern Hemisphere calibration, 0-55,000 years cal BP",
    2020,
    { locator: "Radiocarbon 62(4)", doi: "10.1017/RDC.2020.59" },
  ),
  bronkramsey2009: c(
    "bronkramsey2009",
    "Christopher Bronk Ramsey",
    "Bayesian analysis of radiocarbon dates",
    2009,
    { locator: "Radiocarbon 51: 337-360" },
  ),
  schiffer1986: c(
    "schiffer1986",
    "Michael B. Schiffer",
    'Radiocarbon dating and the "old wood" problem: the case of the Hohokam chronology',
    1986,
    {
      locator: "Journal of Archaeological Science 13: 13-30",
    },
  ),
  aitken1998: c(
    "aitken1998",
    "M. J. Aitken",
    "An Introduction to Optical Dating",
    1998,
  ),
  nelson2015: c(
    "nelson2015",
    "Michelle S. Nelson et al.",
    "User guide for luminescence sampling in archaeological and geological contexts",
    2015,
    {
      locator: "Advances in Archaeological Practice 3(2): 166",
    },
  ),
  orton1993: c(
    "orton1993",
    "Clive Orton, Paul Tyers and Alan Vince",
    "Pottery in Archaeology",
    1993,
  ),
  brodie2005: c(
    "brodie2005",
    "Neil Brodie and Colin Renfrew",
    "Looting and the world's archaeological heritage: the inadequate response",
    2005,
    {
      locator: "Annual Review of Anthropology 34: 343-361",
    },
  ),
  icomos1990: c(
    "icomos1990",
    "ICOMOS",
    "Charter for the Protection and Management of the Archaeological Heritage",
    1990,
    { locator: "adopted at Lausanne" },
  ),
  // Simulations and data
  allen2001: c(
    "allen2001",
    "Robert C. Allen",
    "The great divergence in European wages and prices from the Middle Ages to the First World War",
    2001,
    {
      locator: "Explorations in Economic History 38: 411-447",
    },
  ),
  allen2009: c(
    "allen2009",
    "Robert C. Allen",
    "The British Industrial Revolution in Global Perspective",
    2009,
  ),
  allen2019: c(
    "allen2019",
    "Robert C. Allen",
    "Spinning their wheels: a reply to Jane Humphries and Benjamin Schneider",
    2019,
    { locator: "Economic History Review 73: 1128-1136" },
  ),
  mokyr2009: c(
    "mokyr2009",
    "Joel Mokyr",
    "The Enlightened Economy: An Economic History of Britain 1700-1850",
    2009,
  ),
  clark2012: c(
    "clark2012",
    "Gregory Clark",
    "A review essay on The Enlightened Economy: An Economic History of Britain 1700-1850 by Joel Mokyr",
    2012,
    {
      locator: "Journal of Economic Literature 50(1)",
    },
  ),
  pomeranz2000: c(
    "pomeranz2000",
    "Kenneth Pomeranz",
    "The Great Divergence: China, Europe, and the Making of the Modern World Economy",
    2000,
  ),
  huang2002: c(
    "huang2002",
    "Philip C. C. Huang",
    "Development or involution in eighteenth-century Britain and China? A review of Kenneth Pomeranz's The Great Divergence",
    2002,
    {
      locator: "Journal of Asian Studies 61",
    },
  ),
  broadberry2018: c(
    "broadberry2018",
    "Stephen Broadberry, Hanhui Guan and David Daokui Li",
    "China, Europe and the Great Divergence: a study in historical national accounting, 980-1850",
    2018,
    {
      locator: "Journal of Economic History 78(4): 955-1000",
    },
  ),
  broadberry2015: c(
    "broadberry2015",
    "Stephen Broadberry, Bruce Campbell, Alexander Klein, Mark Overton and Bas van Leeuwen",
    "British Economic Growth, 1270-1870",
    2015,
  ),
  mpd2020: c(
    "mpd2020",
    "Jutta Bolt and Jan Luiten van Zanden",
    "Maddison style estimates of the evolution of the world economy. A new 2020 update (Maddison Project Database, version 2020)",
    2020,
    {
      licence: "CC BY 4.0",
      locator:
        "Groningen Growth and Development Centre; CSV via Our World in Data (owid-datasets)",
    },
  ),
  garnsey1988: c(
    "garnsey1988",
    "Peter Garnsey",
    "Famine and Food Supply in the Graeco-Roman World: Responses to Risk and Crisis",
    1988,
  ),
  erdkamp2005: c(
    "erdkamp2005",
    "Paul Erdkamp",
    "The Grain Market in the Roman Empire: A Social, Political and Economic Study",
    2005,
  ),
  swann1950: c(
    "swann1950",
    "Nancy Lee Swann (trans.)",
    "Food and Money in Ancient China: the earliest economic history of China to A.D. 25 (Han shu 24, with related texts)",
    1950,
  ),
  will1991: c(
    "will1991",
    "Pierre-Etienne Will and R. Bin Wong, with James Lee",
    "Nourish the People: The State Civilian Granary System in China, 1650-1850",
    1991,
  ),
  brenner1976: c(
    "brenner1976",
    "Robert Brenner",
    "Agrarian class structure and economic development in pre-industrial Europe",
    1976,
    { locator: "Past and Present 70" },
  ),
  aston1985: c(
    "aston1985",
    "T. H. Aston and C. H. E. Philpin (eds)",
    "The Brenner Debate: Agrarian Class Structure and Economic Development in Pre-Industrial Europe",
    1985,
  ),
  pamuk2007: c(
    "pamuk2007",
    "Şevket Pamuk",
    "The Black Death and the origins of the 'Great Divergence' across Europe, 1300-1600",
    2007,
    {
      locator: "European Review of Economic History 11(3): 289-317",
    },
  ),
  pamuk2014: c(
    "pamuk2014",
    "Şevket Pamuk and Maya Shatzmiller",
    "Plagues, wages, and economic change in the Islamic Middle East, 700-1500",
    2014,
    {
      locator: "Journal of Economic History 74: 196-229",
    },
  ),
  clark2005: c(
    "clark2005",
    "Gregory Clark",
    "The condition of the working class in England, 1209-2004",
    2005,
    { locator: "Journal of Political Economy 113: 1307-1340" },
  ),
  humphries2019: c(
    "humphries2019",
    "Jane Humphries and Jacob Weisdorf",
    "Unreal wages? Real income and economic growth in England, 1260-1850",
    2019,
    {
      locator: "Economic Journal 129: 2867-2887",
    },
  ),
  phelpsbrown1956: c(
    "phelpsbrown1956",
    "E. H. Phelps Brown and Sheila V. Hopkins",
    "Seven centuries of the prices of consumables, compared with builders' wage-rates",
    1956,
    {
      locator: "Economica 23",
    },
  ),
  hamilton1934: c(
    "hamilton1934",
    "Earl J. Hamilton",
    "American Treasure and the Price Revolution in Spain, 1501-1650",
    1934,
  ),
  goldstone1984: c(
    "goldstone1984",
    "Jack A. Goldstone",
    "Urbanization and inflation: lessons from the English price revolution of the sixteenth and seventeenth centuries",
    1984,
    {
      locator: "American Journal of Sociology 89: 1122-1160",
    },
  ),
  parker1992: c(
    "parker1992",
    "A. J. Parker",
    "Ancient Shipwrecks of the Mediterranean and the Roman Provinces",
    1992,
    { locator: "BAR International Series 580" },
  ),
  wilson2009: c(
    "wilson2009",
    "Andrew Wilson",
    "Approaches to quantifying Roman trade",
    2009,
    {
      locator:
        "in A. Bowman and A. Wilson (eds), Quantifying the Roman Economy: Methods and Problems, ch. 9",
    },
  ),
  mcconnell2018: c(
    "mcconnell2018",
    "Joseph R. McConnell et al.",
    "Lead pollution recorded in Greenland ice indicates European emissions tracked plagues, wars, and imperial expansion during antiquity",
    2018,
    {
      locator: "PNAS 115: 5726-5731",
    },
  ),
} satisfies Record<string, LabCitation>;

export type CiteKey = keyof typeof CITE;

export function cites(...keys: CiteKey[]): LabCitation[] {
  return keys.map((k) => CITE[k]);
}
