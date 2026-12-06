import { OPTIONS, POST } from "../../api/subscribe.js";

function bindEnv(env) {
  if (env && typeof process !== "undefined" && process.env) {
    for (const [k, v] of Object.entries(env)) {
      if (typeof v === "string") process.env[k] = v;
    }
  }
}

export async function onRequestOptions(context) {
  bindEnv(context.env);
  return OPTIONS(context.request);
}

export async function onRequestPost(context) {
  bindEnv(context.env);
  return POST(context.request);
}
