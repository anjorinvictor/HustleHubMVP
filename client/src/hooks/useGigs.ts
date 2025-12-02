import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Gig, GigCategory } from "@shared/schema";

interface GigWithAuthor extends Gig {
  author: {
    id: string;
    name: string;
    role: "student" | "external_client";
    isVerified: boolean;
  } | null;
}

export function useGigs(filters?: { category?: string; search?: string }) {
  const queryKey = ["/api/gigs"];
  if (filters?.category) queryKey.push(`category=${filters.category}`);
  if (filters?.search) queryKey.push(`search=${filters.search}`);

  return useQuery<GigWithAuthor[]>({
    queryKey,
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filters?.category) params.append("category", filters.category);
      if (filters?.search) params.append("search", filters.search);
      const url = `/api/gigs${params.toString() ? `?${params.toString()}` : ""}`;
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch gigs");
      return res.json();
    },
  });
}

export function useMatchingGigs() {
  return useQuery<GigWithAuthor[]>({
    queryKey: ["/api/gigs/matching"],
  });
}

export function useMyGigs() {
  return useQuery<GigWithAuthor[]>({
    queryKey: ["/api/gigs", "mine"],
    queryFn: async () => {
      const userRes = await fetch("/api/auth/me", { credentials: "include" });
      if (!userRes.ok) throw new Error("Not authenticated");
      const user = await userRes.json();
      const res = await fetch(`/api/gigs?authorId=${user.id}`, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch gigs");
      return res.json();
    },
  });
}

export function useGig(id: string) {
  return useQuery<GigWithAuthor>({
    queryKey: ["/api/gigs", id],
    enabled: !!id,
  });
}

export function useCreateGig() {
  return useMutation({
    mutationFn: async (data: { title: string; description: string; price: number; category: GigCategory; skills?: string[] }) => {
      const res = await apiRequest("POST", "/api/gigs", data);
      return res.json() as Promise<Gig>;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/gigs"] });
    },
  });
}

export function useUpdateGig() {
  return useMutation({
    mutationFn: async ({ id, ...data }: { id: string; title?: string; description?: string; price?: number; category?: GigCategory; skills?: string[]; status?: string }) => {
      const res = await apiRequest("PATCH", `/api/gigs/${id}`, data);
      return res.json() as Promise<Gig>;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/gigs"] });
    },
  });
}
