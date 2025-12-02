import { Navbar } from "@/components/Navbar";
import { ApplicationSuccess } from "@/components/ApplicationSuccess";
import type { UserRole } from "@/components/VerificationBadge";

interface ApplicationSuccessPageProps {
  userName: string;
  userRole: UserRole;
  gigTitle?: string;
  onLogout: () => void;
}

export default function ApplicationSuccessPage({ userName, userRole, gigTitle, onLogout }: ApplicationSuccessPageProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isLoggedIn={true} userName={userName} onLogout={onLogout} />
      <ApplicationSuccess gigTitle={gigTitle} />
    </div>
  );
}
