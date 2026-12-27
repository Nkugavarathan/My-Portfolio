
## Portfolio chat

The local guide uses src/data/assistant.js. For unmatched questions, the Vercel function at /api/chat supplies public facts from src/data/portfolio.js to Gemini. The request includes the current question and recognized project titles. It does not send previous chat messages. Generated answers can be inaccurate.

Use Node 22.15+ or 24. Set GEMINI_API_KEY in Vercel’s server environment, then deploy the new configuration. Rotate any previously shared key. GEMINI_MODEL defaults to gemini-4-hydrogen and can be changed to an Interactions model available to your account. Keep secrets out of frontend variables and Git.

Use Vercel dev for the full app. The standalone React dev server only serves local answers. Run node --test server/chat.test.js for the server checks and npm test -- --watchAll=false --runInBand for the browser component and data checks.

For a smoke test, ask “Tell me about CineBook” and then “How would you adapt it for a larger team?” Only the second turn should call /api/chat. Check for the Gemini label. Missing credentials or provider errors leave the local guide available.

The eight-request-per-minute limit is best effort per client per warm instance. Configure project quotas and deployment-wide rate limits before public rollout. The function sets store to false for Interactions. Provider data handling still applies.
