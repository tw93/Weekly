import { GET, POST } from "../../api/confirm.js";

function bindEnv(env) {
  if (env && typeof process !== "undefined" && process.env) {
    for (const [k, v] of Object.entries(env)) {
      if (typeof v === "string") process.env[k] = v;
    }
  }
}

export async function onRequestGet(context) {
  bindEnv(context.env);
  return GET(context.request);
}

export async function onRequestPost(context) {
  bindEnv(context.env);
  return POST(context.request);
}
