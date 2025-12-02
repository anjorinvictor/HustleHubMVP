import { Wallet } from "../Wallet";

export default function WalletExample() {
  // todo: remove mock functionality
  const mockTransactions = [
    {
      id: "1",
      type: "earning" as const,
      amount: 15000,
      description: "Logo Design Project",
      status: "completed" as const,
      date: "Dec 1, 2024",
    },
    {
      id: "2",
      type: "escrow" as const,
      amount: 25000,
      description: "Blog Writing - In Progress",
      status: "pending" as const,
      date: "Nov 28, 2024",
    },
    {
      id: "3",
      type: "withdrawal" as const,
      amount: 20000,
      description: "Bank Transfer",
      status: "completed" as const,
      date: "Nov 25, 2024",
    },
  ];

  return (
    <div className="p-6">
      <Wallet
        pendingBalance={25000}
        clearedBalance={45000}
        withdrawnTotal={120000}
        platformFee={10}
        transactions={mockTransactions}
      />
    </div>
  );
}
