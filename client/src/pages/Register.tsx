import { useLocation } from "wouter";
import { Navbar } from "@/components/Navbar";
import { RegisterForm } from "@/components/AuthForms";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useEffect } from "react";
import type { UserRole } from "@shared/schema";

export default function Register() {
  const { register, isRegistering, isLoggedIn } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  useEffect(() => {
    if (isLoggedIn) {
      setLocation("/dashboard");
    }
  }, [isLoggedIn, setLocation]);

  const handleRegister = async (data: { 
    name: string; 
    email: string; 
    password: string; 
    confirmPassword: string; 
    role: UserRole 
  }) => {
    try {
      await register({
        name: data.name,
        email: data.email,
        password: data.password,
        role: data.role,
      });
      toast({
        title: "Account created!",
        description: `Welcome to HustleHub${data.role === "external_client" ? " as an external client" : ""}.`,
      });
      setLocation("/dashboard");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Registration failed";
      toast({
        title: "Registration failed",
        description: message.includes(":") ? message.split(":")[1].trim() : message,
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isLoggedIn={false} />
      <RegisterForm onSubmit={handleRegister} isLoading={isRegistering} />
    </div>
  );
}
