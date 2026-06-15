"use client"

import Link from "next/link"
import { useSession, signIn, signOut } from "next-auth/react"
import { Logo } from "./logo"

export function Navbar() {
  const { data: session } = useSession()

  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Logo />
        </Link>
        <nav className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            Dashboard
          </Link>
          <Link
            href="/templates/new"
            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            Create
          </Link>
          {session?.user ? (
            <div className="flex items-center gap-3">
              {session.user.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={session.user.image}
                  alt={session.user.name ?? ""}
                  className="h-7 w-7 rounded-full ring-2 ring-slate-100"
                />
              )}
              <button
                onClick={() => signOut()}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button
              onClick={() => signIn("google")}
              className="rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:from-indigo-500 hover:to-violet-500 transition-all"
            >
              Sign In
            </button>
          )}
        </nav>
      </div>
    </header>
  )
}
