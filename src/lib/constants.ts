export const constants = {
  tsURL: "https://training.thoughtspot.cloud",
  username: "tsedev", // Lesson 1.1 - verify the username. The token service URL and API key are set in .env.local.
  // How long a token is reused locally before a new one is requested.
  // Must be less than tokenServerValiditySeconds so a cached token never outlives the server-side token.
  tokenCacheSeconds: 240,
  tokenServerValiditySeconds: 300, // Validity the token server requests from ThoughtSpot.
};
