import { Navbar } from "@/components/Navbar";
import { RegisterForm } from "@/components/AuthForms";

interface RegisterPageProps {
  onRegister: (data: { name: string; email: string; password: string; confirmPassword: string }) => void;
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
