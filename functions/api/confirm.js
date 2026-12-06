import { GET, POST } from "../../api/confirm.js";

const FALLBACK_ORIGIN = "https://weekly-faberon.vercel.app";

function bindEnv(env) {
  if (env && typeof process !== "undefined" && process.env) {
    for (const [k, v] of Object.entries(env)) {
      if (typeof v === "string") process.env[k] = v;
    }
  }
}

async function proxyFallback(request) {
  const url = new URL(request.url);
  const target = new URL(`${url.pathname}${url.search}`, FALLBACK_ORIGIN);
  const headers = new Headers();
  for (const name of ["origin", "content-type", "accept", "accept-language"]) {
    const val = request.headers.get(name);
    if (val) headers.set(name, val);
  }
  const init = { method: request.method, headers };
  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = await request.arrayBuffer();
  }
  return fetch(target, init);
}

export async function onRequestGet(context) {
  bindEnv(context.env);
  if (!context.env?.RESEND_API_KEY) return proxyFallback(context.request);
  return GET(context.request);
}

export async function onRequestPost(context) {
  bindEnv(context.env);
  if (!context.env?.RESEND_API_KEY) return proxyFallback(context.request);
  return POST(context.request);
}
