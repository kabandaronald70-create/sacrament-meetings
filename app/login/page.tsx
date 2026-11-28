import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/login-form";

export const metadata: Metadata = {
  title: "Bishopric Sign In",
};

export default function LoginPage() {
  return (
    <section className="mx-auto flex min-h-[calc(100svh-11rem)] w-full max-w-6xl items-center px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid w-full overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-900/10 md:min-h-[560px] md:grid-cols-2">
        <div className="relative flex min-h-64 items-end overflow-hidden bg-slate-900 p-8 text-white sm:p-10 md:min-h-full md:p-12">
          <Image
            src="/church.webp"
            alt="Church building"
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/45 to-slate-900/15" />
          <div className="relative z-10 max-w-md">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-200">
              Sacrament Meeting Planner
            </p>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
              Prepare each meeting with care.
            </h2>
            <p className="mt-4 text-sm leading-6 text-slate-200 sm:text-base">
              Sign in to manage meeting agendas and help your ward prepare for
              meaningful worship.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center px-6 py-10 sm:px-12">
          <div className="w-full max-w-md">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              Bishopric portal
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
              Welcome back
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Enter your account details to continue.
            </p>
            <div className="mt-8">
              <LoginForm />
            </div>
            <div className="mt-5 text-center">
              <Link
                href="/"
                className="text-sm font-semibold text-slate-600 transition hover:text-slate-900 hover:underline"
              >
                Back to homepage
              </Link>
            </div>
            <p className="mt-6 text-center text-xs leading-5 text-slate-500">
              This area is for authorized bishopric members.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
