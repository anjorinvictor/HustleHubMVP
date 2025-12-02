import { useQuery } from "@tanstack/react-query";

interface PlatformStats {
  totalUsers: number;
  totalGigs: number;
  totalEarnings: number;
  activeGigs: number;
}

export function usePlatformStats() {
  return useQuery<PlatformStats>({
    queryKey: ["/api/stats"],
    staleTime: 1000 * 60,
  });
}
