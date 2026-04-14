import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";
import { prisma } from "@/lib/prisma";

function getDayStart(date: Date) {
  const normalized = new Date(date);
  normalized.setHours(0, 0, 0, 0);
  return normalized;
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "You must be logged in to post." }, { status: 401 });
  }

  const body = (await request.json()) as {
    spotSlug?: string;
    content?: string;
    surfRating?: number;
  };

  const spotSlug = body.spotSlug?.trim();
  const content = body.content?.trim();
  const surfRating = Number(body.surfRating);

  if (!spotSlug || !content || Number.isNaN(surfRating) || surfRating < 1 || surfRating > 5) {
    return NextResponse.json({ error: "Provide a spot, report text, and 1-5 rating." }, { status: 400 });
  }

  const spot = await prisma.surfSpot.findUnique({
    where: { slug: spotSlug },
  });

  if (!spot) {
    return NextResponse.json({ error: "Surf spot not found." }, { status: 404 });
  }

  const reportDate = getDayStart(new Date());

  try {
    await prisma.report.create({
      data: {
        content,
        surfRating,
        reportDate,
        userId: session.user.id,
        spotId: spot.id,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "You already posted for this spot today. Edit support can be added next." },
      { status: 409 },
    );
  }

  return NextResponse.json({ ok: true });
}
