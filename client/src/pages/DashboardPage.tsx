import { Navbar } from "@/components/Navbar";
import { Dashboard } from "@/components/Dashboard";
import { Footer } from "@/components/Footer";
import type { Gig } from "@/components/GigCard";

interface DashboardPageProps {
  userName: string;
  postedGigs: Gig[];
  appliedGigs: { gig: Gig; status: "pending" | "accepted" | "rejected" }[];
  onLogout: () => void;
}

export default function DashboardPage({ userName, postedGigs, appliedGigs, onLogout }: DashboardPageProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isLoggedIn={true} userName={userName} onLogout={onLogout} />
      <main className="flex-1 bg-muted/30">
        <Dashboard
          userName={userName}
          postedGigs={postedGigs}
          appliedGigs={appliedGigs}
        />
      </main>
      <Footer />
    </div>
  );
}
