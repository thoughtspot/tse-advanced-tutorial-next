"use server";

// Server-only: runs on the Next.js server so the API key is never sent to the browser.
// Configure SERVICE_URL and TS_TEST_API_KEY in .env.local (see .env.example).

const DEFAULT_SERVICE_URL =
  "https://ts-embed-lab-token-service.ai-gateway-admin-dev.workers.dev";

export async function requestToken(username: string): Promise<string> {
  const apiKey = process.env.TS_TEST_API_KEY;
  if (!apiKey) {
    throw new Error(
      "TS_TEST_API_KEY is not set. Copy .env.example to .env.local and add your API key."
    );
  }
  const serviceUrl = process.env.SERVICE_URL || DEFAULT_SERVICE_URL;

  const response = await fetch(`${serviceUrl}/api/token/custom`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username }),
  });
  if (!response.ok) {
    throw new Error(`Token request failed with status ${response.status}`);
  }
  const body = await response.json();
  // The service returns a JSON object; the SDK needs just the token string.
  if (typeof body?.token !== "string") {
    throw new Error(
      `Token service response has no string "token" field (fields: ${Object.keys(body ?? {}).join(", ")}).`
    );
  }
  return body.token;
}
