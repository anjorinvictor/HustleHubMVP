import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorks } from "@/components/HowItWorks";
import { FeaturedCategories } from "@/components/FeaturedCategories";
import { GigGrid } from "@/components/GigGrid";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/hooks/useAuth";
import { useGigs } from "@/hooks/useGigs";
import { useLocation } from "wouter";
import type { Gig } from "@/components/GigCard";

export default function Home() {
  const { user, isLoggedIn, logout } = useAuth();
  const { data: gigs, isLoading } = useGigs();
  const [, setLocation] = useLocation();

  const handleLogout = async () => {
    await logout();
    setLocation("/");
  };

  const handleApply = (gigId: string) => {
    if (!isLoggedIn) {
      setLocation("/login");
      return;
    }
    setLocation("/gigs");
  };

  const transformedGigs: Gig[] = (gigs || []).slice(0, 6).map(gig => ({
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
      <Navbar 
        isLoggedIn={isLoggedIn} 
        userName={user?.name?.split(" ")[0]} 
        onLogout={handleLogout} 
      />
      <main className="flex-1">
        <HeroSection isLoggedIn={isLoggedIn} />
        <HowItWorks />
        <FeaturedCategories />
        <GigGrid 
          gigs={transformedGigs} 
          title="Featured Gigs" 
          showFilters={false}
          onApply={handleApply}
          isLoading={isLoading}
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
