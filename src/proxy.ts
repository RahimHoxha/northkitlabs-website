// TEMPORARY: delete this file (and revert the noindex flags in src/app/layout.tsx
// and src/app/robots.ts) to launch the site.
//
// Site-wide HTTP Basic Auth gate. Credentials come from the SITE_USER / SITE_PASS
// environment variables; if either is missing the gate denies every request.
import { NextResponse, type NextRequest } from "next/server";

const NOINDEX = "noindex, nofollow";

function timingSafeEqual(a: string, b: string): boolean {
  const encoder = new TextEncoder();
  const left = encoder.encode(a);
  const right = encoder.encode(b);
  if (right.length === 0) return false;

  let mismatch = left.length ^ right.length;

  for (let i = 0; i < left.length; i += 1) {
    mismatch |= (left[i] ?? 0) ^ (right[i % right.length] ?? 0);
  }

  return mismatch === 0;
}

function isAuthorized(header: string | null): boolean {
  const expectedUser = process.env.SITE_USER;
  const expectedPass = process.env.SITE_PASS;

  if (!expectedUser || !expectedPass) return false;
  if (!header?.startsWith("Basic ")) return false;

  let decoded: string;
  try {
    decoded = atob(header.slice(6).trim());
  } catch {
    return false;
  }

  const separator = decoded.indexOf(":");
  if (separator === -1) return false;

  const userMatches = timingSafeEqual(decoded.slice(0, separator), expectedUser);
  const passMatches = timingSafeEqual(decoded.slice(separator + 1), expectedPass);

  return userMatches && passMatches;
}

export default function proxy(request: NextRequest) {
  if (!isAuthorized(request.headers.get("authorization"))) {
    return new NextResponse("Authentication required.", {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="Private", charset="UTF-8"',
        "X-Robots-Tag": NOINDEX,
        "Content-Type": "text/plain; charset=utf-8",
      },
    });
  }

  const response = NextResponse.next();
  response.headers.set("X-Robots-Tag", NOINDEX);

  return response;
}

export const config = {
  matcher: "/:path*",
};
