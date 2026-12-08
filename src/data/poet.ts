import daniPortrait from '../assets/images/portrait.jpeg';

export interface PoetProfile {
  pageTitle: string;
  pageSubtitle: string;
  penName: string;
  manuscriptPersona: string;
  eraInscription: string;
  /**
   * Optional path or URL to your author portrait image.
   * Defaults to the imported portrait of Mohammed Daanish.
   */
  portraitUrl: string;
  portraitCaption: string;
  biographyNote: string;
  biographyParagraphs: string[];
  philosophyTitle: string;
  philosophyQuote: string;
  philosophyPillars: {
    numeral: string;
    title: string;
    text: string;
  }[];
  instagramUrl: string;
  signatureText: string;
  linkedinurl: string;
}

/**
 * ============================================================================
 * THE POET'S CHAMBER CONFIGURATION — AUTHENTIC DETAILS
 * ============================================================================
 */
export const POET_PROFILE: PoetProfile = {
  pageTitle: 'THE MAN BEHIND THE INK',
  pageSubtitle: 'Behind the Quill · Creative Philosophy & Literary Identity',
  penName: 'Daanish',
  manuscriptPersona: 'Thus began the Confessions of Sir D. Everhart and the Tale of Princess Celestine Thornrose.',
  eraInscription: 'A Curse in 1575 - The LEAL Effect · Diwan by Daanish',
  portraitUrl: daniPortrait || `${import.meta.env.BASE_URL}images/portrait.jpeg`,
  portraitCaption:
    'Mohammed Daanish Khan M N · Chronicler & Poet',
  biographyNote:
    'I choose Pen.',
  biographyParagraphs: [
    'I am a poet drawn to the timeless beauty of love, longing, and melancholy. Through Diwan by Daanish, I transform unspoken emotions and forgotten memories into stories and lines that linger beyond their final words. Inspired by vintage literature, medieval romance, and the haunting elegance of 1575, my writing seeks to give form to feelings that the heart struggles to explain. While this archive opens the realm, its characters, and its chronicles, selected poetic expressions are shared on Instagram at @diwanbydaanish.'

  ],
  philosophyTitle: 'BEHIND THE QUILL & THE LEAL EFFECT',
  philosophyQuote: '“Every verse leaves a trace of the soul.”',
  philosophyPillars: [
    {
      numeral: 'I',
      title: 'The Architecture of Silence',
      text: 'True verse does not shout across the courtyard; it speaks in the quiet intervals between heartbeats, preserving what ordinary speech leaves unsaid.',
    },
    {
      numeral: 'II',
      title: 'Timeless Vessel, Living Ink',
      text: 'Though framed in the candlelit parchment of 1575, every stanza addresses the enduring permanence of love, ruin, longing, and remembrance.',
    },
    {
      numeral: 'III',
      title: 'The Unbroken Vow',
      text: 'To write honestly is an act of fidelity—holding fast to memory and emotion even when time bids the world move on.',
    },
  ],
  instagramUrl: 'https://www.instagram.com/diwanbydaanish/',
  signatureText: 'Daanish',
  linkedinurl: 'https://www.linkedin.com/in/mohammed-daanish-khan-b92290384',
};
