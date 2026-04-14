import Link from "next/link";
import type { Report, SurfSpot, User } from "@prisma/client";
import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";
import { SignOutButton } from "@/components/sign-out-button";
import { prisma } from "@/lib/prisma";
import { ensureSurfSpots } from "@/lib/spots";

function getDateLabel(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(date);
}

export default async function Home() {
  await ensureSurfSpots();
  const [session, spots, recentReports] = await Promise.all([
    getServerSession(authOptions),
    prisma.surfSpot.findMany({
      orderBy: [{ coast: "asc" }, { name: "asc" }],
    }),
    prisma.report.findMany({
      include: {
        user: true,
        spot: true,
      },
      orderBy: { createdAt: "desc" },
      take: 8,
    }),
  ]);

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Oahu Surf Talk</h1>
          <p className="text-slate-600">Daily crowd-sourced reports from each break around the island.</p>
        </div>
        <div className="flex items-center gap-3">
          {session?.user ? (
            <>
              <span className="text-sm text-slate-600">Aloha, {session.user.name}</span>
              <SignOutButton />
            </>
          ) : (
            <>
              <Link className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium hover:bg-slate-50" href="/login">
                Log in
              </Link>
              <Link className="rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-500" href="/signup">
                Sign up
              </Link>
            </>
          )}
        </div>
      </header>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-semibold text-slate-900">Surf spots</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(spots as SurfSpot[]).map((spot: SurfSpot) => (
            <Link className="rounded-xl border border-slate-200 bg-white p-4 hover:border-blue-400" href={`/spots/${spot.slug}`} key={spot.id}>
              <h3 className="text-lg font-semibold text-slate-900">{spot.name}</h3>
              <p className="mt-1 text-sm font-medium text-blue-700">{spot.coast}</p>
              <p className="mt-2 text-sm text-slate-600">{spot.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold text-slate-900">Recent reports</h2>
        <div className="space-y-3">
          {recentReports.length === 0 ? (
            <p className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-5 text-slate-600">
              No reports posted yet. Log in and share what the conditions were like.
            </p>
          ) : null}
          {(recentReports as (Report & { user: User; spot: SurfSpot })[]).map((report: Report & { user: User; spot: SurfSpot }) => (
            <article className="rounded-lg border border-slate-200 bg-white p-4" key={report.id}>
              <p className="text-sm text-slate-600">
                <strong className="text-slate-900">{report.user.name}</strong> at{" "}
                <Link className="font-medium text-blue-700 hover:underline" href={`/spots/${report.spot.slug}`}>
                  {report.spot.name}
                </Link>{" "}
                · {getDateLabel(report.reportDate)} · {report.surfRating}/5
              </p>
              <p className="mt-2 text-slate-800">{report.content}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
