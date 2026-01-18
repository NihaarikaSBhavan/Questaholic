import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { cost, rewardName } = await req.json();
    const userId = (session.user as any).id;

    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user || user.coinBalance < cost) {
      return NextResponse.json({ message: "Insufficient coins" }, { status: 400 });
    }

    // Deduct coins
    await prisma.user.update({
      where: { id: userId },
      data: { coinBalance: { decrement: cost } },
    });

    return NextResponse.json({
      message: `Successfully redeemed ${rewardName}!`,
      code: Math.random().toString(36).substring(2, 10).toUpperCase()
    });
  } catch (error: any) {
    return NextResponse.json(
      { message: "Error redeeming reward", error: error.message },
      { status: 500 }
    );
  }
}
