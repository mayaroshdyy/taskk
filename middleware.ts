import NextAuth from "next-auth"
import { authConfig } from "@/_lib/auth.config"

export default NextAuth(authConfig).auth((req) => {
  if (!req.auth) {
    const { pathname } = req.nextUrl

    const isProtected =
      pathname.startsWith("/dashboard") ||
      pathname.startsWith("/posts/new") ||
      (pathname.startsWith("/posts/") && pathname.endsWith("/edit")) ||
      pathname.startsWith("/settings")

    if (isProtected) {
      return Response.redirect(new URL("/login", req.nextUrl.origin))
    }
  }
})

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)"],
}
