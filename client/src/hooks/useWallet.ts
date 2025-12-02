import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { WalletTransaction } from "@shared/schema";

interface WalletBalance {
  pending: number;
  cleared: number;
  withdrawn: number;
}

export function useWalletBalance() {
  return useQuery<WalletBalance>({
    queryKey: ["/api/wallet"],
  });
}

export function useWalletTransactions() {
  return useQuery<WalletTransaction[]>({
    queryKey: ["/api/wallet/transactions"],
  });
}

export function useWithdraw() {
  return useMutation({
    mutationFn: async (amount: number) => {
      const res = await apiRequest("POST", "/api/wallet/withdraw", { amount });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/wallet"] });
    },
  });
}

export function usePayForGig() {
  return useMutation({
    mutationFn: async (gigId: string) => {
      const res = await apiRequest("POST", `/api/gigs/${gigId}/pay`);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/wallet"] });
      queryClient.invalidateQueries({ queryKey: ["/api/gigs"] });
    },
  });
}

export function useCompleteGig() {
  return useMutation({
    mutationFn: async (gigId: string) => {
      const res = await apiRequest("POST", `/api/gigs/${gigId}/complete`);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/wallet"] });
      queryClient.invalidateQueries({ queryKey: ["/api/gigs"] });
    },
  });
}
