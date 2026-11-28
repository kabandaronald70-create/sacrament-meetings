// auth.config.ts
import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isEditRoute = /^\/meetings\/[^/]+\/edit(?:\/|$)/.test(
        nextUrl.pathname,
      );
      const isProtected =
        nextUrl.pathname.startsWith("/meetings/current") ||
        nextUrl.pathname.startsWith("/meetings/create") ||
        nextUrl.pathname.startsWith("/meetings/new") ||
        isEditRoute;

      if (isProtected) {
        if (isLoggedIn) return true;
        return false; // Redirects to /login
      }

      if (isLoggedIn && nextUrl.pathname === "/login") {
        return Response.redirect(new URL("/meetings", nextUrl));
      }

      return true;
    },
  },
  providers: [],
} satisfies NextAuthConfig;
