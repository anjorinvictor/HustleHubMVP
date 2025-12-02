import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Wallet as WalletIcon, ArrowDownLeft, ArrowUpRight, Clock, CheckCircle2, AlertCircle, CreditCard } from "lucide-react";

interface WalletProps {
  pendingBalance: number;
  clearedBalance: number;
  withdrawnTotal: number;
  platformFee?: number;
  transactions?: {
    id: string;
    type: "earning" | "withdrawal" | "escrow";
    amount: number;
    description: string;
    status: "pending" | "completed" | "processing";
    date: string;
  }[];
}

export function Wallet({ 
  pendingBalance, 
  clearedBalance, 
  withdrawnTotal,
  platformFee = 10,
  transactions = []
}: WalletProps) {
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleWithdraw = () => {
    // todo: remove mock functionality
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsWithdrawOpen(false);
      setWithdrawAmount("");
      console.log("Withdrawal processed:", withdrawAmount);
    }, 2000);
  };

  const totalEarnings = pendingBalance + clearedBalance + withdrawnTotal;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Available Balance
            </CardTitle>
            <WalletIcon className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600 dark:text-green-400" data-testid="text-cleared-balance">
              ₦{clearedBalance.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Ready to withdraw</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Pending (Escrow)
            </CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400" data-testid="text-pending-balance">
              ₦{pendingBalance.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Awaiting job completion</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Withdrawn
            </CardTitle>
            <ArrowUpRight className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-withdrawn-total">
              ₦{withdrawnTotal.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Successfully paid out</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Platform Fee
            </CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-platform-fee">
              {platformFee}%
            </div>
            <p className="text-xs text-muted-foreground mt-1">Commission on earnings</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h3 className="font-semibold">Total Lifetime Earnings</h3>
          <p className="text-2xl font-bold text-primary">₦{totalEarnings.toLocaleString()}</p>
        </div>
        <Dialog open={isWithdrawOpen} onOpenChange={setIsWithdrawOpen}>
          <DialogTrigger asChild>
            <Button 
              className="gap-2" 
              disabled={clearedBalance === 0}
              data-testid="button-withdraw"
            >
              <ArrowUpRight className="h-4 w-4" />
              Withdraw Funds
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Withdraw Funds</DialogTitle>
              <DialogDescription>
                Enter the amount you want to withdraw to your bank account.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="amount">Amount (₦)</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="Enter amount"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  max={clearedBalance}
                  data-testid="input-withdraw-amount"
                />
                <p className="text-xs text-muted-foreground">
                  Available: ₦{clearedBalance.toLocaleString()}
                </p>
              </div>
              <Button 
                className="w-full" 
                onClick={handleWithdraw}
                disabled={!withdrawAmount || Number(withdrawAmount) > clearedBalance || isProcessing}
                data-testid="button-confirm-withdraw"
              >
                {isProcessing ? "Processing..." : "Confirm Withdrawal"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {transactions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Transactions</CardTitle>
            <CardDescription>Your latest wallet activity</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {transactions.map((tx) => (
                <div 
                  key={tx.id} 
                  className="flex items-center justify-between py-3 border-b last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full ${
                      tx.type === "earning" 
                        ? "bg-green-100 dark:bg-green-900/30" 
                        : tx.type === "withdrawal"
                        ? "bg-blue-100 dark:bg-blue-900/30"
                        : "bg-yellow-100 dark:bg-yellow-900/30"
                    }`}>
                      {tx.type === "earning" ? (
                        <ArrowDownLeft className="h-5 w-5 text-green-600 dark:text-green-400" />
                      ) : tx.type === "withdrawal" ? (
                        <ArrowUpRight className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      ) : (
                        <Clock className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{tx.description}</p>
                      <p className="text-xs text-muted-foreground">{tx.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${
                      tx.type === "earning" ? "text-green-600 dark:text-green-400" : ""
                    }`}>
                      {tx.type === "earning" ? "+" : tx.type === "withdrawal" ? "-" : ""}₦{tx.amount.toLocaleString()}
                    </p>
                    <Badge 
                      variant="secondary" 
                      className={`text-xs no-default-hover-elevate no-default-active-elevate ${
                        tx.status === "completed" 
                          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
                          : tx.status === "processing"
                          ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
                          : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300"
                      }`}
                    >
                      {tx.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
