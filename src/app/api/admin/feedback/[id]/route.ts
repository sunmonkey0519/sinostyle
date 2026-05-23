import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    if ((session?.user as any)?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const { status, reply } = await req.json();

    const data: Record<string, string> = {};
    if (status) data.status = status;
    if (reply) data.reply = reply;

    const feedback = await prisma.feedback.update({
      where: { id },
      data,
    });

    return NextResponse.json(feedback);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update feedback" }, { status: 500 });
  }
}