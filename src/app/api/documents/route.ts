import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const clubSlug = searchParams.get("clubSlug") || "lions-paris-doyen";
    const category = searchParams.get("category");

    const club = await prisma.club.findUnique({
      where: { slug: clubSlug },
      include: {
        mandates: { where: { isCurrent: true } },
        documents: {
          where: category ? { category: category as any } : undefined,
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!club) {
      return NextResponse.json({ error: "Club non trouvé" }, { status: 404 });
    }

    return NextResponse.json({ documents: club.documents });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      clubSlug = "lions-paris-doyen",
      title,
      category = "GENERAL",
      fileUrl = "https://docs.google.com/document/d/sample-club-doc",
      fileType = "application/pdf",
      fileSize = 245000,
      visibility = "MEMBERS_ONLY",
      isPublic = false,
    } = body;

    if (!title) {
      return NextResponse.json({ error: "Titre du document obligatoire." }, { status: 400 });
    }

    const club = await prisma.club.findUnique({
      where: { slug: clubSlug },
      include: { mandates: { where: { isCurrent: true } } },
    });

    if (!club) {
      return NextResponse.json({ error: "Club introuvable." }, { status: 404 });
    }

    const doc = await prisma.document.create({
      data: {
        clubId: club.id,
        mandateId: club.mandates[0]?.id || undefined,
        title,
        category,
        fileUrl,
        fileType,
        fileSize,
        visibility,
        isPublic: visibility === "PUBLIC",
      },
    });

    return NextResponse.json({ success: true, document: doc });
  } catch (error: any) {
    console.error("Erreur ajout document:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
