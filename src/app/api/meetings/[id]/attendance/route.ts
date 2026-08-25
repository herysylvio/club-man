import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: meetingId } = await params;
    const body = await req.json();
    const { membershipId, guestName, status, note } = body;

    let attendance;
    if (membershipId) {
      const existing = await prisma.attendance.findFirst({
        where: { meetingId, membershipId },
      });

      if (existing) {
        attendance = await prisma.attendance.update({
          where: { id: existing.id },
          data: {
            status,
            note: note !== undefined ? note : existing.note,
            checkedInAt: new Date(),
          },
        });
      } else {
        attendance = await prisma.attendance.create({
          data: {
            meetingId,
            membershipId,
            status,
            note,
            checkedInAt: new Date(),
          },
        });
      }
    } else if (guestName) {
      attendance = await prisma.attendance.create({
        data: {
          meetingId,
          guestName,
          status: "GUEST",
          note,
          checkedInAt: new Date(),
        },
      });
    }

    return NextResponse.json({ success: true, attendance });
  } catch (error: any) {
    console.error("Erreur enregistrement émargement:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
