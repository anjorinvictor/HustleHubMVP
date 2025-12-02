import { useEffect } from "react";
import { useLocation } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/hooks/useAuth";
import { useMyGigs } from "@/hooks/useGigs";
import { useMyApplications, useGigApplications, useUpdateApplicationStatus } from "@/hooks/useApplications";
import { useWalletBalance, useWalletTransactions } from "@/hooks/useWallet";
import { usePlatformStats } from "@/hooks/useStats";
import { Dashboard } from "@/components/Dashboard";
import { Loader2 } from "lucide-react";
import type { Gig } from "@/components/GigCard";

export default function DashboardPage() {
  const { user, isLoggedIn, isLoading: authLoading, logout } = useAuth();
  const { data: myGigs, isLoading: gigsLoading } = useMyGigs();
  const { data: myApplications, isLoading: applicationsLoading } = useMyApplications();
  const { data: walletBalance } = useWalletBalance();
  const { data: stats } = usePlatformStats();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!authLoading && !isLoggedIn) {
      setLocation("/login");
    }
  }, [authLoading, isLoggedIn, setLocation]);

  const handleLogout = async () => {
    await logout();
    setLocation("/");
  };

  if (authLoading || gigsLoading || applicationsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return null;

  const postedGigs: Gig[] = (myGigs || []).map(gig => ({
    id: gig.id,
    title: gig.title,
    description: gig.description,
    price: gig.price,
    category: gig.category,
    authorName: user.name,
    authorInitials: user.name.split(" ").map(n => n[0]).join("").toUpperCase(),
    authorRole: user.role,
    authorVerified: user.isVerified,
    postedAt: formatTimeAgo(gig.createdAt),
    skills: gig.skills || [],
  }));

  const appliedGigs = (myApplications || [])
    .filter(app => app.gig)
    .map(app => ({
      gig: {
        id: app.gig!.id,
        title: app.gig!.title,
        description: app.gig!.description,
        price: app.gig!.price,
        category: app.gig!.category,
        authorName: app.gig!.author?.name || "Unknown",
        authorInitials: app.gig!.author?.name?.split(" ").map(n => n[0]).join("").toUpperCase() || "??",
        authorRole: app.gig!.author?.role,
        authorVerified: app.gig!.author?.isVerified,
        postedAt: formatTimeAgo(app.gig!.createdAt),
        skills: app.gig!.skills || [],
      } as Gig,
      status: app.status,
    }));

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isLoggedIn={true} userName={user.name.split(" ")[0]} onLogout={handleLogout} />
      <main className="flex-1 bg-muted/30">
        <Dashboard
          userName={user.name.split(" ")[0]}
          userRole={user.role}
          isVerified={user.isVerified}
          postedGigs={postedGigs}
          appliedGigs={appliedGigs}
          walletData={{
            pendingBalance: walletBalance?.pending || 0,
            clearedBalance: walletBalance?.cleared || 0,
            withdrawnTotal: walletBalance?.withdrawn || 0,
          }}
          showPlatformStats={true}
        />
      </main>
      <Footer />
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
