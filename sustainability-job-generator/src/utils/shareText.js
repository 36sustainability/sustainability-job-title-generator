import { SHARE_URL, NEW_YEAR, INITIATIVE_NAME, HASHTAG } from '../config';

// Text for LinkedIn and the system share sheet
export const buildShareText = (title) =>
  `Meine neue Jobbezeichnung für ${NEW_YEAR}: ${title}

Das letzte Jahr war schwierig genug. Fürs neue Jahr suchen wir uns alle neue Jobbezeichnungen.

Hier geht es zum Generator: ${SHARE_URL}

Eine Initiative von ${INITIATIVE_NAME}
${HASHTAG}`;

// Bluesky allows 300 characters per post
export const buildBlueskyText = (title) =>
  `Meine neue Jobbezeichnung für ${NEW_YEAR}: ${title}

Deine findest du hier: ${SHARE_URL}

Eine Initiative von ${INITIATIVE_NAME}
${HASHTAG}`;

export const linkedInUrl = (title) =>
  `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(buildShareText(title))}`;

export const blueskyUrl = (title) =>
  `https://bsky.app/intent/compose?text=${encodeURIComponent(buildBlueskyText(title))}`;
