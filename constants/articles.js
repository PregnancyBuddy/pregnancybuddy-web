import { colors } from './theme';

const KG = 'Kind en Gezin';
const GW = 'Gezondheid en Wetenschap';

// Een tik op een kaart opent het artikel op de website van de bron.
// Artikel toevoegen? Zet hier een regel bij met de juiste link.
export const ARTICLES = [
  {
    tag: 'Eerste trimester',
    t: 'Misselijk in het begin: wat helpt echt?',
    d: 'Praktische tips tegen ongemakken en kwaaltjes tijdens je zwangerschap.',
    source: KG,
    url: 'https://www.kindengezin.be/nl/thema/zwangerschap-en-geboorte/zwangerschap/ongemakken-en-kwaaltjes',
    bg: colors.lilac,
    color: colors.purpleText,
  },
  {
    tag: 'Ouderschap',
    t: 'Ouder worden: twijfelen mag',
    d: 'Waarom gemengde gevoelens er gewoon bij horen, en wanneer je hulp zoekt.',
    source: KG,
    url: 'https://www.kindengezin.be/nl/thema/gezinsleven/mijn-nieuwe-rol-als-ouder/uitdagingen-en-veranderingen-als-ouder',
    bg: colors.pinkBg,
    color: '#8A3561',
  },
  {
    tag: 'Na de bevalling',
    t: 'Borstvoeding: tips voor een goede start',
    d: 'Aanleggen, pijn of stuwing, en waar je hulp vindt.',
    source: GW,
    url: 'https://www.gezondheidenwetenschap.be/richtlijnen/borstvoeding',
    bg: colors.mint,
    color: '#2E5F53',
  },
  {
    tag: 'Zwanger worden',
    t: 'Zwanger worden lukt niet meteen',
    d: 'Over vruchtbaarheidsproblemen, onderzoeken en behandelingen.',
    source: GW,
    url: 'https://www.gezondheidenwetenschap.be/richtlijnen/vruchtbaarheidsproblemen-fertiliteitsproblemen',
    bg: colors.blue,
    color: '#334A66',
  },
  {
    tag: 'Bevalling',
    t: 'Klaar voor de bevalling: je checklist',
    d: 'Wat je per trimester regelt, van je zorg tot je papieren (pdf).',
    source: KG,
    url: 'https://www.kindengezin.be/sites/default/files/2021-05/Checklist%20zwangerschap%20en%20geboorte.pdf',
    bg: '#F7E7D4',
    color: '#7A4A1E',
  },
  {
    tag: 'Welzijn',
    t: 'Postpartumdepressie herkennen',
    d: 'De signalen, en waar je terechtkunt voor hulp.',
    source: GW,
    url: 'https://www.gezondheidenwetenschap.be/richtlijnen/depressie-of-psychose-na-de-bevalling',
    bg: colors.lilac,
    color: colors.purpleText,
  },
];
