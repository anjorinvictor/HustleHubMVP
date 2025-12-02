import { Navbar } from "@/components/Navbar";
import { PostGigForm } from "@/components/PostGigForm";
import { Footer } from "@/components/Footer";

interface PostGigPageProps {
  userName: string;
  onSubmit: (data: { title: string; description: string; price: string; category: string }) => void;
  isLoading?: boolean;
  onLogout: () => void;
}

export default function PostGigPage({ userName, onSubmit, isLoading, onLogout }: PostGigPageProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isLoggedIn={true} userName={userName} onLogout={onLogout} />
      <main className="flex-1 bg-muted/30">
        <PostGigForm onSubmit={onSubmit} isLoading={isLoading} />
      </main>
      <Footer />
    </div>
  );
}
