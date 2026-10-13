import { constants } from "./constants";

const MS_PER_SECOND = 1000;

if (constants.tokenCacheSeconds >= constants.tokenServerValiditySeconds) {
  throw new Error(
    `constants.tokenCacheSeconds (${constants.tokenCacheSeconds}) must be less than ` +
      `constants.tokenServerValiditySeconds (${constants.tokenServerValiditySeconds}).`
  );
}

// The cached token request and when it stops being reused.
// Caching the promise (not just the token) lets concurrent callers share a single request.
let cachedToken: Promise<any> | null = null;
let cacheExpiresAt = 0;

const fetchAuthToken = async (): Promise<any> => {
  let endpoint: string = `${constants.tokenServer}/token?username=${constants.username}&passcode=${constants.passcode}`;
  console.log("token endpoint: " + endpoint);

  const response = await fetch(endpoint);
  if (!response.ok) {
    throw new Error(`Token request failed with status ${response.status}`);
  }
  return response.json();
};

/**
 * Gets a token for the given user.
 * The token is cached and returned to all callers until constants.tokenCacheSeconds elapses.
 * @returns A promise that resolves to the token (of any type).
 */
export const getAuthToken = async (): Promise<any> => {
  if (cachedToken && Date.now() < cacheExpiresAt) {
    const token = await cachedToken;
    console.log("cached:", token);
    return token;
  }

  // Start the clock when the request is made, so the cache always expires before the server-side token.
  cacheExpiresAt = Date.now() + constants.tokenCacheSeconds * MS_PER_SECOND;
  const request = fetchAuthToken();
  cachedToken = request;
  request.catch(() => {
    // Don't keep a failed request; the next call will try again.
    if (cachedToken === request) {
      cachedToken = null;
    }
  });

  const token = await request;
  console.log("new:", token);
  return token;
};
