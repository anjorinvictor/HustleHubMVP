import { Navbar } from "@/components/Navbar";
import { ApplicationSuccess } from "@/components/ApplicationSuccess";

interface ApplicationSuccessPageProps {
  userName: string;
  gigTitle?: string;
  onLogout: () => void;
}

export default function ApplicationSuccessPage({ userName, gigTitle, onLogout }: ApplicationSuccessPageProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isLoggedIn={true} userName={userName} onLogout={onLogout} />
      <ApplicationSuccess gigTitle={gigTitle} />
    </div>
  );
}
