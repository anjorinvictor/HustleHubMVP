import { Navbar } from "@/components/Navbar";
import { Dashboard } from "@/components/Dashboard";
import { Footer } from "@/components/Footer";
import type { Gig } from "@/components/GigCard";
import type { UserRole } from "@/components/VerificationBadge";

interface DashboardPageProps {
  userName: string;
  userRole: UserRole;
  postedGigs: Gig[];
  appliedGigs: { gig: Gig; status: "pending" | "accepted" | "rejected" }[];
  walletData?: {
    pendingBalance: number;
    clearedBalance: number;
    withdrawnTotal: number;
  };
  onLogout: () => void;
}

export default function DashboardPage({ 
  userName, 
  userRole,
  postedGigs, 
  appliedGigs, 
  walletData,
  onLogout 
}: DashboardPageProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isLoggedIn={true} userName={userName} onLogout={onLogout} />
      <main className="flex-1 bg-muted/30">
        <Dashboard
          userName={userName}
          userRole={userRole}
          isVerified={true}
          postedGigs={postedGigs}
          appliedGigs={appliedGigs}
          walletData={walletData}
          showPlatformStats={true}
        />
      </main>
      <Footer />
    </div>
  );
}
