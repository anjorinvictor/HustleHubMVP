import { Navbar } from "@/components/Navbar";
import { LoginForm } from "@/components/AuthForms";

interface LoginPageProps {
  onLogin: (data: { email: string; password: string }) => void;
  isLoading?: boolean;
}

export default function Login({ onLogin, isLoading }: LoginPageProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isLoggedIn={false} />
      <LoginForm onSubmit={onLogin} isLoading={isLoading} />
    </div>
  );
}
