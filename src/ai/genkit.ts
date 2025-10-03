import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

// Read API key from environment - support both GEMINI_API_KEY and GOOGLE_API_KEY
const GEMINI_API_KEY = process.env.GEMINI_API_KEY ?? process.env.GOOGLE_API_KEY;

if (!GEMINI_API_KEY) {
  // Provide a clearer error message at startup so developers know where to set the key.
  // This mirrors the Genkit runtime error but points directly to this file and env vars.
  throw new Error(
    'GenkitError: FAILED_PRECONDITION: Missing API key. Please set GEMINI_API_KEY or GOOGLE_API_KEY in your environment. See https://firebase.google.com/docs/genkit/plugins/google-genai'
  );
}

export const ai = genkit({
  plugins: [
    // Pass the key explicitly to the googleAI plugin. The plugin expects {apiKey} in its options.
    googleAI({apiKey: GEMINI_API_KEY}),
  ],
  model: 'googleai/gemini-2.0-flash',
});
