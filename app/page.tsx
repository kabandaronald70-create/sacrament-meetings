import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-5rem)] flex-col justify-end overflow-hidden px-6 pb-16 pt-12 text-center text-white">
      <Image
        src="/church.webp"
        alt="A church building"
        fill
        priority
        sizes="100vw"
        className="object-cover -z-20"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/85 via-slate-900/35 to-slate-900/10" />
      <div className="relative z-0 mx-auto max-w-4xl">
        <h1 className="mb-4 text-4xl font-bold sm:text-5xl">
          Welcome to the Sacrament Meeting Planner
        </h1>
        <p className="mb-8 text-lg text-slate-100">
          Easily plan, review, and print sacrament meeting agendas for your ward
          or branch.
        </p>
        <Link
          href="/meetings"
          className="inline-block rounded-lg bg-white px-6 py-3 font-semibold text-slate-900 transition-colors hover:bg-slate-100"
        >
          View Upcoming Meetings
        </Link>
      </div>
    </section>
  );
}
