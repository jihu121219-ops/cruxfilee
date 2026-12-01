import NextAuth from "next-auth";
import Discord from "next-auth/providers/discord";
import { getDiscordConfig } from "@/lib/discord-config";

const discord = getDiscordConfig();

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Discord({
      clientId: discord.clientId,
      clientSecret: discord.clientSecret,
      authorization: { params: { scope: "identify" } }
    })
  ],
  secret: process.env.AUTH_SECRET || "crux-local-development-secret-change-before-deploy",
  trustHost: true,
  session: { strategy: "jwt" },
  callbacks: {
    async session({ session, token }) {
      if (session.user && token.sub) session.user.id = token.sub;
      return session;
    }
  }
});
