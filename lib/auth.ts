import { cookies } from "next/headers"

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123"

export async function checkAuth() {
  const cookieStore = await cookies()
  const authToken = cookieStore.get("gym-auth")
  return authToken?.value === "authenticated"
}

export async function setAuthCookie() {
  const cookieStore = await cookies()
  cookieStore.set("gym-auth", "authenticated", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  })
}

export async function clearAuthCookie() {
  const cookieStore = await cookies()
  cookieStore.delete("gym-auth")
}

export function verifyPassword(password: string) {
  return password === ADMIN_PASSWORD
}
