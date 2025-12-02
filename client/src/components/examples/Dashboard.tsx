import { Dashboard } from "../Dashboard";
import type { Gig } from "../GigCard";

export default function DashboardExample() {
  // todo: remove mock functionality
  const mockPostedGigs: Gig[] = [
    {
      id: "1",
      title: "Design a Modern Logo for Tech Startup",
      description: "Looking for a creative designer to create a minimalist logo.",
      price: 15000,
      category: "design",
      authorName: "You",
      authorInitials: "YO",
      authorRole: "student",
      authorVerified: true,
      postedAt: "2 hours ago",
    },
  ];

  const mockAppliedGigs: { gig: Gig; status: "pending" | "accepted" | "rejected" }[] = [
    {
      gig: {
        id: "2",
        title: "Write SEO Blog Articles",
        description: "Need 5 well-researched blog articles.",
        price: 25000,
        category: "writing",
        authorName: "Chidi K.",
        authorInitials: "CK",
        authorRole: "external_client",
        authorVerified: true,
        postedAt: "5 hours ago",
      },
      status: "pending",
    },
    {
      gig: {
        id: "3",
        title: "Build a React Landing Page",
        description: "Need a responsive landing page.",
        price: 50000,
        category: "tech",
        authorName: "Emeka N.",
        authorInitials: "EN",
        authorRole: "external_client",
        authorVerified: true,
        postedAt: "1 day ago",
      },
      status: "accepted",
    },
  ];

  return (
    <Dashboard
      userName="Chioma"
      userRole="student"
      isVerified={true}
      postedGigs={mockPostedGigs}
      appliedGigs={mockAppliedGigs}
      walletData={{
        pendingBalance: 25000,
        clearedBalance: 45000,
        withdrawnTotal: 120000,
      }}
      showPlatformStats={true}
    />
  );
}
