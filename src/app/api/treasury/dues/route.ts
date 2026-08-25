import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { memberDuesId, status, amountPaid, notes } = body;

    if (!memberDuesId) {
      return NextResponse.json(
        { error: "Identifiant de cotisation manquant." },
        { status: 400 }
      );
    }

    const updated = await prisma.memberDues.update({
      where: { id: memberDuesId },
      data: {
        status,
        amountPaid: amountPaid !== undefined ? parseFloat(amountPaid) : undefined,
        lastPaymentDate: status === "PAID" ? new Date() : undefined,
        notes,
      },
    });

    return NextResponse.json({ success: true, memberDues: updated });
  } catch (error: any) {
    console.error("Erreur mise à jour cotisation:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
