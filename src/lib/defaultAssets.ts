// Custom MCU Gambit studio card front/back textures, tabletop backdrop, tuck box, and repository covers.

import texBackdrop from '../assets/textures/tex-backdrop.jpg';
import texCardBack from '../assets/textures/tex-card-back.jpg';
import texPackCover from '../assets/textures/tex-pack-cover.jpg';
import texHeroAce from '../assets/textures/tex-hero-ace.jpg';
import texManifestoKing from '../assets/textures/tex-manifesto-king.jpg';

import coverForcesight from '../assets/covers/cover-forcesight.jpg';
import coverIntellicredit from '../assets/covers/cover-intellicredit.jpg';
import coverAirbots from '../assets/covers/cover-airbots.jpg';
import coverCampusPortal from '../assets/covers/cover-campus-portal.jpg';
import coverAttendwise from '../assets/covers/cover-attendwise.jpg';
import coverF1Portfolio from '../assets/covers/cover-f1-portfolio.jpg';
import coverSupportDesk from '../assets/covers/cover-support-desk.jpg';

export const DEFAULT_BACKDROP_URL = texBackdrop;
export const CARD_BACK_URL = texCardBack;
export const DECK_PACK_COVER_URL = texPackCover;
export const DEFAULT_HERO_URL = texHeroAce;
export const DEFAULT_PORTRAIT_URL = texManifestoKing;

export const DEFAULT_PROJECT_ART: Record<string, string> = {
  forcesight: coverForcesight,
  intellicredit: coverIntellicredit,
  airbots: coverAirbots,
  'campus-portal': coverCampusPortal,
  attendwise: coverAttendwise,
  'f1-portfolio': coverF1Portfolio,
  'support-desk': coverSupportDesk,
};
