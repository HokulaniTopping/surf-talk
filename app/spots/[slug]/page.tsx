import Link from "next/link";
import { notFound } from "next/navigation";
import type { Report, User } from "@prisma/client";
import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";
import { NewReportForm } from "@/components/new-report-form";
import { SignOutButton } from "@/components/sign-out-button";
import { prisma } from "@/lib/prisma";
import { ensureSurfSpots } from "@/lib/spots";

function getDateLabel(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export default async function SpotPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await ensureSurfSpots();

  const [session, spot] = await Promise.all([
    getServerSession(authOptions),
    prisma.surfSpot.findUnique({
      where: { slug },
      include: {
        reports: {
          include: { user: true },
          orderBy: { createdAt: "desc" },
          take: 30,
        },
      },
    }),
  ]);

  if (!spot) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <Link className="text-sm font-medium text-blue-600 hover:underline" href="/">
          ← Back to all spots
        </Link>
        {session?.user ? (
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-600">Aloha, {session.user.name}</span>
            <SignOutButton />
          </div>
        ) : (
          <Link className="text-sm font-medium text-blue-600 hover:underline" href="/login">
            Log in to post
          </Link>
        )}
      </header>

      <section className="mb-8 rounded-xl border border-slate-200 bg-white p-6">
        <h1 className="text-3xl font-bold text-slate-900">{spot.name}</h1>
        <p className="mt-2 text-sm font-medium text-blue-700">{spot.coast}</p>
        <p className="mt-3 text-slate-700">{spot.description}</p>
      </section>

      {session?.user ? (
        <div className="mb-8">
          <NewReportForm spotSlug={spot.slug} />
        </div>
      ) : null}

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-slate-900">Latest reports</h2>
        {spot.reports.length === 0 ? (
          <p className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-5 text-slate-600">
            No reports yet today. Be the first to post what you saw out there.
          </p>
        ) : null}
        {(spot.reports as (Report & { user: User })[]).map((report: Report & { user: User }) => (
          <article className="rounded-lg border border-slate-200 bg-white p-4" key={report.id}>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
              <span>
                <strong className="text-slate-900">{report.user.name}</strong> · {getDateLabel(report.reportDate)}
              </span>
              <span className="rounded-full bg-blue-100 px-3 py-1 font-medium text-blue-700">
                Rating: {report.surfRating}/5
              </span>
            </div>
            <p className="text-slate-800">{report.content}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
