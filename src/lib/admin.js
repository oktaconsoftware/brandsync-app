export const ADMIN_EMAILS = ["your-email@gmail.com"]; // Add your email here

export function isAdmin(session) {
  return session?.user?.email && ADMIN_EMAILS.includes(session.user.email);
}