import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { NextResponse } from "next/server";
import { QUEST_TEMPLATES, getWeekNumber } from "@/lib/quests";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const now = new Date();
    const weekNumber = getWeekNumber(now);
    const year = now.getFullYear();

    // Check if user already has a quest for this week
    let quest = await prisma.quest.findFirst({
      where: {
        userId,
        weekNumber,
        year,
      },
      include: {
        steps: true,
      },
    });

    if (!quest) {
      // Get user interests
      const user = await prisma.user.findUnique({
        where: { id: userId },
        include: { interests: true },
      });

      if (!user || user.interests.length === 0) {
        return NextResponse.json({ message: "No interests found" }, { status: 404 });
      }

      // Pick a random interest from user's list
      const randomInterest = user.interests[Math.floor(Math.random() * user.interests.length)].name;

      // Find templates for that interest
      const templates = QUEST_TEMPLATES.filter(t => t.interest === randomInterest);
      const template = templates.length > 0
        ? templates[Math.floor(Math.random() * templates.length)]
        : QUEST_TEMPLATES[Math.floor(Math.random() * QUEST_TEMPLATES.length)];

      // Create new quest
      quest = await prisma.quest.create({
        data: {
          title: template.title,
          description: template.description,
          rewardCoins: template.rewardCoins,
          weekNumber,
          year,
          userId,
          steps: {
            create: template.steps.map(s => ({
              title: s.title,
              description: s.description,
              dayNumber: s.dayNumber,
            })),
          },
        },
        include: {
          steps: true,
        },
      });
    }

    return NextResponse.json(quest);
  } catch (error: any) {
    return NextResponse.json(
      { message: "Error fetching quest", error: error.message },
      { status: 500 }
    );
  }
}
