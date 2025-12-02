import { GigGrid } from "../GigGrid";
import type { Gig } from "../GigCard";

export default function GigGridExample() {
  // todo: remove mock functionality
  const mockGigs: Gig[] = [
    {
      id: "1",
      title: "Design a Modern Logo for Tech Startup",
      description: "Looking for a creative designer to create a minimalist logo for my new tech startup. Must be delivered in vector format.",
      price: 15000,
      category: "design",
      authorName: "Adaeze O.",
      authorInitials: "AO",
      postedAt: "2 hours ago",
    },
    {
      id: "2",
      title: "Write SEO Blog Articles for E-commerce Site",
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
      description: "Need a responsive landing page built with React and Tailwind CSS. Should include hero section, features, and contact form.",
      price: 50000,
      category: "tech",
      authorName: "Emeka N.",
      authorInitials: "EN",
      postedAt: "1 day ago",
    },
    {
      id: "4",
      title: "Private Math Tutoring for JAMB",
      description: "Looking for an experienced tutor to help prepare for JAMB mathematics. Sessions twice a week for 2 months.",
      price: 30000,
      category: "tutoring",
      authorName: "Blessing A.",
      authorInitials: "BA",
      postedAt: "3 days ago",
    },
  ];

  return (
    <GigGrid 
      gigs={mockGigs} 
      onApply={(id) => console.log("Applied to gig:", id)} 
    />
  );
}
