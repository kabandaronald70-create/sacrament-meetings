// auth.ts
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { authConfig } from "./auth.config";

// Simulated Bishopric User
export const BISHOP_EMAIL = "bishop@example.com";
// Generate a real hash for the password "password123" using: node -e "console.log(require('bcryptjs').hashSync('password123', 10))"
const BISHOP_PASSWORD_HASH =
  "$2b$10$i2N4ahscRB7VPPakwqpNeucDUDQRM2N/AYXJclIxBRtPHNs0sKRB6";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        if (credentials.email !== BISHOP_EMAIL) return null;

        const passwordsMatch = await bcrypt.compare(
          credentials.password as string,
          BISHOP_PASSWORD_HASH,
        );

        if (passwordsMatch) {
          return { id: "1", name: "Bishop", email: BISHOP_EMAIL };
        }
        return null;
      },
    }),
  ],
});

export async function isBishop() {
  const session = await auth();
  return session?.user?.email === BISHOP_EMAIL;
}
