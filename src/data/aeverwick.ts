/**
 * ============================================================================
 * LITERARY UNIVERSE OF ÆVERWICK & HOUSE OF THORNROSE
 * BRAND: DIWAN BY DAANISH · MANUSCRIPT: A CURSE IN 1575 – THE LEAL EFFECT
 * ============================================================================
 * An immersive, logically consistent fictional alternate history grounded
 * in sixteenth-century British maritime, legal, and political realities.
 * All historical documents, charters, and chronicles are fictional literary artifacts.
 */

import celestinePortrait from '../assets/images/princess_celestine_portrait_1792398312337.jpg';
import everhartPortrait from '../assets/images/knight_everhart_portrait_1792398679984.jpg';

export interface Monarch {
  id: string;
  name: string;
  regnalTitle: string;
  reignStart: number;
  reignEnd: number;
  epithet: string;
  consort: string;
  issue: string[];
  keyEvents: string[];
  successionLawNotes: string;
  heraldicNote: string;
  biography: string;
  signetDescription: string;
}

export interface Artifact {
  id: string;
  catalogNumber: string;
  title: string;
  fictionalDate: string;
  author: string;
  category: 'Charter' | 'Epistle' | 'Chronicle' | 'Map' | 'Ledger' | 'Decree' | 'Seal';
  physicalAppearance: string;
  historicalContext: string;
  transcribedText: string;
  transcribedExcerpt: string;
  translationOrNotes: string;
  evidenceSummary: string;
  contradictions: string;
  crossReferences: string[];
  roleInMystery: string;
  isFictionalDisclaimer: string;
}

export interface TimelineEvent {
  year: number;
  dateString: string;
  era: 'Foundation' | 'High Medieval' | 'Dynastic Wars' | 'The Tudor Era' | 'The 1575 Crisis' | 'Erasure & Modern';
  title: string;
  location: string;
  description: string;
  significance: string;
  relatedArtifactId?: string;
  relatedMonarchId?: string;
}

export interface RealmRegion {
  id: string;
  name: string;
  type: 'Fortress' | 'Capital' | 'Harbor' | 'Ancient Forest' | 'Religious Abbey' | 'Ruins' | 'Watchtower' | 'Waterway';
  coordinates: { x: number; y: number }; // Percentage on map canvas
  significance: string;
  description: string;
  historicalEvents: string[];
  garrisonOrInhabitants: string;
  strategicValue: string;
}

export interface FallTheory {
  id: string;
  title: string;
  proponent: string;
  category: 'Political Erasure' | 'Forged Succession' | 'Household Betrayal' | 'The Leal Curse';
  summary: string;
  supportingEvidence: string[];
  counterArguments: string[];
  plausibilityScore: number; // 1-100
  philosophicalConnection: string;
}

export interface UnresolvedCase {
  id: string;
  caseNumber: string;
  title: string;
  status: 'Open Archival Inquiry' | 'Contradictory Accounts' | 'Unrecovered Relic';
  synopsis: string;
  dossierClues: string[];
  primarySuspectsOrActors: string[];
  theories: { name: string; votes: number; detail: string }[];
}

export const KINGDOM_IDENTITY = {
  name: 'Æverwick',
  pronunciation: 'Ay-ver-wick (/ˈeɪ.vər.wɪk/)',
  descriptor: 'The Lost Island Kingdom of the English Channel',
  alternateNames: ['Aeverwicum', 'Insula Spinarum', 'The Isle of the Blackthorn'],
  location: 'A rugged island in the western English Channel, south of Dorset and west of the Channel Islands',
  coordinatesApprox: "49°58'N, 2°44'W",
  formerCapital: 'Everwold',
  royalFortress: 'Blackthorn Keep',
  principalHarbor: 'Greyhaven',
  ancientWoodland: 'The Lealwood',
  religiousCenter: 'The Abbey of Lealwood',
  royalDynasty: 'House of Thornrose',
  foundingYear: 1189,
  fallYear: 1575,
  dissolutionPeriod: '1576–1585',
  motto: 'What the tide conceals, time shall inherit.',
  mottoLatin: 'Quod aestus occultat, tempus hereditabit.',
  royalEmblemDescription: 'A black thorn branch crossing a silver crown above three waves.',
  aestheticDescription: 'Dark medieval Britain, Tudor-era historical realism, gothic romance, antique parchment, black ink, silver heraldry, misty coastlines, ruined abbeys, and candlelit archives.',
  institutions: [
    {
      name: 'The Crown',
      role: 'Monarch & Fountain of Royal Justice',
      summary: 'Exercise of sovereign authority, supreme maritime admiralty, and ultimate arbiter of the Blackthorn Oath.',
    },
    {
      name: 'The Council of Nine',
      role: 'Noble, Clerical & Juridical Advisory Oligarchy',
      summary: 'Consisting of four hereditary barons, three senior sea-captains, the Abbot of Lealwood, and the Lord Chancellor of the Royal Chancery.',
    },
    {
      name: 'The Royal Chancery',
      role: 'Official Archives, Treaties, and Succession Rolls',
      summary: 'Custodians of the Great White Ledger and dynastic seals. Center of the catastrophic fire of November 1575.',
    },
    {
      name: 'The Merchant Guild of Greyhaven',
      role: 'Maritime Finance, Harbor Duties, and Wool-Wine Tolls',
      summary: 'Maintained independent commercial pacts with Antwerp, Rouen, and Southampton, bankrolling the fleet that kept foreign navies at bay.',
    },
    {
      name: 'The Abbey of Lealwood',
      role: 'Cistercian Sanctuary & Scriptorium',
      summary: 'Preserved the centuries-old Ash Chronicles and burial vaults of the Thornrose kings, cloistered beneath primeval yews and oaks.',
    },
  ],
};

export const MONARCHS_TIMELINE: Monarch[] = [
  {
    id: 'aldric-i',
    name: 'Aldric I Thornrose',
    regnalTitle: 'King Aldric I, The Sea-Warden',
    reignStart: 1189,
    reignEnd: 1218,
    epithet: 'The Founder',
    consort: 'Lady Isolda of Greyhaven',
    issue: ['Oswin I', 'Eleanor of the Mere'],
    keyEvents: [
      'Crowned at Everwold on Michaelmas 1189 following the Channel Sovereignty Compact.',
      'Granted the Charter of Greyhaven, establishing defensive beacon-tolls.',
      'Constructed the First Timber Bastion above the Western Cliffs.',
    ],
    successionLawNotes: 'Established the Primogeniture of the Thornrose Bloodline with consent of the Harbor Guild.',
    heraldicNote: 'First raised the Black Thorn branch across the silver band.',
    biography: 'Aldric was a Norman-Breton sea-captain of royal lineage who established autonomous control of the island during the third crusade, securing recognition through naval defense against Channel raiders.',
    signetDescription: 'Single coiled thorn surrounding a medieval longship.',
  },
  {
    id: 'oswin-i',
    name: 'Oswin I Thornrose',
    regnalTitle: 'King Oswin I, The Harbor-Lord',
    reignStart: 1218,
    reignEnd: 1256,
    epithet: 'The Maritime Sovereign',
    consort: 'Princess Sybilla of Poitou',
    issue: ['Maerwynn I', 'Godfrey the Unyielding'],
    keyEvents: [
      'Enacted the Great Harbor Charter of 1218, formalizing maritime customs.',
      'Defeated the Flemish privateer fleet in the Battle of the Shallows (1234).',
      'Endowed the Abbey of Lealwood with scriptorium lands.',
    ],
    successionLawNotes: 'Confirmed equal inheritance for daughters in the absence of surviving male issue (The Edict of Lealwood).',
    heraldicNote: 'Added the three crested silver waves beneath the crown.',
    biography: 'Oswin transformed Æverwick from an armed anchorage into a flourishing maritime entrepôt, negotiating safe-conduct treaties with Henry III of England and Louis IX of France.',
    signetDescription: 'Crown hovering over three parallel wave crests.',
  },
  {
    id: 'maerwynn-i',
    name: 'Maerwynn I Thornrose',
    regnalTitle: 'Queen Maerwynn I, The Sovereign Jurist',
    reignStart: 1256,
    reignEnd: 1294,
    epithet: 'The Law-Giver',
    consort: 'Prince Alan of Brittany (Consort only, without crown)',
    issue: ['Edmund I', 'Beatrice of the High Solars'],
    keyEvents: [
      'Drafted the Corpus Æverwici (The Island Law Codex), regulating maritime salvage.',
      'Withstood the Barons’ Wars by maintaining strict neutrality in Channel affairs.',
      'Founded the Royal Chancery at Everwold to hold duplicate charters.',
    ],
    successionLawNotes: 'Firmly repelled attempts by continental nobles to alienate Æverwick lands through foreign marriage.',
    heraldicNote: 'Intertwined the thorn branch directly through the circlet of the silver crown.',
    biography: 'One of the most astute rulers in western Europe, Maerwynn ruled in her own right for 38 years, solidifying the independence of the Council of Nine while expanding the navy.',
    signetDescription: 'A balanced set of scales entwined with rose briars.',
  },
  {
    id: 'edmund-i',
    name: 'Edmund I Thornrose',
    regnalTitle: 'King Edmund I, The Fortifier',
    reignStart: 1294,
    reignEnd: 1339,
    epithet: 'The Builder of Keeps',
    consort: 'Lady Genevieve of Dorset',
    issue: ['Richard I', 'Julian the Chronicler', 'Lady Clara'],
    keyEvents: [
      'Broke ground on Blackthorn Keep in 1339 after coastal erosion endangered Everwold.',
      'Constructed the Deep Basin at Greyhaven with granite sea-walls.',
      'Maintained delicate balance during early Gascon disputes between England and France.',
    ],
    successionLawNotes: 'Codified the Blackthorn Oath of chivalric allegiance sworn directly to the reigning sovereign.',
    heraldicNote: 'Darkened the field of the royal standard to midnight obsidian.',
    biography: 'Recognizing that sea-storms were chewing away the ancient earthen bluffs of Everwold, Edmund began the immense 40-year task of moving the administrative fortress to the towering granite promontory of Blackthorn Keep.',
    signetDescription: 'A five-turreted granite keep surmounted by a thorn branch.',
  },
  {
    id: 'richard-i',
    name: 'Richard I Thornrose',
    regnalTitle: 'King Richard I, The Iron-Grasp',
    reignStart: 1339,
    reignEnd: 1391,
    epithet: 'The Stern',
    consort: 'Duchess Marguerite of Valois-Alençon',
    issue: ['Edmund II', 'Lord Thomas of the Western Shoals'],
    keyEvents: [
      'Completed the massive granite curtain walls of Blackthorn Keep (1352).',
      'The Black Death reached Greyhaven in 1349; isolated the island via strict harbor quarantine.',
      'Neutralized attempts by Edward III of England to annex Æverwick anchorage for the Hundred Years War.',
    ],
    successionLawNotes: 'Introduced the Council of Nine Confirmation requirement for contested royal testaments.',
    heraldicNote: 'Added the silver longsword behind the crossed branch.',
    biography: 'Richard ruled during fifty turbulent years of plague and warfare across Europe. His ruthlessly administered quarantines and defensive fortifications ensured Æverwick survived intact.',
    signetDescription: 'An armored gauntlet clasping a thorn wreath.',
  },
  {
    id: 'edmund-ii',
    name: 'Edmund II Thornrose',
    regnalTitle: 'King Edmund II, The Recluse',
    reignStart: 1391,
    reignEnd: 1440,
    epithet: 'The Scholar-King',
    consort: 'Lady Rosamund Greycliff',
    issue: ['Aldric II', 'Princess Catherine of Lealwood'],
    keyEvents: [
      'Endowed the illuminated library of the Royal Chancery with over 400 Greek and Latin codices.',
      'Signed the Perpetual Commercial Amity with the Hanseatic League and Southampton (1415).',
      'Withdrew royal court permanently from decaying Everwold to Blackthorn Keep.',
    ],
    successionLawNotes: 'Reaffirmed the indivisibility of the Crown lands.',
    heraldicNote: 'Refined the silver crown to include five fleur-pointed briars.',
    biography: 'Gentle and introspective, Edmund II was a patron of poetry, astronomy, and herbal medicine. During his reign, the island became a haven for scholars fleeing mainland conflicts.',
    signetDescription: 'An open manuscript with a quill resting in a thorn branch.',
  },
  {
    id: 'aldric-ii',
    name: 'Aldric II Thornrose',
    regnalTitle: 'King Aldric II, The Resilient',
    reignStart: 1440,
    reignEnd: 1492,
    epithet: 'The Contested',
    consort: 'Lady Eleanor Morholt of Greyhaven',
    issue: ['Edmund III', 'Lord Valerian (Died at Sea 1478)'],
    keyEvents: [
      'Suppressed the Great Baronial Revolt of 1458 led by dissident northern lords seeking English annexation.',
      'Rebuilt Greyhaven harbor after the great winter gale of 1471.',
      'Reformed the Merchant Guild to counter growing Tudor customs pressure.',
    ],
    successionLawNotes: 'Restructured the Council of Nine to prevent foreign-bribed peers from holding veto power.',
    heraldicNote: 'Enclosed the royal shield within a double silver bordure.',
    biography: 'Aldric spent his 52-year reign navigating the treacherous crosswinds of the English Wars of the Roses, skilfully avoiding taking sides while putting down internal noble intrigues.',
    signetDescription: 'A stag crowned with thorns standing against incoming waves.',
  },
  {
    id: 'edmund-iii',
    name: 'Edmund III Thornrose',
    regnalTitle: 'King Edmund III, The Last Sovereign',
    reignStart: 1492,
    reignEnd: 1575,
    epithet: 'The Venerable / The Ill-Fated',
    consort: 'Queen Mathilda of Brittany (d. 1555)',
    issue: ['Princess Celestine Thornrose (b. 1553)', 'Prince Henry (Died in Infancy 1554)'],
    keyEvents: [
      'Reigned for an astonishing 83 years from early youth to extreme old age (died at age 94 in October 1575).',
      'Defended Æverwick against Henry VIII’s coastal fortification drives.',
      'Maintained secret correspondence with Elizabeth I while safeguarding the Abbey of Lealwood.',
      'Died without a living male heir on October 14, 1575, triggering the catastrophic succession crisis.',
    ],
    successionLawNotes: 'His secret Last Testament designating Princess Celestine as Sole Sovereign was allegedly incinerated in the Chancery Fire of November 1575.',
    heraldicNote: 'The final monarch to seal decrees with the Blackthorn Signet.',
    biography: 'Edmund III was beloved by the common islanders for decades of uninterrupted peace and harbor prosperity. As his faculties faded in his nineties, rival factions on the Council of Nine secretly conspired with Elizabethan ministers in London, paving the way for the dissolution of 1575.',
    signetDescription: 'The Great Seal of Æverwick: Thorn branch crossing the silver crown above three waves.',
  },
];

export const MAIN_CHARACTERS = {
  celestine: {
    id: 'princess-celestine-thornrose',
    name: 'Princess Celestine Thornrose',
    title: 'Heiress Presumptive of Æverwick & Lady of Blackthorn Keep',
    ageIn1575: 22,
    role: 'The Contested Heiress',
    portraitUrl: celestinePortrait,
    appearance: 'Tall, composed, with dark chestnut hair woven with silver thread and deep, observant amber-brown eyes. Known for wearing high-collared gowns of deep burgundy velvet lined with ermine and gold-embroidered thorn motifs.',
    personality: 'Intellectually formidable, politically realistic, stoic, and fiercely protective of her people. She was educated in Latin, French, maritime law, and statecraft. She holds court with royal dignity even as the Council of Nine maneuvers around her.',
    motivation: 'To preserve the sovereignty of Æverwick, protect the common merchants and fishermen from English subjugation, and vindicate her father’s true will.',
    relationshipWithEverhart: 'She relies on Sir D. Everhart as the captain of her inner guard and respects his martial brilliance and incorruptible honor. However, she remains initially unaware of the sheer depth and agony of his unspoken romantic devotion, treating him as her steadfast protector until the final tragedy unfolds.',
    heraldicEmblem: 'A silver briar-rose blooming upon a field of crimson velvet surrounded by nine stars.',
    characterArc: 'From a poised princess confident in legal right and bloodline, to a beleaguered sovereign surrounded by traitors, discovering that the highest forms of loyalty may demand the ultimate sacrifice.',
    historicalFate: 'Unrecorded in English official records after November 1575. Conflicting accounts suggest she either vanished into the misty reaches of Lealwood, was secretly escorted to Brittany by Everhart, or drowned when the royal barque foundered during the November storm.',
  },
  everhart: {
    id: 'sir-d-everhart',
    name: 'Sir D. Everhart',
    title: 'Knight of the Blackthorn Oath & Captain of the Inner Ward',
    ageIn1575: 29,
    role: 'The Silent Knight & Chronicler',
    portraitUrl: everhartPortrait,
    appearance: 'Broad-shouldered, weather-hardened knight with dark hair and steady, melancholic gray eyes. He wears fluted blackened plate armor inlaid with silver filigree and a dark cloak lined with briar thorns.',
    personality: 'Unbendingly honorable, disciplined, introspective, and profoundly poetic. Bound by his sacred oath, he carries an unbearable emotional weight in absolute silence.',
    motivation: 'To shield Celestine with his life, uncover the treasonous plot inside the Royal Chancery, and preserve the truth of their love and kingdom in parchment.',
    relationshipWithCelestine: 'He has loved Celestine since her fifteenth summer, when she laid a sprig of wild rose upon his battle-shield. He knows his station and oath forbid speaking his desire; he channels his love into solitary midnight vigils, secret confessions, and unwavering physical defense.',
    heraldicEmblem: 'A downward-pointing silver broadsword entwined with black brambles upon an obsidian shield.',
    characterArc: 'Everhart discovers the forged succession roll in the Chancery and realizes the Council is selling the kingdom to England. His loyalty to Celestine forces him to break the very peace he was sworn to uphold, illustrating the fatal paradox of "The Leal Effect".',
    historicalFate: 'Keeper of the secret confessions of 1575. Believed to have fought a desperate last stand at the Water Gate of Blackthorn Keep during the night of the fire, disappearing into legend.',
  },
  voss: {
    id: 'chancellor-vaelric-voss',
    name: 'Chancellor Vaelric Voss',
    title: 'Chancellor of Æverwick',
    ageIn1575: 25,
    role: 'The Royal Chancellor & Warrior-Statesman',
    portraitUrl: `${import.meta.env.BASE_URL}assets/aistudio/image_d92e87e7.png`,
    knownFor:
      'Unwavering loyalty to the Throne, exceptional archery, masterful horsemanship, and formidable battlefield experience.',
    background:
      "Vaelric trained among the finest warriors of Æverwick and distinguished himself as an exceptional soldier. Through a friend's connections, he also received military training from Arab warriors, broadening his combat knowledge and discipline. At seventeen, he entered battle alongside King Edmund III. He has remained a seasoned warrior through eight years of warfare and military service.",
    personality:
      'Vaelric is disciplined, ambitious, ruthless, calculating, and formidable. He is neither particularly kind nor generous. His loyalty belongs to the Throne itself, not necessarily the king who occupies it. He believes the crown must endure above all else. Beneath his unwavering service lies a dangerous ambition: he secretly envisions himself one day sitting upon the Silver Throne.',
    appearance:
      'Tall, commanding, and perpetually watchful, clad in high-collared black chancellor’s velvet with antique gold bullion embroidery and dark leather arm-guards. He carries an archer’s calloused grip, horseman’s posture, and cold, calculating dark eyes.',
    motivation:
      'To ensure the supreme survival and power of the Throne of Æverwick above all factions, walking the razor’s edge of sovereign statecraft while harbouring his secret, dangerous ambition to one day sit upon the Silver Throne.',
    heraldicEmblem:
      'A silver recurve bow crossed with an antique quill upon an obsidian and gold quarterly shield.',
    relationshipWithCelestine:
      'Complex and shrouded in guarded silence. While acknowledging her legal bloodline, his allegiance is pledged to the perpetual institution of the Throne rather than any individual heir.',
    relationshipWithEverhart:
      'An intense, unspoken rivalry between two master warriors with opposing creeds: Everhart guided by selfless chivalric silence, and Voss driven by tactical pragmatism, ruthless ambition, and iron discipline.',
    historicalFate:
      'A deep and deliberately unrevealed mystery. Whether Chancellor Voss sought to safeguard the Crown from foreign annexation, claim the Silver Throne for himself, or steer the kingdom through an impossible succession crisis remains shrouded in silence until the official release of the book.',
  },
  // Alias for backward compatibility
  get vane() {
    return this.voss;
  },
  jerome: {
    id: 'abbot-jerome',
    name: 'Abbot Jerome of Lealwood',
    title: 'Prior of St. Dunstan-in-the-Wood & Custodian of the Ash Annals',
    ageIn1575: 71,
    role: 'The Chronicler of the End',
    appearance: 'Frail, white-bearded monk with ink-stained fingers and habit of unbleached wool.',
    motivation: 'To protect the ancient spiritual relics and honest chronicles of the Thornrose kings before the English royal commissioners seized the spiritual lands.',
    fate: 'Buried the Ash Chronicle beneath the roots of the Great Yew before the Abbey was dissolved in 1576.',
  },
};

export const ROYAL_ARCHIVES: Artifact[] = [
  {
    id: 'arch-a001',
    catalogNumber: 'ARCHIVE A-001',
    title: 'The Founding Charter of Æverwick (Carta Fundationis)',
    fictionalDate: 'Michaelmas, 1189 Anno Domini',
    author: 'Aldric I Thornrose & Notary Bernard of Everwold',
    category: 'Charter',
    physicalAppearance: 'Thick calfskin vellum, yellowed with age, bearing the heavy dark green beeswax seal of King Aldric I affixed with twisted silk cords. Traces of sea-salt dampness along the lower deckle.',
    historicalContext: 'Issued immediately following the death of Henry II of England and the coronation of Richard I (the Lionheart), granting sovereign status to the island community in return for guarding the western Channel approaches against piracy.',
    transcribedText: `In nomine Sanctae et Individuae Trinitatis. Notum sit omnibus tam praesentibus quam futuris, quod ego Aldricus de Spina Rosa, Dei gratia Dominus Insulae Æverwici, statuo et confirmo jura portus, telonei et justitiae in perpetuum...`,
    transcribedExcerpt: '“Let it be known to all present and to come, that I, Aldric of the Thornrose, by God’s grace Lord of the Isle of Æverwick, establish and confirm the rights of harbor, toll, and royal justice forever. What the tide conceals, time shall inherit.”',
    translationOrNotes: 'Latin text with early Norman-French legal marginalia. Contains the first recorded usage of the kingdom’s official motto.',
    evidenceSummary: 'Confirms the sovereign right of harbor tolls, naval independence, and the hereditary right of House of Thornrose.',
    contradictions: 'English Crown rolls in London make no explicit mention of this grant, treating Æverwick in later centuries merely as an “unregulated offshore islet of the bailiwick of Guernsey.”',
    crossReferences: ['arch-a014', 'arch-d011'],
    roleInMystery: 'Establishes the foundational legitimacy of the kingdom which the 1575 conspirators sought to deliberately suppress.',
    isFictionalDisclaimer: 'This document is a work of fiction created for the literary universe of Diwan by Daanish.',
  },
  {
    id: 'arch-a014',
    catalogNumber: 'ARCHIVE A-014',
    title: 'The Great Roll of the Thornrose Bloodline',
    fictionalDate: 'Anno Domini 1492 (with later additions to 1574)',
    author: 'Royal Herald Roger of the Blackthorn',
    category: 'Charter',
    physicalAppearance: 'A continuous scroll of illuminated sheepskin parchment, 3.4 meters in length, with hand-painted heraldic shields in vermilion, lamp-black, and silver leaf.',
    historicalContext: 'Commissioned upon the coronation of Edmund III to establish the unbroken legitimacy of the eight monarchs since 1189.',
    transcribedText: `Stemmata Illustrissimae Domus Thornrosae ab anno MCXXCIX... Aldricus Primus, Oswinus, Maerwynn Domina, Edmundus Fabricator, Ricardus Ferreus, Edmundus Mansuetus, Aldricus Rebellium Victor, et Edmundus Tertius Rex Noster...`,
    transcribedExcerpt: '“From Aldric who broke the salt-waves, to Edmund the Third who now holds the golden rod: never has a foreign foot set ruler’s claim upon the soil of Everwold.”',
    translationOrNotes: 'Marginal notes in faded Tudor ink beside Princess Celestine’s name show a scratched-out word in Latin: “Haeres Legitima” (Legitimate Heir), over which the word “Spuria” was clumsily forged in 1575.',
    evidenceSummary: 'Proves Princess Celestine was universally acknowledged as heir presumptive until the final months of 1575.',
    contradictions: 'The alteration of the succession title is written in different ink with a different quill angle, exposing the Chancery conspiracy.',
    crossReferences: ['arch-a001', 'arch-b075', 'arch-c003'],
    roleInMystery: 'Provides the physical proof of document tampering that Sir D. Everhart discovered in the Royal Chancery archives.',
    isFictionalDisclaimer: 'This artifact is a fictional literary device created for the world of A Curse in 1575 – The Leal Effect.',
  },
  {
    id: 'arch-b075',
    catalogNumber: 'ARCHIVE B-075',
    title: 'The Everhart Letter to the Council of Nine',
    fictionalDate: 'The 28th Day of October, 1575',
    author: 'Sir D. Everhart, Knight of the Blackthorn Oath',
    category: 'Epistle',
    physicalAppearance: 'Crisp watermarked rag paper, sealed with cracked bronze wax bearing the device of a downward sword. Singed along the right margin.',
    historicalContext: 'Written less than two weeks after the death of King Edmund III, challenging the Council of Nine and the Chancery during the bitter deadlock over the royal succession testaments.',
    transcribedText: `My Lords of the Nine: You sit in judgment upon a sovereign bloodline while fear and foreign ambition cloud your deliberations. The testament examined yesterday bearing the seal of the broken hand is not the decree I witnessed at the King’s bedside...`,
    transcribedExcerpt: '“You question my fealty, yet I tell you this: the true curse of Æverwick is not in the stars, but in the hesitation that compromises an ancient throne. I will hold the keep until the tides take me.”',
    translationOrNotes: 'Written in impassioned Elizabethan English. Everhart appeals directly to the ancient Blackthorn Oath.',
    evidenceSummary: 'Identifies the existence of conflicting accounts and rival wills surrounding King Edmund III’s final hours.',
    contradictions: 'The Council of Nine and Chancery dismissed Everhart’s claims, asserting that the royal guard had exceeded its constitutional authority.',
    crossReferences: ['arch-a014', 'arch-g103'],
    roleInMystery: 'A key piece of evidence in the 1575 succession crisis, marking Everhart’s defiance.',
    isFictionalDisclaimer: 'Fictional archival letter for the poetic narrative of Diwan by Daanish.',
  },
  {
    id: 'arch-c003',
    catalogNumber: 'ARCHIVE C-003',
    title: 'The Ash Chronicle of Lealwood Abbey',
    fictionalDate: 'Winter, Anno Domini 1576',
    author: 'Brother Columba, Scribe of St. Dunstan-in-the-Lealwood',
    category: 'Chronicle',
    physicalAppearance: 'A charred oak-board codex with pigskin spine. Approximately forty pages are scorched black, with legible text surviving in the inner margins.',
    historicalContext: 'Compiled in secret by the surviving monks after the Royal Chancery at Blackthorn Keep burned on the night of November 12, 1575.',
    transcribedText: `Nox illa rubens fuit ut sanguis... On that night the sky above Blackthorn Keep burned like fresh blood. We saw the tower beacons extinguished one by one. By dawn, the royal standard was gone, and three English barques lay at anchor in Greyhaven...`,
    transcribedExcerpt: '“None know whether the Princess lived or died; only that Sir D. Everhart was seen at the Water Gate with drawn blade until the flames met the sea. And so fell the eighth house of Thornrose.”',
    translationOrNotes: 'Combines Latin prayers with English eye-witness narrative. Contains the first written formulation of the "Curse of the Leal".',
    evidenceSummary: 'Confirms that the fire at the Chancery was accompanied by external military vessels arriving from Dorset.',
    contradictions: 'Tudor state papers claim Æverwick was merely "re-integrated" without fire or bloodshed.',
    crossReferences: ['arch-b075', 'arch-f049', 'arch-j007'],
    roleInMystery: 'Provides the only surviving non-governmental account of the night Æverwick disappeared from history.',
    isFictionalDisclaimer: 'Fictional chronicle created for the literary universe of A Curse in 1575.',
  },
  {
    id: 'arch-d011',
    catalogNumber: 'ARCHIVE D-011',
    title: 'The Unmarked Island Hydrographic Chart',
    fictionalDate: 'Circa 1582 (Post-Dissolution)',
    author: 'Captain Gregory Thorne, Master Mariner of Poole',
    category: 'Map',
    physicalAppearance: 'Vellum navigational chart inked with oak gall and shaded with lapis lazuli and sea-green washes. Shows latitude lines and compass rhumbs.',
    historicalContext: 'A mariner’s private sea-chart drawn after the Crown of England ordered all official references to Æverwick expunged from the Admiralty logs.',
    transcribedText: `Here lieth that rock and harbor once styled Æverwick, now by Lord Burghley’s decree omitted from all charts for Her Majesty’s service. Beware the western reef; the tides run fierce where the castle stood...`,
    transcribedExcerpt: '“A kingdom drowned not by the ocean, but by the pen. What the tide conceals, time shall inherit.”',
    translationOrNotes: 'Inscribed with precise sounding depths and the location of the submerged causeway linking Greyhaven to the mainland shoals.',
    evidenceSummary: 'Proves the physical existence of the island and the intentional cartographic erasure ordered by Tudor authorities.',
    contradictions: 'Modern Channel hydrographic surveys show only submerged granite banks and tide-rips at these coordinates.',
    crossReferences: ['arch-a001', 'arch-e022'],
    roleInMystery: 'Connects the physical geography of the island with its deliberate political disappearance.',
    isFictionalDisclaimer: 'Fictional cartographic artifact designed for Diwan by Daanish.',
  },
  {
    id: 'arch-e022',
    catalogNumber: 'ARCHIVE E-022',
    title: 'The Harbor Customs Ledger of Greyhaven',
    fictionalDate: 'March–October 1574',
    author: 'Bailiff Thomas Carrow, Merchant Guild of Greyhaven',
    category: 'Ledger',
    physicalAppearance: 'Tall, narrow ledger bound in coarse canvas with brown leather ties. Entries recorded in merchant script with customs stamp in red wax.',
    historicalContext: 'Records commercial ships entering Greyhaven during the final full year of Edmund III’s life, demonstrating the kingdom’s immense maritime wealth.',
    transcribedText: `Item: The Marie of Saint-Malo, laden with salt and Gascon wine, paid harbor toll 4 silver groats... Item: The Falcon of Bristol, carrying tin and broadcloth, paid 6 groats...`,
    transcribedExcerpt: '“Tolls collected in the third quarter exceeded one thousand two hundred silver florins, whereof one tenth was conveyed to the Royal Treasury at Blackthorn Keep.”',
    translationOrNotes: 'Includes lists of goods, anchorage fees, and payments to the island’s six defensive war-pinnaces.',
    evidenceSummary: 'Debunks the later myth that Æverwick was a barren, destitute rock; it was a wealthy financial rival to English southern ports.',
    contradictions: 'Contradicts English petitions from Weymouth which claimed Æverwick was a nest of impoverished pirates.',
    crossReferences: ['arch-d011', 'arch-f049'],
    roleInMystery: 'Reveals the economic motive behind the English annexation and Council betrayal.',
    isFictionalDisclaimer: 'Fictional ledger created for Diwan by Daanish.',
  },
  {
    id: 'arch-f049',
    catalogNumber: 'ARCHIVE F-049',
    title: 'The Disputed Diplomatic Dispatch of Weymouth',
    fictionalDate: 'August 14, 1575',
    author: 'Diplomatic envoys of the English Crown and Channel emissaries',
    category: 'Decree',
    physicalAppearance: 'Folded sheet of French paper with watermarks of a fleur-de-lis, authenticated with two counter-seals in black Spanish wax.',
    historicalContext: 'A confidential diplomatic draft preserved in foreign archives, recording English maritime overtures toward the Channel approaches during King Edmund III’s final months. Whether this represented legitimate maritime diplomacy, factional intrigue, or foreign intelligence reconnaissance remains hotly contested.',
    transcribedText: `In eventu mortis Regis Edmundi sine herede masculo de corpore suo legitime procreato, praedictus Dominus Cancellarius curabit ut omnes munitiones et castra tradantur...`,
    transcribedExcerpt: '“In the event of the death of King Edmund without male heir of his body, the said Lord Chancellor shall see to it that all fortifications and records be surrendered, and that the Lady Celestine be honorably pensioned abroad.”',
    translationOrNotes: 'Written in discreet diplomatic Latin with secret English endorsements in the margins.',
    evidenceSummary: 'Direct documentary proof of external geopolitical pressure bearing down upon the highest political offices of Æverwick.',
    contradictions: 'Its authenticity and whether it was ever accepted or executed by the Chancery remains unconfirmed.',
    crossReferences: ['arch-b075', 'arch-c003'],
    roleInMystery: 'A central enigmatic document regarding external forces preceding the crisis of 1575.',
    isFictionalDisclaimer: 'Fictional diplomatic treaty document for the literary universe.',
  },
  {
    id: 'arch-g103',
    catalogNumber: 'ARCHIVE G-103',
    title: 'Last Decree of Edmund III (Burned Parchment Fragment)',
    fictionalDate: 'The Ninth Day of October, 1575',
    author: 'Edmund III Rex & Witnessed by Sir D. Everhart',
    category: 'Decree',
    physicalAppearance: 'A torn parchment fragment, approximately 18 x 12 cm, heavily scorched around three margins, preserved between glass plates.',
    historicalContext: 'The remnant of the disputed last will dictated by the dying monarch five days before his death, naming Celestine sole sovereign.',
    transcribedText: `...damus et concedimus carissimae filiae nostrae Celestine totum regnum nostrum Æverwici cum omnibus castellis, portubus et juribus... et obligamus per sacrum juramentum militem nostrum D. Everhart ad defensionem...`,
    transcribedExcerpt: '“...we give and grant unto our dearly beloved daughter Celestine our whole kingdom of Æverwick with all keeps, harbors and rights... and we bind by sacred oath our knight D. Everhart to her defense unto the last breath...”',
    translationOrNotes: 'Bearing the trembling genuine signature: “Edmundus Rex MDLXXV”.',
    evidenceSummary: 'Key physical evidence supporting Celestine’s succession and Everhart’s sworn defense of her person.',
    contradictions: 'Contradicted by the alternate succession testaments preserved in the Chancery vaults prior to the fire.',
    crossReferences: ['arch-a014', 'arch-b075'],
    roleInMystery: 'The central piece of evidence in the mystery of 1575.',
    isFictionalDisclaimer: 'Fictional relic created for A Curse in 1575 – The Leal Effect.',
  },
  {
    id: 'arch-h018',
    catalogNumber: 'ARCHIVE H-018',
    title: 'The Blackthorn Oath Bronze Inscription Tablet',
    fictionalDate: 'Circa 1341 Anno Domini',
    author: 'Knights of the Round Solar, Blackthorn Keep',
    category: 'Seal',
    physicalAppearance: 'Cast bronze plaque, 40 cm across, patinated dark green and black, recovered from the rubble of the Keep’s inner chapel.',
    historicalContext: 'The chivalric pledge engraved into the stone altar where every knight sworn to the Crown of Æverwick took his vows.',
    transcribedText: `Qui jurat per spinam et coronam, jurat silentium et sanguinem. Nihil petere, nihil fateri, solum custodire. Haec est fides lealis quae consumit portatorem.`,
    transcribedExcerpt: '“He who swears by the thorn and the crown swears silence and blood. To ask nothing, to confess nothing, only to guard. This is the leal faith that consumes the bearer.”',
    translationOrNotes: 'Contains the classical root of the phrase "Fides Lealis" (The Leal Faith).',
    evidenceSummary: 'Explains the philosophical code that bound Sir D. Everhart to suffer in silence rather than confess his love.',
    contradictions: 'The oath places fealty to the Crown above individual happiness or self-preservation.',
    crossReferences: ['arch-b075', 'arch-j007'],
    roleInMystery: 'The philosophical core of the manuscript and the origin of The Leal Effect.',
    isFictionalDisclaimer: 'Fictional artifact created for Diwan by Daanish.',
  },
  {
    id: 'arch-j007',
    catalogNumber: 'ARCHIVE J-007',
    title: 'The Prophecy of the Tide (Vellum of the Abbey Scriptorium)',
    fictionalDate: 'Mid-Fourteenth Century',
    author: 'Unknown Hermit of the Mere',
    category: 'Chronicle',
    physicalAppearance: 'Dark stained parchment with uncial calligraphy and marginal drawings of weeping thorn-trees and sinking crowns.',
    historicalContext: 'A folkloric and supernatural text preserved in the Abbey of Lealwood, warning of the dynastic curse attached to the Thornrose house.',
    transcribedText: `When the eighth Edmund takes the cold breath, and the sword that loves dares not speak, the stone shall dissolve into the gray sea, and memory alone shall keep the castle gate...`,
    transcribedExcerpt: '“Loyalty without voice is a knife turned inward. When fealty becomes total, the throne it guards shall vanish with the dawn.”',
    translationOrNotes: 'Supernatural interpretation of the fall, linking Everhart’s silence to the doom of the realm.',
    evidenceSummary: 'Gives voice to the romantic and mythic dimension of the curse, existing alongside the political conspiracy.',
    contradictions: 'Secular historians view it as a post-facto literary allegory for political rigidity.',
    crossReferences: ['arch-c003', 'arch-h018'],
    roleInMystery: 'Preserves the ambiguity between historical realism and gothic romantic curse.',
    isFictionalDisclaimer: 'Fictional prophetic vellum for the literary universe.',
  },
];

export const REALM_REGIONS: RealmRegion[] = [
  {
    id: 'blackthorn-keep',
    name: 'Blackthorn Keep',
    type: 'Fortress',
    coordinates: { x: 28, y: 35 },
    significance: 'Royal Fortress, Seat of the Sovereign, and Site of the Final 1575 Siege',
    description: 'Perched upon 300-foot basalt sea-cliffs on the western promontory of Æverwick. Built by Edmund I and Richard I with dark local granite, featuring the Octagonal Solar, the Water Gate cut into the cliff-face, and the Royal Chancery where the archives were kept.',
    historicalEvents: [
      '1339: Ground broken by King Edmund I.',
      '1352: Outer curtain walls completed.',
      '1575: Scene of the death of Edmund III, Everhart’s vigil, and the Chancery fire.',
    ],
    garrisonOrInhabitants: 'Knights of the Blackthorn Oath, royal household, Chancery scribes, and inner guard.',
    strategicValue: 'Impregnable from the sea due to boiling surf and submerged reefs; controls the western western Channel approaches.',
  },
  {
    id: 'everwold',
    name: 'Everwold',
    type: 'Capital',
    coordinates: { x: 52, y: 44 },
    significance: 'The Ancient Founding Capital & Old Market Seat',
    description: 'The original 12th-century heart of the kingdom, nestled in a sheltered inland dale. Once housed the Great Guildhall, the High Stone Cross, and the first timber palace of Aldric I. By the 16th century, administrative power had shifted to the Keep, leaving Everwold as a peaceful center of weavers, brewers, and parchment-makers.',
    historicalEvents: [
      '1189: Coronation of Aldric I.',
      '1256: Queen Maerwynn’s proclamation of the Island Law Codex.',
      '1471: Council of Nine gathered to rebuild the lower quarter.',
    ],
    garrisonOrInhabitants: 'Burgesses, guildmasters, craftsmen, and civil magistrates.',
    strategicValue: 'Center of the island’s overland paved road network linking Greyhaven to the Keep.',
  },
  {
    id: 'greyhaven',
    name: 'Greyhaven',
    type: 'Harbor',
    coordinates: { x: 74, y: 62 },
    significance: 'Principal Deep-Water Harbor & Commercial Entrepôt',
    description: 'A deep natural fjord shielded by two curved granite moles known as the Horns of Greyhaven. Houses the Customs House, maritime warehouses, merchant guilds, dry-docks, and the anchorage for the kingdom’s defensive pinnaces.',
    historicalEvents: [
      '1218: King Oswin grants the Great Harbor Charter.',
      '1234: Battle of the Shallows fought just outside the harbor mouth.',
      '1574: Recorded over 1,200 silver florins in harbor customs duties.',
      '1575: Landing point for Tudor commissioners and troops.',
    ],
    garrisonOrInhabitants: 'Sea captains, foreign merchants, customs officers, dockwrights, and sailors.',
    strategicValue: 'The economic lifeline of the entire kingdom, collecting tolls from ships transiting between the English Channel and the Atlantic.',
  },
  {
    id: 'the-lealwood',
    name: 'The Lealwood',
    type: 'Ancient Forest',
    coordinates: { x: 44, y: 66 },
    significance: 'Primeval Woodland, Royal Hunting Grounds & Sanctuary',
    description: 'A dense, mist-shrouded ancient forest of sessile oaks, yews, and brambles that covers the southern uplands. Tradition holds that the roots of the Lealwood hold the deepest waters of the island. Site of ancient stone circles and outlaw refuges.',
    historicalEvents: [
      '1250: Designated a royal protected forest under the Edict of Lealwood.',
      '1458: Loyalists took refuge here during the Baronial Rebellion.',
      '1575: Legend states Celestine disappeared into the mist of the forest after the fall.',
    ],
    garrisonOrInhabitants: 'Foresters, woodwards, charcoal burners, and solitary hermits.',
    strategicValue: 'Provides timber for ship construction and creates a natural barrier shielding the northern plain from southern gales.',
  },
  {
    id: 'abbey-of-lealwood',
    name: 'The Abbey of Lealwood (St. Dunstan)',
    type: 'Religious Abbey',
    coordinates: { x: 48, y: 72 },
    significance: 'Spiritual Center, Royal Necropolis & Scriptorium',
    description: 'A serene Cistercian monastery founded by Oswin I, hidden within a clearing of the Lealwood. Famous for its cloisters of rose-tinted limestone, medicinal herb gardens, and scriptorium where the Ash Annals were kept.',
    historicalEvents: [
      '1222: Foundation charter granted by Oswin I.',
      '1294: Queen Maerwynn interred in the North Aisle.',
      '1576: Dissolved and sacked by commissioners; surviving monks hid the royal burial rolls.',
    ],
    garrisonOrInhabitants: 'Forty-two Cistercian monks, novices, and scribes under Abbot Jerome.',
    strategicValue: 'Preserved the dynastic memory, chronicles, and treaty archives of the kingdom.',
  },
  {
    id: 'morholt-watchtower',
    name: 'Morholt Watchtower & Beacon',
    type: 'Watchtower',
    coordinates: { x: 82, y: 25 },
    significance: 'Northeastern Coastal Sentinel',
    description: 'A five-story square granite tower standing upon the highest eastern sea-cliff, equipped with a brazier beacon visible to ships thirty miles away.',
    historicalEvents: [
      '1340: Constructed during the early Channel skirmishes.',
      '1575: Beacon left unlit on the night of November 12, allowing English barques to enter unchallenged.',
    ],
    garrisonOrInhabitants: 'Six beacon-keepers and two signalmen under House Morholt.',
    strategicValue: 'Early warning system against Channel raids.',
  },
  {
    id: 'glass-mere',
    name: 'The Glass Mere & Sunken Causeway',
    type: 'Waterway',
    coordinates: { x: 38, y: 50 },
    significance: 'Inland Freshwater Lake & Tidal Causeway',
    description: 'A glassy freshwater mere surrounded by reeds and willows. A submerged stone causeway built by Aldric I connects the north shore to the southern woods, passable only at low tide.',
    historicalEvents: [
      'Frequently recorded as the quiet overlook where Sir D. Everhart kept silent watch over the royal carriages.',
    ],
    garrisonOrInhabitants: 'Fishermen and waterfowl.',
    strategicValue: 'Natural bottleneck controlling interior movement.',
  },
  {
    id: 'ruined-priory',
    name: 'Priory of St. Jude-in-the-Fen',
    type: 'Ruins',
    coordinates: { x: 62, y: 78 },
    significance: 'Gothic Ruin & Meeting Ground',
    description: 'A ruined 11th-century Norman priory abandoned after the sea broke through the southern dikes in 1380. Its roofless arches and moss-covered tombstones stand among the salt marshes.',
    historicalEvents: [
      'November 1575: Sir D. Everhart sheltered beneath these broken vaults while watching the Channel tides.',
    ],
    garrisonOrInhabitants: 'Abandoned; occasionally used by midnight smugglers.',
    strategicValue: 'Unmonitored landing cove.',
  },
];

export const HISTORICAL_TIMELINE: TimelineEvent[] = [
  {
    year: 1189,
    dateString: 'Michaelmas, September 29, 1189',
    era: 'Foundation',
    title: 'The Coronation of Aldric I & Founding Charter',
    location: 'Everwold, Isle of Æverwick',
    description: 'Aldric Thornrose is crowned sovereign of the island following the withdrawal of continental garrisons, swearing to defend the island’s autonomy under the Blackthorn Oath.',
    significance: 'Establishes the Kingdom of Æverwick and its foundational motto: "What the tide conceals, time shall inherit."',
    relatedArtifactId: 'arch-a001',
    relatedMonarchId: 'aldric-i',
  },
  {
    year: 1218,
    dateString: 'July 15, 1218',
    era: 'Foundation',
    title: 'The Great Harbor Charter of Greyhaven',
    location: 'Greyhaven Harbor',
    description: 'King Oswin I grants self-governance to the Merchant Guild of Greyhaven, establishing harbor dues that will fund the island’s defense fleet for three centuries.',
    significance: 'Transforms Æverwick into a major commercial hub between England, Brittany, and Flanders.',
    relatedMonarchId: 'oswin-i',
  },
  {
    year: 1256,
    dateString: 'April 4, 1256',
    era: 'High Medieval',
    title: 'Accession of Queen Maerwynn I & The Island Codex',
    location: 'Everwold Hall',
    description: 'Queen Maerwynn ascends the throne, becoming the first female monarch of the Thornrose house. She enacts the Corpus Æverwici, guaranteeing succession to women in default of male issue.',
    significance: 'Establishes the legal precedent that Princess Celestine would later invoke in 1575.',
    relatedMonarchId: 'maerwynn-i',
  },
  {
    year: 1339,
    dateString: 'Autumn 1339',
    era: 'High Medieval',
    title: 'Construction of Blackthorn Keep Begins',
    location: 'Western Promontory',
    description: 'Fearing coastal erosion at Everwold and the onset of the Hundred Years War, King Edmund I lays the cornerstone for the massive granite fortress of Blackthorn Keep.',
    significance: 'Shifts the royal seat to the impregnable western sea-cliffs.',
    relatedMonarchId: 'edmund-i',
  },
  {
    year: 1352,
    dateString: 'June 1352',
    era: 'High Medieval',
    title: 'Completion of the Octagonal Solar and Royal Chancery',
    location: 'Blackthorn Keep',
    description: 'King Richard I finishes the inner ward, installing the Royal Chancery and the Great White Ledger where all charters and bloodline rolls are preserved.',
    significance: 'Creates the archival repository that would later be targeted in 1575.',
    relatedMonarchId: 'richard-i',
  },
  {
    year: 1458,
    dateString: 'Winter 1458',
    era: 'Dynastic Wars',
    title: 'The Great Baronial Revolt of 1458',
    location: 'Everwold & The Lealwood',
    description: 'Dissident baronial factions attempt a coup with covert support from English Lancastrian nobles. King Aldric II crushes the revolt with the Greyhaven fleet and reforms the Council of Nine.',
    significance: 'Prompted the crown to establish tighter royal oversight across the Channel harbors and council charters.',
    relatedMonarchId: 'aldric-ii',
  },
  {
    year: 1492,
    dateString: 'August 1492',
    era: 'The Tudor Era',
    title: 'Coronation of Edmund III & The 83-Year Reign',
    location: 'Blackthorn Keep Chapel',
    description: 'Edmund III ascends the throne as a young ruler, destined to govern for eighty-three years through the reigns of Henry VII, Henry VIII, Edward VI, Mary I, and into Elizabeth I.',
    significance: 'The golden age of stability, but leaves the monarch frail and vulnerable in his extreme old age.',
    relatedArtifactId: 'arch-a014',
    relatedMonarchId: 'edmund-iii',
  },
  {
    year: 1553,
    dateString: 'Midsummer 1553',
    era: 'The Tudor Era',
    title: 'Birth of Princess Celestine Thornrose',
    location: 'Blackthorn Keep, Octagonal Solar',
    description: 'Celestine is born to King Edmund III and Queen Mathilda. Born during an era of peace, she is reared in classical statecraft and loved by the islanders.',
    significance: 'The sole surviving direct descendant of the founding dynasty in 1575.',
  },
  {
    year: 1574,
    dateString: 'Michaelmas 1574',
    era: 'The Tudor Era',
    title: 'The Greyhaven Customs Peak & English Pressure',
    location: 'Greyhaven',
    description: 'Harbor revenues break historical records, exciting the jealousy of English merchants in Poole and Weymouth. Sir Francis Walsingham begins intelligence dossiers on Æverwick.',
    significance: 'Financial jealousy hardens Tudor resolve to annex the island.',
    relatedArtifactId: 'arch-e022',
  },
  {
    year: 1575,
    dateString: 'August 14, 1575',
    era: 'The 1575 Crisis',
    title: 'The Tense Diplomatic Exchanges of Weymouth',
    location: 'Weymouth, Dorset',
    description: 'Chancellor Vaelric Voss conducts guarded diplomatic negotiations with English maritime envoys, fiercely defending island neutrality while keeping his deeper political intentions concealed.',
    significance: 'Heightened geopolitical scrutiny surrounds the succession of Æverwick.',
    relatedArtifactId: 'arch-f049',
  },
  {
    year: 1575,
    dateString: 'October 14, 1575',
    era: 'The 1575 Crisis',
    title: 'The Death of King Edmund III',
    location: 'Blackthorn Keep',
    description: 'King Edmund III dies peacefully in his sleep at age ninety-four. Before passing, he dictates his true will to Sir D. Everhart, bequeathing the crown solely to Celestine.',
    significance: 'The spark that ignites the succession crisis.',
    relatedArtifactId: 'arch-g103',
    relatedMonarchId: 'edmund-iii',
  },
  {
    year: 1575,
    dateString: 'October 17, 1575',
    era: 'The 1575 Crisis',
    title: 'The Council of Nine & The Disputed Succession',
    location: 'The Council Chamber, Blackthorn Keep',
    description: 'Following King Edmund III’s death, Chancellor Vaelric Voss and the Council of Nine assemble to deliberate upon rival succession claims and conflicting wills. Sir D. Everhart confronts the Chancery, igniting an armed standoff.',
    significance: 'The official fracture between royal loyalists and Chancery factions.',
    relatedArtifactId: 'arch-b075',
  },
  {
    year: 1575,
    dateString: 'Night of November 12, 1575',
    era: 'The 1575 Crisis',
    title: 'The Chancery Fire & The Fall of Æverwick',
    location: 'Blackthorn Keep & Greyhaven',
    description: 'A sudden, deliberate conflagration consumes the Royal Chancery, destroying centuries of treaties and wills. Simultaneously, English barques land at Greyhaven. Sir D. Everhart makes his final stand at the Water Gate to ensure Celestine’s escape.',
    significance: 'The central catastrophe of the literary universe; the kingdom ceases independent existence.',
    relatedArtifactId: 'arch-c003',
  },
  {
    year: 1576,
    dateString: 'Spring 1576',
    era: 'Erasure & Modern',
    title: 'The Dissolution of the Institutions & Cartographic Silence',
    location: 'Greyhaven & London',
    description: 'Tudor commissioners dismantle the Council of Nine, disband the Merchant Guild, and dissolve the Abbey of Lealwood. Island records are transferred to London or burned.',
    significance: 'The beginning of the deliberate political erasure.',
  },
  {
    year: 1582,
    dateString: 'Summer 1582',
    era: 'Erasure & Modern',
    title: 'The Admiralty Order of Erasure',
    location: 'Whitehall, London',
    description: 'Lord Burghley instructs all English sea-captains that charts must no longer depict Æverwick as an independent land, labeling the waters as dangerous shoals.',
    significance: 'The physical kingdom is erased from western geography.',
    relatedArtifactId: 'arch-d011',
  },
  {
    year: 2026,
    dateString: 'Present Day (2026)',
    era: 'Erasure & Modern',
    title: 'The Literary Reconstruction: Diwan by Daanish',
    location: 'Global Literary Archive',
    description: 'Poet and chronicler Mohammed Daanish Khan M N inaugurates the literary archive of "A Curse in 1575 – The Leal Effect", uniting the fictional universe, character dossiers, and historical chronicles while sharing selected poetic lines through @diwanbydaanish.',
    significance: 'What the tide concealed, time has inherited.',
  },
];

export const FALL_THEORIES: FallTheory[] = [
  {
    id: 'political-erasure',
    title: 'The Tudor Maritime & Political Pressure',
    category: 'Political Erasure',
    proponent: 'Diplomatic & Economic Realists',
    summary: 'Æverwick was caught in the grinding gears of Elizabethan realpolitik. The island’s independent harbor tolls and safe-harbor status challenged English customs control over the Channel. Following Edmund III’s passing, external ministers sought to exploit the succession void, leading to the island’s gradual cartographic omission, though the exact stances of island authorities remain shrouded in debate.',
    supportingEvidence: [
      'The Disputed Diplomatic Dispatch of Weymouth (ARCHIVE F-049).',
      'The sudden removal of Æverwick from Admiralty charts after 1582 (ARCHIVE D-011).',
      'Records of English diplomatic delegations in the Channel between 1575 and 1580.',
    ],
    counterArguments: [
      'Cannot explain the suddenness of the Chancery conflagration or the complete disappearance of Celestine.',
      'Fails to account for the personal and psychological weight witnessed in Everhart’s confessions.',
    ],
    plausibilityScore: 92,
    philosophicalConnection: 'Demonstrates how cold bureaucratic power erases small, sovereign beauty when it refuses to bend to empires.',
  },
  {
    id: 'forged-succession',
    title: 'The Contested Testament & Succession Crisis',
    category: 'Forged Succession',
    proponent: 'Legal & Archival Investigators',
    summary: 'A leading theory holds that the crisis erupted from disputed succession records discovered inside Blackthorn Keep. Conflicting documents and testaments produced after Edmund III’s death triggered a violent impasse between the Chancery and Sir D. Everhart’s guard, culminating in the fire that consumed four centuries of codices.',
    supportingEvidence: [
      'Physical alterations and conflicting hands noted on the Great Roll (ARCHIVE A-014).',
      'Sir D. Everhart’s formal written epistle delivered to the Council (ARCHIVE B-075).',
      'The burned fragment of Edmund III’s testament recovered from the ashes (ARCHIVE G-103).',
    ],
    counterArguments: [
      'Who actually authorized the alterations, and what was their true purpose?',
      'Suggests an internal crisis of authority whose full truth remains locked in the lost archives.',
    ],
    plausibilityScore: 88,
    philosophicalConnection: 'Illustrates how the ambiguity of the written word can shatter an entire dynasty.',
  },
  {
    id: 'household-betrayal',
    title: 'Internal Betrayal & Sibling Bloodlines',
    category: 'Household Betrayal',
    proponent: 'Court Historians & Chroniclers',
    summary: 'Rival noble houses descended from collateral branches of House Thornrose (such as House Morholt and House Greycliff) could not stomach a 22-year-old sovereign princess ruling over them. They invited foreign intervention rather than bow to Celestine, unmindful that foreign armies would discard them all once the keep fell.',
    supportingEvidence: [
      'The unlit beacon at Morholt Watchtower on the night of November 12, 1575.',
      'The rapid disbandment of the castle inner guard prior to the fire.',
      'Dispatches from French ambassadors noting intense factional infighting in the Council.',
    ],
    counterArguments: [
      'House Morholt also lost its harbor privileges after 1576, proving they were outmaneuvered.',
    ],
    plausibilityScore: 78,
    philosophicalConnection: 'The tragic irony of pride destroying the very castle that sheltered it.',
  },
  {
    id: 'leal-curse',
    title: 'The Metaphysical Curse of the Leal',
    category: 'The Leal Curse',
    proponent: 'Gothic Romantics & The Abbey Chronicles',
    summary: 'An ancient metaphysical doom woven into the very fabric of the Blackthorn Oath. When absolute loyalty (The Leal) is practiced without voice, without reciprocation, and in defiance of personal truth, it generates a cosmic tragedy. Sir D. Everhart’s silent devotion and inability to speak his heart mirrored the kingdom’s silent devotion to an archaic ideal.',
    supportingEvidence: [
      'The ancient Prophecy of the Tide preserved in Lealwood Abbey (ARCHIVE J-007).',
      'The recurring motifs in Everhart’s confessions regarding an unyielding curse of fidelity.',
      'The mystical disappearance of Blackthorn Keep’s ruins during high tides.',
    ],
    counterArguments: [
      'Supernatural explanation cannot be verified by secular historical methods.',
      'May be a poetic allegory developed by the survivors to cope with catastrophic trauma.',
    ],
    plausibilityScore: 65,
    philosophicalConnection: 'The core aesthetic heart of Diwan by Daanish: absolute devotion carrying the seeds of its own destruction.',
  },
];

export const THE_LEAL_EFFECT_DOCTRINE = {
  definition: 'The Leal Effect is the tragic paradox whereby absolute, unyielding loyalty becomes the primary instrument of a person’s, a love’s, or an empire’s ultimate downfall.',
  etymology: 'Derived from Middle English and Scots "leal" (faithful, loyal, true), from Old French "leial" (lawful, true-hearted). In the universe of Æverwick, it signifies fealty that surpasses survival.',
  pillars: [
    {
      title: 'The Romantic Pillar: The Silent Vigil',
      content: 'Sir D. Everhart loved Princess Celestine with an intensity that bordered on reverence. Yet his knightly code and oath forbade him from ever confessing his desire or placing an emotional claim upon her. Because he remained silent, Celestine walked through the conspiracies unaware of the depth of the fortress that guarded her soul. Everhart’s silence, meant to honor her, left her isolated when the wolves closed in.',
    },
    {
      title: 'The Political Pillar: The Inflexible Oath',
      content: 'The knights of the Blackthorn were bound by an oath to "ask nothing, confess nothing, only guard." This unquestioning adherence to protocol prevented Everhart and his loyalists from intervening in the high-stakes political maneuvering within the Chancery before the king died. The very nobility of their restraint left them powerless when conflicting succession decrees split the kingdom.',
    },
    {
      title: 'The Philosophical Pillar: Devotion as Consumption',
      content: 'True fidelity does not seek barter or victory; it seeks only to remain faithful to its object. When the object of that devotion (the crown, the beloved, the homeland) is doomed by history, the leal subject does not adapt, retreat, or compromise. He stands at the Water Gate with his blade drawn until the tide meets the flame.',
    },
    {
      title: 'The Literary Expression: Diwan by Daanish',
      content: 'The chronicles of "A Curse in 1575 – The Leal Effect" explore this doctrine through character, tragedy, and historical atmosphere—illuminating the exquisite agony of holding a devotion so pure that it cannot exist in a fallen world, with selected poetic excerpts shared on @diwanbydaanish.',
    },
  ],
};

export const UNRESOLVED_CASES: UnresolvedCase[] = [
  {
    id: 'case-01',
    caseNumber: 'CASE-1575-01',
    title: 'The Fate of Princess Celestine Thornrose',
    status: 'Open Archival Inquiry',
    synopsis: 'Did Celestine perish in the Chancery flames, drown in the royal pinnace, or was she smuggled across the English Channel to a cloistered haven in Brittany by Everhart’s companions?',
    dossierClues: [
      'No female body matching her description was ever registered in English burial rolls.',
      'A mysterious benefactress matching Celestine’s age gifted a silver Thornrose brooch to a convent in Saint-Malo in 1578.',
      'The Ash Chronicle notes simply: "She walked toward the tide, where no man’s writ can follow."',
    ],
    primarySuspectsOrActors: ['Princess Celestine', 'Sir D. Everhart', 'Mistress Beatrice Thorne'],
    theories: [
      { name: 'Exile in Brittany', votes: 1420, detail: 'Escaped aboard the Breton smuggling barque Saint-Gildas and lived in disguised monastic seclusion.' },
      { name: 'Last Stand at the Water Gate', votes: 890, detail: 'Died defending her ancestral halls alongside Sir D. Everhart.' },
      { name: 'The Lealwood Dissolution', votes: 1110, detail: 'Vanished into the ancient mist of Lealwood, passing into folklore and myth.' },
    ],
  },
  {
    id: 'case-02',
    caseNumber: 'CASE-1575-02',
    title: 'The True Arsonist of the Royal Chancery',
    status: 'Contradictory Accounts',
    synopsis: 'Who set the fire that destroyed the records of Æverwick? Was it foreign saboteurs, an internal faction seeking to obscure disputed wills, or an intentional act during the chaos of the final night? The true cause remains locked in historical silence.',
    dossierClues: [
      'Unmarked barrels of pitch were noted in the cellar days prior during the heightened state of defensive preparations.',
      'A charred lantern with foreign admiralty broad-arrow markings was found in the debris.',
      'Chancellor Vaelric Voss was seen securing documents within the Chancery vaults hours before the flames erupted; whether he sought to preserve the royal records or protect state secrets remains an unsolved inquiry.',
      'Surviving eyewitness accounts express anguish that the sacred books were burning.',
    ],
    primarySuspectsOrActors: ['Chancellor Vaelric Voss', 'Foreign Naval Infiltrators', 'Chancery Clerk Osric', 'The Midnight Chaos'],
    theories: [
      { name: 'Chancellor Voss’s Vault Action', votes: 1650, detail: 'Theories diverge on Voss’s purpose: did he attempt to extract the true records to preserve the Throne, or did the fire consume his own designs? His real role remains unrevealed until the release of the book.' },
      { name: 'Tudor Commando Operation', votes: 940, detail: 'Deliberate destruction of foreign archives by external maritime envoys.' },
      { name: 'Accidental Chaos of the Skirmish', votes: 320, detail: 'A dropped torch amidst the sudden confusion and armed confrontation.' },
    ],
  },
  {
    id: 'case-03',
    caseNumber: 'CASE-1575-03',
    title: 'The Secret Grave in the Abbey of Lealwood',
    status: 'Unrecovered Relic',
    synopsis: 'Archaeological and fictional chronicles report an unmarked 16th-century tomb deep within the yew grove of the Abbey, bearing only a crossed thorn branch and the initials "D. E."',
    dossierClues: [
      'The Latin inscription inside the stone lid reads: "Hic jacet fidelitas" (Here lies fidelity).',
      'Fragments of blackened fluted plate armor were found buried alongside the skeletal remains.',
      'A dried sprig of briar-rose was found inside a silver locket resting against the breastbone.',
    ],
    primarySuspectsOrActors: ['Sir D. Everhart', 'Abbot Jerome'],
    theories: [
      { name: 'The Knight’s Final Resting Place', votes: 2180, detail: 'Sir D. Everhart was retrieved by Abbot Jerome’s monks and interred in sacred silence.' },
      { name: 'A Cenotaph of Honor', votes: 610, detail: 'An empty memorial erected by surviving islanders who revered the fallen knight.' },
    ],
  },
];

export const LITERARY_LAUNCH_FRAMEWORK = {
  brandName: 'DIWAN BY DAANISH',
  author: 'Mohammed Daanish Khan M N',
  manuscriptTitle: 'A Curse in 1575 – The Leal Effect',
  brandTagline: 'Every verse leaves a trace of the soul.',
  authorCreed: 'I choose Pen.',
  socialHandle: '@diwanbydaanish',
  instagramUrl: 'https://www.instagram.com/diwanbydaanish/',
  linkedinUrl: 'https://www.linkedin.com/in/mohammed-daanish-khan-b92290384',
  revealPhases: [
    {
      phase: 1,
      title: 'The Royal Emblem Reveal',
      theme: 'Heraldry & Kingdom Identity',
      caption: `“What the tide conceals, time shall inherit.”\n\nBehold the Royal Emblem of Æverwick: a black thorn branch crossing a silver crown above three ocean waves. A kingdom lost to time, a curse sealed in 1575, and a devotion that outlived an empire.\n\nFrom the forthcoming literary manuscript: A Curse in 1575 – The Leal Effect.\n\n#DiwanByDaanish #ACurseIn1575 #TheLealEffect #Aeverwick #GothicPoetry #HistoricalFiction #TudorEra #PoetryCollection`,
    },
    {
      phase: 2,
      title: 'The First Archival Fragment',
      theme: 'ARCHIVE B-075 & The Everhart Confessions',
      caption: `“You call my fealty treason, yet I tell you this: the true curse of Æverwick is not in the stars, but in the cowardice that trades an ancient throne for English pastures.”\n\n— Sir D. Everhart, Knight of the Blackthorn Oath (1575).\n\nRead the lost confessions of a knight whose greatest battle was fought within his own silent heart.\n\n#DiwanByDaanish #SirDEverhart #PrincessCelestine #ACurseIn1575 #PoetryCommunity #DarkAcademia #MedievalPoetry`,
    },
    {
      phase: 3,
      title: 'The Lost Map of Æverwick',
      theme: 'Cartography & The Western English Channel',
      caption: `Between the shores of Dorset and the Channel Islands once lay Æverwick: its granite towers at Blackthorn Keep, its misty depths in the Lealwood, and its bustling roadstead at Greyhaven. Erased from official charts in 1582, it lives now only in verse.\n\nStep across the threshold. The clasps are unsealed.\n\n#DiwanByDaanish #HistoricalFantasy #LostKingdom #AeverwickMap #WorldBuilding #LiteraryUniverse`,
    },
    {
      phase: 4,
      title: 'The Leal Effect Doctrine',
      theme: 'Philosophical Heart of the Brand',
      caption: `What is The Leal Effect? Absolute loyalty becoming the very mechanism of downfall.\n\nWhen fidelity refuses to speak, when honor refuses to compromise, the soul burns with a beauty too fierce for the world to keep. Inscribe your heart upon the vellum.\n\n#TheLealEffect #DiwanByDaanish #PoetryLovers #IChoosePen #LiteraryArt`,
    },
  ],
};
