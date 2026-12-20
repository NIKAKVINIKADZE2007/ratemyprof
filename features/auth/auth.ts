// // auth.ts
// import NextAuth from 'next-auth';
// import Google from 'next-auth/providers/google';
// import Credentials from 'next-auth/providers/credentials';

// export const { handlers, auth, signIn, signOut } = NextAuth({
//   pages: {
//     signIn: '/signin',
//   },
//   providers: [
//     // Automatically picks up AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET
//     Google,
//     Credentials({
//       credentials: {
//         email: {},
//         password: {},
//       },
//       async authorize(credentials) {
//         const email = String(credentials?.email ?? '').trim();
//         const password = String(credentials?.password ?? '');

//         // Replace with your real DB lookup + password hash check
//         const user = await verifyUser(email, password);
//         return user ?? null;
//       },
//     }),
//   ],
// });
