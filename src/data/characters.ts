import everhartPortrait from '../assets/images/knight_everhart_portrait_1792398679984.jpg';
import celestinePortrait from '../assets/images/princess_celestine_portrait_1792398312337.jpg';

export interface CharacterProfile {
  id: string;
  numeral: string;
  name: string;
  role: string;
  /**
   * Path or URL to the character portrait image.
   * You can also click "Replace Portrait Image" directly beneath the portrait
   * on the Character Introduction screen to upload your own image file.
   */
  portraitUrl: string;
  portraitAlt: string;
  portraitCaption: string;
  introduction: string;
  archivalNote: string;
  sealInitials: string;
  sealColor: 'crimson' | 'bronze' | 'obsidian';
  ornamentType: 'sword' | 'crown';
}

/**
 * ============================================================================
 * DRAMATIS PERSONAE (1575 CHARACTER INTRODUCTION DATA)
 * ============================================================================
 * Edit this file to update character names, roles, introductions, or portrait
 * image paths without modifying any application or layout code.
 */
export const CHARACTERS: CharacterProfile[] = [
  {
    id: 'sir-d-everhart',
    numeral: 'PERSONA I',
    name: 'SIR D. EVERHART',
    role: 'The Knight',
    portraitUrl: everhartPortrait,
    portraitAlt:
      'Sir D. Everhart standing in crowned medieval helm and dark plate armour holding a downward longsword amidst golden light rays and embers',
    portraitCaption: 'Sir D. Everhart.',
    introduction:
      'Bound by honour, haunted by devotion, and condemned to carry a love that may never be returned. Sir D. Everhart is a knight whose greatest battle lies not upon the battlefield, but within his own heart.',
    archivalNote:
      'Chronicled in the confessions of 1575 — A solitary vigil of unspoken fidelity.',
    sealInitials: 'D · E',
    sealColor: 'bronze',
    ornamentType: 'sword',
  },
  {
    id: 'princess-celestine-thornrose',
    numeral: 'PERSONA II',
    name: 'PRINCESS CELESTINE THORNROSE',
    role: 'The Princess',
    portraitUrl: celestinePortrait,
    portraitAlt:
      'Princess Celestine Thornrose in 16th-century royal burgundy and gold gown bathed in diagonal beams of golden light',
    portraitCaption: 'Princess Celestine Thornrose.',
    introduction:
      "Graceful, distant, and surrounded by the quiet splendour of royalty, Princess Celestine Thornrose inhabits a world far removed from the knight's devotion. Unaware of the depth of his feelings, she remains a figure of beauty, mystery, and unattainable longing.",
    archivalNote:
      'Kept within the royal court — Distant, serene, and untouched by the knight’s silent vow.',
    sealInitials: 'C · T',
    sealColor: 'crimson',
    ornamentType: 'crown',
  },
];
