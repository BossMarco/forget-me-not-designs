export default async function middleware(request) {
  const accept = request.headers.get("accept") ?? "";
  const markdownIndex = accept.indexOf("text/markdown");
  if (markdownIndex === -1) return;
  const htmlIndex = accept.indexOf("text/html");
  if (htmlIndex !== -1 && htmlIndex < markdownIndex) return;

  const url = new URL(request.url);
  const pathname = url.pathname === "/" ? "/index.md" : `${url.pathname.replace(/\/$/, "")}.md`;
  const headers = {
    "content-type": "text/markdown; charset=utf-8",
    vary: "Accept",
  };

  try {
    const mdRes = await fetch(new URL(pathname, url.origin));
    if (mdRes.ok) {
      return new Response(await mdRes.text(), { status: 200, headers });
    }
  } catch {
    // fall through to the 404 markdown body
  }

  const body = `# Page not found

This page does not exist.

- [Home](/)
- [Sitemap](/sitemap.xml)
- [llms.txt](/llms.txt)
`;
  return new Response(body, { status: 404, headers });
}

export const config = {
  matcher: ["/((?!assets/|_next/static|_next/image|favicon.ico|.*\\..*).*)", "/"],
};
