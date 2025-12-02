import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorks } from "@/components/HowItWorks";
import { FeaturedCategories } from "@/components/FeaturedCategories";
import { GigGrid } from "@/components/GigGrid";
import { Footer } from "@/components/Footer";
import type { Gig } from "@/components/GigCard";

interface HomeProps {
  isLoggedIn?: boolean;
  userName?: string;
  onLogout?: () => void;
}

// todo: remove mock functionality
const featuredGigs: Gig[] = [
  {
    id: "1",
    title: "Design a Modern Logo for Tech Startup",
    description: "Looking for a creative designer to create a minimalist logo for my new tech startup. Must be delivered in vector format with multiple color variations.",
    price: 15000,
    category: "design",
    authorName: "Adaeze O.",
    authorInitials: "AO",
    postedAt: "2 hours ago",
  },
  {
    id: "2",
    title: "Write SEO Blog Articles for E-commerce",
    description: "Need 5 well-researched blog articles about fashion and lifestyle. Each article should be 1000+ words with proper SEO optimization.",
    price: 25000,
    category: "writing",
    authorName: "Chidi K.",
    authorInitials: "CK",
    postedAt: "5 hours ago",
  },
  {
    id: "3",
    title: "Build a React Landing Page",
    description: "Need a responsive landing page built with React and Tailwind CSS. Should include hero section, features, pricing, and contact form.",
    price: 50000,
    category: "tech",
    authorName: "Emeka N.",
    authorInitials: "EN",
    postedAt: "1 day ago",
  },
];

export default function Home({ isLoggedIn = false, userName, onLogout }: HomeProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isLoggedIn={isLoggedIn} userName={userName} onLogout={onLogout} />
      <main className="flex-1">
        <HeroSection isLoggedIn={isLoggedIn} />
        <HowItWorks />
        <FeaturedCategories />
        <GigGrid 
          gigs={featuredGigs} 
          title="Featured Gigs" 
          showFilters={false}
          onApply={(id) => console.log("Applied to gig:", id)}
        />
      </main>
      <Footer />
    </div>
  );
}
