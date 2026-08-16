import NextAuth from 'next-auth'
import Google from 'next-auth/providers/google'

// Danh sách email được phép chỉnh sửa (5 thành viên nhóm)
const ALLOWED_EMAILS = (process.env.ALLOWED_EMAILS ?? '').split(',').map((e) => e.trim())

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async signIn({ user }) {
      // Chỉ cho phép email trong whitelist đăng nhập
      return ALLOWED_EMAILS.includes(user.email ?? '')
    },
    async session({ session, token }) {
      return session
    },
  },
})
