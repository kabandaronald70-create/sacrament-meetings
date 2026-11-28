import Link from "next/link";
import { Suspense } from "react";
import { isBishop } from "@/auth";
import { SignOutButton } from "@/components/sign-out-button";
import CurrentDate from "@/components/current-date";

async function HeaderActions() {
  const bishop = await isBishop();

  return bishop ? (
    <SignOutButton />
  ) : (
    <Link
      href="/login"
      className="rounded-md border border-slate-400 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 transition-colors"
    >
      Sign In
    </Link>
  );
}

function HeaderActionsFallback() {
  return (
    <Link
      href="/login"
      className="rounded-md border border-slate-400 px-4 py-2 text-sm font-semibold text-white"
    >
      Sign In
    </Link>
  );
}

export default function Header() {
  return (
    <header className="bg-slate-800 text-white py-4 shadow-md">
      <div className="container mx-auto flex flex-col items-center justify-between gap-3 px-4 md:flex-row">
        <h1 className="text-2xl font-bold">Sacrament Meeting Planner</h1>

        <CurrentDate />

        <Suspense fallback={<HeaderActionsFallback />}>
          <HeaderActions />
        </Suspense>
      </div>
    </header>
  );
}
