import createMiddleware from "next-intl/middleware";
import { routing } from "./routing";

export default createMiddleware(routing);

export const config = {
  // Wykluczamy ścieżki api, _next oraz pliki statyczne
  matcher: ['/', '/(pl|en|de)/:path*', '/((?!_next|_vercel|.*\\..*).*)']
};
