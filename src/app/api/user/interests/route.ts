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

    const { interests } = await req.json();

    if (!interests || !Array.isArray(interests)) {
      return NextResponse.json({ message: "Invalid interests" }, { status: 400 });
    }

    const userId = (session.user as any).id;

    // Connect user to interests (creating them if they don't exist)
    const user = await prisma.user.update({
      where: { id: userId },
      data: {
        interests: {
          connectOrCreate: interests.map((name: string) => ({
            where: { name },
            create: { name },
          })),
        },
      },
    });

    return NextResponse.json({ message: "Interests updated", user }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { message: "Error updating interests", error: error.message },
      { status: 500 }
    );
  }
}
