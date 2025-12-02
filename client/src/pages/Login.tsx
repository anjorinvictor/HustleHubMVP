import { useLocation } from "wouter";
import { Navbar } from "@/components/Navbar";
import { LoginForm } from "@/components/AuthForms";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useEffect } from "react";

export default function Login() {
  const { login, isLoggingIn, isLoggedIn, loginError } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  useEffect(() => {
    if (isLoggedIn) {
      setLocation("/dashboard");
    }
  }, [isLoggedIn, setLocation]);

  const handleLogin = async (data: { email: string; password: string }) => {
    try {
      await login(data);
      toast({
        title: "Welcome back!",
        description: "You have successfully logged in.",
      });
      setLocation("/dashboard");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Login failed";
      toast({
        title: "Login failed",
        description: message.includes(":") ? message.split(":")[1].trim() : message,
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isLoggedIn={false} />
      <LoginForm onSubmit={handleLogin} isLoading={isLoggingIn} />
    </div>
  );
}
