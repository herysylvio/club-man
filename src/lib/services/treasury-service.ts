import { prisma } from "@/lib/prisma";
import { TransactionType } from "@/types";

export async function getClubTreasury(clubId: string, mandateId?: string) {
  const accounts = await prisma.fundAccount.findMany({
    where: { clubId },
    include: {
      transactions: {
        where: mandateId ? { mandateId } : undefined,
        orderBy: { date: "desc" },
      },
    },
  });

  const caisseOeuvre = accounts.find((a) => a.type === "OEUVRE") || {
    id: "",
    type: "OEUVRE",
    name: "Caisse Œuvre",
    currentBalance: 0,
    initialBalance: 0,
    transactions: [],
  };

  const caisseAdmin = accounts.find((a) => a.type === "ADMINISTRATIVE") || {
    id: "",
    type: "ADMINISTRATIVE",
    name: "Caisse Administrative",
    currentBalance: 0,
    initialBalance: 0,
    transactions: [],
  };

  const totalFunds = (caisseOeuvre.currentBalance || 0) + (caisseAdmin.currentBalance || 0);

  // Calcul des entrées et sorties pour le mandat
  const calculateFlow = (transactions: { type: string; amount: number }[]) => {
    const income = transactions
      .filter((t) => t.type === "INCOME")
      .reduce((sum, t) => sum + t.amount, 0);
    const expense = transactions
      .filter((t) => t.type === "EXPENSE")
      .reduce((sum, t) => sum + t.amount, 0);
    return { income, expense, net: income - expense };
  };

  const oeuvreFlow = calculateFlow(caisseOeuvre.transactions || []);
  const adminFlow = calculateFlow(caisseAdmin.transactions || []);

  const allTransactions = [...(caisseOeuvre.transactions || []), ...(caisseAdmin.transactions || [])]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 20);

  return {
    caisseOeuvre,
    caisseAdmin,
    totalFunds,
    oeuvreFlow,
    adminFlow,
    recentTransactions: allTransactions,
  };
}

export async function addTransaction(input: {
  accountId: string;
  mandateId: string;
  type: TransactionType;
  category: string;
  amount: number;
  date: Date;
  description: string;
  receiptUrl?: string;
  createdById?: string;
}) {
  return await prisma.$transaction(async (tx) => {
    const account = await tx.fundAccount.findUnique({
      where: { id: input.accountId },
    });

    if (!account) throw new Error("Compte de caisse non trouvé.");

    const transaction = await tx.transaction.create({
      data: {
        accountId: input.accountId,
        mandateId: input.mandateId,
        type: input.type,
        category: input.category,
        amount: input.amount,
        date: input.date,
        description: input.description,
        receiptUrl: input.receiptUrl,
        createdById: input.createdById,
        status: "VALIDATED",
      },
    });

    // Mettre à jour le solde du compte
    const balanceDelta = input.type === "INCOME" ? input.amount : -input.amount;
    const updatedAccount = await tx.fundAccount.update({
      where: { id: input.accountId },
      data: {
        currentBalance: {
          increment: balanceDelta,
        },
      },
    });

    return { transaction, updatedAccount };
  });
}
