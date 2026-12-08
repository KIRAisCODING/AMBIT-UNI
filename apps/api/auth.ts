import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  secret: process.env.AUTH_SECRET,
  adapter: PrismaAdapter(prisma),
  pages: {
    signIn: "/",
    signOut: "/",
    error: "/",
  },
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),

  ],
  session: {
    // Database-backed sessions so logout revokes the session server-side.
    // A captured cookie stops working as soon as its session row is deleted.
    strategy: "database",
    maxAge: 60 * 60 * 12,
  },
  callbacks: {
    session({ session, user }) {
      if (session.user && user) {
        session.user.id = user.id;
      }
      return session;
    },
    async redirect({ url, baseUrl }) {
      if (url.startsWith("/") && !url.startsWith("//") && !url.startsWith("/\\")) {
        return `${baseUrl}${url}`;
      }
      try {
        const urlObj = new URL(url);
        const baseObj = new URL(baseUrl);
        if (urlObj.origin === baseObj.origin) {
          return url;
        }
        if (process.env.NODE_ENV !== "production") {
          if (urlObj.hostname === "localhost" || urlObj.hostname === "127.0.0.1") {
            return url;
          }
        }
      } catch {}
      return baseUrl;
    },
  },
  events: {
    async createUser({ user }) {
      await prisma.settings.create({
        data: {
          userId: user.id!,
          userName: user.name || "Senior Product Designer",
          userEmail: user.email!,
          theme: "light",
          dailyReviewReminder: true,
          streakAlerts: true,
          calendarSync: false,
        },
      });
    },
  },
});
