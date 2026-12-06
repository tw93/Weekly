// Agent content-negotiation and legacy slug redirect parity with vercel.json.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const { pathname } = url;

  if (pathname === "/" || pathname === "/en") {
    if (url.searchParams.get("mode") === "agent") {
      return Response.redirect(new URL("/llms.md", url), 302);
    }
    const accept = context.request.headers.get("accept") || "";
    if (accept.includes("text/markdown")) {
      return Response.redirect(new URL(pathname === "/en" ? "/en/index.md" : "/index.md", url), 302);
    }
  }

  const slugMatch = /^\/posts\/(\d+)-.+$/.exec(pathname);
  if (slugMatch) {
    return Response.redirect(new URL(`/posts/${slugMatch[1]}`, url), 301);
  }

  return context.next();
}
