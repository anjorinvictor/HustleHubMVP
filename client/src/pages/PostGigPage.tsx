import { useEffect } from "react";
import { useLocation } from "wouter";
import { Navbar } from "@/components/Navbar";
import { PostGigForm } from "@/components/PostGigForm";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/hooks/useAuth";
import { useCreateGig } from "@/hooks/useGigs";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import type { GigCategory } from "@shared/schema";

export default function PostGigPage() {
  const { user, isLoggedIn, isLoading: authLoading, logout } = useAuth();
  const createGigMutation = useCreateGig();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  useEffect(() => {
    if (!authLoading && !isLoggedIn) {
      setLocation("/login");
    }
  }, [authLoading, isLoggedIn, setLocation]);

  const handleLogout = async () => {
    await logout();
    setLocation("/");
  };

  const handleSubmit = async (data: { title: string; description: string; price: string; category: string }) => {
    try {
      await createGigMutation.mutateAsync({
        title: data.title,
        description: data.description,
        price: Number(data.price),
        category: data.category as GigCategory,
      });
      toast({
        title: "Gig posted!",
        description: "Your gig is now live and visible to students.",
      });
      setLocation("/dashboard");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to post gig";
      toast({
        title: "Failed to post gig",
        description: message.includes(":") ? message.split(":")[1].trim() : message,
        variant: "destructive",
      });
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isLoggedIn={true} userName={user.name.split(" ")[0]} onLogout={handleLogout} />
      <main className="flex-1 bg-muted/30">
        <PostGigForm onSubmit={handleSubmit} isLoading={createGigMutation.isPending} />
      </main>
      <Footer />
    </div>
  );
}
