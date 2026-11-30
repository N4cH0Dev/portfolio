import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Next.js 16: `middleware` is now `proxy`. Detects the visitor's language from
// Accept-Language (and the NEXT_LOCALE cookie once they pick one) and redirects
// "/" to "/es" or "/en".
export default createMiddleware(routing);

export const config = {
  // Skip API routes, Next internals and any path with a file extension (/cv/*.pdf, favicon, etc.)
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};
