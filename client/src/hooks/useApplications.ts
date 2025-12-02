import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Application, Gig, ApplicationStatus } from "@shared/schema";

interface ApplicationWithGig extends Application {
  gig: (Gig & {
    author: {
      id: string;
      name: string;
      role: "student" | "external_client";
      isVerified: boolean;
    } | null;
  }) | null;
}

interface ApplicationWithApplicant extends Application {
  applicant: {
    id: string;
    name: string;
    email: string;
    role: "student" | "external_client";
    isVerified: boolean;
    skills: string[] | null;
  } | null;
}

export function useMyApplications() {
  return useQuery<ApplicationWithGig[]>({
    queryKey: ["/api/applications"],
  });
}

export function useGigApplications(gigId: string) {
  return useQuery<ApplicationWithApplicant[]>({
    queryKey: ["/api/gigs", gigId, "applications"],
    enabled: !!gigId,
  });
}

export function useApplyToGig() {
  return useMutation({
    mutationFn: async ({ gigId, coverLetter }: { gigId: string; coverLetter?: string }) => {
      const res = await apiRequest("POST", `/api/gigs/${gigId}/apply`, { coverLetter });
      return res.json() as Promise<Application>;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/applications"] });
      queryClient.invalidateQueries({ queryKey: ["/api/gigs"] });
    },
  });
}

export function useUpdateApplicationStatus() {
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: ApplicationStatus }) => {
      const res = await apiRequest("PATCH", `/api/applications/${id}/status`, { status });
      return res.json() as Promise<Application>;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/applications"] });
      queryClient.invalidateQueries({ queryKey: ["/api/gigs"] });
    },
  });
}
