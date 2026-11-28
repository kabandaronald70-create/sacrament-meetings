import { signOutAction } from "@/lib/auth-actions";

export function SignOutButton() {
  return (
    <form action={signOutAction}>
      <button
        type="submit"
        className="rounded-md border border-slate-400 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
      >
        Sign Out
      </button>
    </form>
  );
}
