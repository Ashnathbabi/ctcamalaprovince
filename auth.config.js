import { ADMIN_ROLE } from "./lib/auth/roles";

const SESSION_MAX_AGE = 60 * 60 * 8;

export const authConfig = {
  trustHost: true,
  session: {
    strategy: "jwt",
    maxAge: SESSION_MAX_AGE,
  },
  pages: {
    signIn: "/admin/login",
  },
  providers: [],
  callbacks: {
    authorized({ auth, request }) {
      const { pathname } = request.nextUrl;
      const isAdministrator = auth?.user?.role === ADMIN_ROLE;
      const isLoginPage = pathname === "/admin/login";

      if (!pathname.startsWith("/admin")) {
        return true;
      }

      if (isLoginPage) {
        if (isAdministrator) {
          return Response.redirect(new URL("/admin", request.nextUrl));
        }

        return true;
      }

      return isAdministrator;
    },
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.username = user.username || "";
        if (user.name) {
          token.name = user.name;
        }
      }

      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
        session.user.username = token.username || "";
        if (token.name) {
          session.user.name = token.name;
        }
      }

      return session;
    },
  },
};
