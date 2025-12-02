import { useEffect } from "react";
import { useLocation } from "wouter";
import { Navbar } from "@/components/Navbar";
import { ApplicationSuccess } from "@/components/ApplicationSuccess";
import { useAuth } from "@/hooks/useAuth";
import { Loader2 } from "lucide-react";

export default function ApplicationSuccessPage() {
  const { user, isLoggedIn, isLoading: authLoading, logout } = useAuth();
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
      <ApplicationSuccess />
    </div>
  );
}
