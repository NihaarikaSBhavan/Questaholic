import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function PATCH(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { stepId, isCompleted } = await req.json();

    if (!stepId) {
      return NextResponse.json({ message: "Step ID is required" }, { status: 400 });
    }

    // Update the step
    const updatedStep = await prisma.step.update({
      where: { id: stepId },
      data: { isCompleted },
      include: { quest: { include: { steps: true } } },
    });

    const quest = updatedStep.quest;
    const userId = (session.user as any).id;

    // Check if all steps in the quest are now completed
    const allStepsCompleted = quest.steps.every(s => s.isCompleted);

    if (allStepsCompleted && quest.status !== "COMPLETED") {
      // Mark quest as completed and award coins
      await prisma.$transaction([
        prisma.quest.update({
          where: { id: quest.id },
          data: { status: "COMPLETED" },
        }),
        prisma.user.update({
          where: { id: userId },
          data: { coinBalance: { increment: quest.rewardCoins } },
        }),
      ]);

      return NextResponse.json({
        message: "Step updated and quest completed!",
        step: updatedStep,
        questStatus: "COMPLETED",
        rewardEarned: quest.rewardCoins
      });
    }

    return NextResponse.json({ message: "Step updated", step: updatedStep });
  } catch (error: any) {
    return NextResponse.json(
      { message: "Error updating step", error: error.message },
      { status: 500 }
    );
  }
}
