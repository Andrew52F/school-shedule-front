import { type NextRequest, NextResponse } from "next/server";
import { isTokenExpired } from "@/shared/utils/jwt-token";

export function middleware(request: NextRequest) {
  const accessToken = request.cookies.get("accessToken")?.value;
  // Если токена нет ИЛИ он истёк → редиректим
  if (!accessToken || isTokenExpired(accessToken)) {
    const loginUrl = new URL("/?auth=login", request.url);
    const response = NextResponse.redirect(loginUrl);

    // чистим битый токен
    response.cookies.delete("accessToken");
    return response;
  }

  const response = NextResponse.next();

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
