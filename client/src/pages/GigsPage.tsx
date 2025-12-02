import { Navbar } from "@/components/Navbar";
import { GigGrid } from "@/components/GigGrid";
import { Footer } from "@/components/Footer";
import type { Gig } from "@/components/GigCard";

interface GigsPageProps {
  userName: string;
  gigs: Gig[];
  onApply: (gigId: string) => void;
  onLogout: () => void;
}

export default function GigsPage({ userName, gigs, onApply, onLogout }: GigsPageProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isLoggedIn={true} userName={userName} onLogout={onLogout} />
      <main className="flex-1 bg-muted/30">
        <GigGrid gigs={gigs} onApply={onApply} title="Browse Available Gigs" />
      </main>
      <Footer />
    </div>
  );
}
