/**
 * Browser API keys of the Firebase projects, used only by the email verification pages to apply the
 * code from the link. Public by design: restrict each one in Google Cloud to the HTTP referrer
 * `https://ygotracker.app/*` and to the Identity Toolkit API. An empty key makes the page say it
 * cannot confirm, and the build warns.
 */
export const FIREBASE_WEB_API_KEYS = {
	prd: 'AIzaSyA-oIxirRKBTn2d1t5_DIlXZVp63jIDCHw',
	dev: 'AIzaSyCTBtPt84lu3laR2h481oOuKXeFQp0hoa0',
} as const;

export type FirebaseEnv = keyof typeof FIREBASE_WEB_API_KEYS;
