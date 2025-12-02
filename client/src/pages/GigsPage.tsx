import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Navbar } from "@/components/Navbar";
import { GigGrid } from "@/components/GigGrid";
import { Footer } from "@/components/Footer";
import { PaymentModal } from "@/components/PaymentModal";
import { useAuth } from "@/hooks/useAuth";
import { useGigs } from "@/hooks/useGigs";
import { useApplyToGig } from "@/hooks/useApplications";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import type { Gig } from "@/components/GigCard";

export default function GigsPage() {
  const { user, isLoggedIn, isLoading: authLoading, logout } = useAuth();
  const { data: gigs, isLoading: gigsLoading } = useGigs();
  const applyMutation = useApplyToGig();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [paymentGig, setPaymentGig] = useState<Gig | null>(null);

  useEffect(() => {
    if (!authLoading && !isLoggedIn) {
      setLocation("/login");
    }
  }, [authLoading, isLoggedIn, setLocation]);

  const handleLogout = async () => {
    await logout();
    setLocation("/");
  };

  const handleApply = async (gigId: string) => {
    if (!user || user.role !== "student") {
      toast({
        title: "Cannot apply",
        description: "Only students can apply for gigs",
        variant: "destructive",
      });
      return;
    }

    try {
      await applyMutation.mutateAsync({ gigId });
      toast({
        title: "Application submitted!",
        description: "Your application has been sent to the gig owner.",
      });
      setLocation("/apply-success");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to apply";
      toast({
        title: "Application failed",
        description: message.includes(":") ? message.split(":")[1].trim() : message,
        variant: "destructive",
      });
    }
  };

  if (authLoading || gigsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return null;

  const isExternalClient = user.role === "external_client";

  const transformedGigs: Gig[] = (gigs || [])
    .filter(gig => gig.status === "open")
    .map(gig => ({
      id: gig.id,
      title: gig.title,
      description: gig.description,
      price: gig.price,
      category: gig.category,
      authorName: gig.author?.name || "Unknown",
      authorInitials: gig.author?.name?.split(" ").map(n => n[0]).join("").toUpperCase() || "??",
      authorRole: gig.author?.role,
      authorVerified: gig.author?.isVerified,
      postedAt: formatTimeAgo(gig.createdAt),
      skills: gig.skills || [],
    }));

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isLoggedIn={true} userName={user.name.split(" ")[0]} onLogout={handleLogout} />
      <main className="flex-1 bg-muted/30">
        <GigGrid 
          gigs={transformedGigs} 
          onApply={isExternalClient ? undefined : handleApply}
          title={isExternalClient ? "Browse Gigs" : "Find Your Next Hustle"}
          isLoading={applyMutation.isPending}
        />
      </main>
      <Footer />

      {paymentGig && (
        <PaymentModal
          isOpen={!!paymentGig}
          onClose={() => setPaymentGig(null)}
          gigTitle={paymentGig.title}
          amount={paymentGig.price}
          onPaymentComplete={() => {
            setPaymentGig(null);
          }}
        />
      )}
    </div>
  );
}

function formatTimeAgo(date: Date | string): string {
  const now = new Date();
  const past = new Date(date);
  const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);
  
  if (diffInSeconds < 60) return "Just now";
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;
  return past.toLocaleDateString();
}
