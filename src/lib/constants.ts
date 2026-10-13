export const constants = {
  tsURL: "https://training.thoughtspot.cloud",
  tokenServer: "https://tse-auth-token-server-example.vercel.app",
  username: "tsedev", // Lesson 1.1 - verify the username
  passcode: "add-passcode", // Lesson 1.1 - change the passcode to match the code for the token server.
  // How long a token is reused locally before a new one is requested.
  // Must be less than tokenServerValiditySeconds so a cached token never outlives the server-side token.
  tokenCacheSeconds: 240,
  tokenServerValiditySeconds: 300, // Validity the token server requests from ThoughtSpot.
};
