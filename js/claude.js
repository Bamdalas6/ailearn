// Live test chat against the Claude API, using the visitor's own key.
// The SDK is loaded only when a live message is first sent.
import { MODELS, systemPrompt } from "./bot.js";

const SDK_URL = "https://esm.sh/@anthropic-ai/sdk@1.17.0";

export async function sendLive({ apiKey, bot, history, onText, signal }) {
  const { default: Anthropic } = await import(SDK_URL);
  const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });

  const params = {
    model: bot.model,
    max_tokens: 64000,
    system: systemPrompt(bot),
    messages: history,
    output_config: { effort: bot.effort },
    cache_control: { type: "ephemeral" },
  };
  // If a safety classifier declines, the API can retry on another model.
  if (MODELS[bot.model].fallback) {
    params.betas = ["server-side-fallback-2026-07-01"];
    params.fallbacks = "default";
  }

  try {
    const stream = client.beta.messages.stream(params, { signal });
    stream.on("text", onText);
    return await stream.finalMessage();
  } catch (error) {
    if (error instanceof Anthropic.AuthenticationError) throw new Error("The API key was rejected.");
    if (error instanceof Anthropic.PermissionDeniedError) throw new Error("This key isn't allowed to use that model.");
    if (error instanceof Anthropic.RateLimitError) throw new Error("Rate limited. Wait a moment and try again.");
    if (error instanceof Anthropic.APIUserAbortError) throw new Error("Stopped.");
    if (error instanceof Anthropic.APIConnectionError) throw new Error("Couldn't reach the Claude API. Check your connection.");
    if (error instanceof Anthropic.APIError) throw new Error(`API error ${error.status ?? ""}: ${error.message}`);
    throw error;
  }
}
