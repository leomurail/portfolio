import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const ADMIN_COOKIE_NAME = "admin_token";
const JWT_ISSUER = "portfolio-backoffice";
const JWT_AUDIENCE = "portfolio-admin";

function getEdgeJwtKey(): Uint8Array | null {
  const secret = process.env.JWT_SECRET?.trim();
  if (!secret) return null;
  return new TextEncoder().encode(secret);
}

async function isValidEdgeToken(token: string): Promise<boolean> {
  const key = getEdgeJwtKey();

  // When JWT_SECRET is not configured (e.g. preview before Secrets setup),
  // Node.js runtime generates an ephemeral per-boot signing key.
  // Verify basic JWT structure at the Edge and rely on full cryptographic + DB
  // verification in AdminLayout and every Server Action in Node.js.
  if (!key) {
    const parts = token.split(".");
    return parts.length === 3 && parts.every((p) => p.length > 0);
  }

  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"],
      issuer: JWT_ISSUER,
      audience: JWT_AUDIENCE,
    });

    return (
      typeof payload.sub === "string" &&
      /^\d+$/.test(payload.sub) &&
      typeof payload.jti === "string" &&
      payload.jti.length > 0 &&
      payload.role === "admin" &&
      typeof payload.ver === "number" &&
      Number.isInteger(payload.ver)
    );
  } catch {
    return false;
  }
}

function withNoStore(response: NextResponse): NextResponse {
  response.headers.set(
    "Cache-Control",
    "no-store, no-cache, must-revalidate, private",
  );
  response.headers.set("Pragma", "no-cache");
  return response;
}

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isAdminRoute = pathname.startsWith("/admin");

  if (!isAdminRoute) {
    return NextResponse.next();
  }

  const adminToken = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const isLoginPage = pathname === "/admin/login";

  if (isLoginPage) {
    // Only auto-redirect from Edge when JWT_SECRET is cryptographically verified here;
    // otherwise LoginPage Server Component performs full Node verification & redirect.
    if (adminToken && getEdgeJwtKey() && (await isValidEdgeToken(adminToken))) {
      return withNoStore(
        NextResponse.redirect(new URL("/admin/projects", request.url)),
      );
    }
    return withNoStore(NextResponse.next());
  }

  if (!adminToken) {
    return withNoStore(
      NextResponse.redirect(new URL("/admin/login", request.url)),
    );
  }

  const valid = await isValidEdgeToken(adminToken);
  if (!valid) {
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("reason", "expired");
    return withNoStore(NextResponse.redirect(loginUrl));
  }

  if (pathname === "/admin") {
    return withNoStore(
      NextResponse.redirect(new URL("/admin/projects", request.url)),
    );
  }

  return withNoStore(NextResponse.next());
}

export const config = {
  matcher: ["/admin/:path*"],
};
