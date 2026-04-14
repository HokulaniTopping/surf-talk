import { prisma } from "@/lib/prisma";

export const oahuSpots = [
  {
    name: "Pipeline",
    slug: "pipeline",
    coast: "North Shore",
    description: "Heavy reef break known for powerful barrels.",
  },
  {
    name: "Sunset Beach",
    slug: "sunset-beach",
    coast: "North Shore",
    description: "Long walling waves and big winter surf.",
  },
  {
    name: "Waimea Bay",
    slug: "waimea-bay",
    coast: "North Shore",
    description: "Big-wave bay break that turns on in large swells.",
  },
  {
    name: "Ala Moana Bowls",
    slug: "ala-moana-bowls",
    coast: "South Shore",
    description: "Fast and hollow rights over shallow reef.",
  },
  {
    name: "Diamond Head Cliffs",
    slug: "diamond-head-cliffs",
    coast: "South Shore",
    description: "Consistent trade-wind swell setup with long paddles.",
  },
  {
    name: "Makaha",
    slug: "makaha",
    coast: "West Side",
    description: "Classic point-style reef with clean faces on west swells.",
  },
];

export async function ensureSurfSpots() {
  const count = await prisma.surfSpot.count();
  if (count > 0) {
    return;
  }

  await prisma.surfSpot.createMany({
    data: oahuSpots,
  });
}
