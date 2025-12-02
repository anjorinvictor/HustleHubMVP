import { Navbar } from "@/components/Navbar";
import { RegisterForm } from "@/components/AuthForms";
import type { UserRole } from "@/components/VerificationBadge";

interface RegisterPageProps {
  onRegister: (data: { name: string; email: string; password: string; confirmPassword: string; role: UserRole }) => void;
  isLoading?: boolean;
}

export default function Register({ onRegister, isLoading }: RegisterPageProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isLoggedIn={false} />
      <RegisterForm onSubmit={onRegister} isLoading={isLoading} />
    </div>
  );
}
