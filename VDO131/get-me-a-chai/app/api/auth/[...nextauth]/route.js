import NextAuth from 'next-auth';
import GitHubProvider from 'next-auth/providers/github';
import User from '@/models/User';
import connectDb from '@/db/connectDb';

export const authoptions = NextAuth({
    providers: [
        GitHubProvider({
            clientId: process.env.GITHUB_ID,
            clientSecret: process.env.GITHUB_SECRET,
        }),
    ],
    callbacks: {
        async signIn({ user, account, profile, email, credentials }) {
            if (account.provider === 'github') {
                await connectDb();
                const currentUser = await User.findOne({ email: user.email });
                if (!currentUser) {
                    // **THE FIX:** Append a random suffix to the username to ensure it's unique.
                    const randomSuffix = Math.random().toString(36).substring(2, 7);
                    const username = `${user.email.split('@')[0]}-${randomSuffix}`;

                    await User.create({
                        email: user.email,
                        username: username,
                        name: user.name,
                        profilepic: user.image,
                    });
                }
            }
            return true;
        },
        async session({ session, user, token }) {
            await connectDb();
            const dbUser = await User.findOne({ email: session.user.email });
            if (dbUser) {
                session.user.name = dbUser.username;
            }
            return session;
        },
    },
});

export { authoptions as GET, authoptions as POST };
