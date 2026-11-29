import { NextResponse, type NextRequest } from "next/server";

/** "/" has no page: send visitors to /tr or /en based on their browser language. */
export function proxy(request: NextRequest) {
  const preferred = (request.headers.get("accept-language") ?? "").split(",")[0]?.trim().toLowerCase() ?? "";
  const url = request.nextUrl.clone();
  url.pathname = preferred.startsWith("tr") ? "/tr" : "/en";
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/"] };
