import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { addTransaction } from "@/lib/services/treasury-service";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      clubSlug = "lions-paris-doyen",
      accountType = "OEUVRE", // "OEUVRE" | "ADMINISTRATIVE"
      type = "INCOME",        // "INCOME" | "EXPENSE"
      category,
      amount,
      date,
      description,
      receiptUrl,
    } = body;

    if (!category || !amount || !description) {
      return NextResponse.json(
        { error: "Veuillez renseigner tous les champs obligatoires." },
        { status: 400 }
      );
    }

    const club = await prisma.club.findUnique({
      where: { slug: clubSlug },
      include: {
        mandates: { where: { isCurrent: true } },
        fundAccounts: true,
      },
    });

    if (!club || !club.mandates[0]) {
      return NextResponse.json(
        { error: "Club ou mandat actif introuvable." },
        { status: 404 }
      );
    }

    const account = club.fundAccounts.find((a) => a.type === accountType);
    if (!account) {
      return NextResponse.json(
        { error: `Compte de caisse ${accountType} introuvable.` },
        { status: 404 }
      );
    }

    const result = await addTransaction({
      accountId: account.id,
      mandateId: club.mandates[0].id,
      type,
      category,
      amount: parseFloat(amount),
      date: date ? new Date(date) : new Date(),
      description,
      receiptUrl,
    });

    return NextResponse.json({ success: true, ...result });
  } catch (error: any) {
    console.error("Erreur ajout écriture comptable:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
