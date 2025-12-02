import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { GigGrid } from "@/components/GigGrid";
import { Footer } from "@/components/Footer";
import { PaymentModal } from "@/components/PaymentModal";
import type { Gig } from "@/components/GigCard";
import type { UserRole } from "@/components/VerificationBadge";

interface GigsPageProps {
  userName: string;
  userRole: UserRole;
  gigs: Gig[];
  onApply: (gigId: string) => void;
  onLogout: () => void;
}

export default function GigsPage({ userName, userRole, gigs, onApply, onLogout }: GigsPageProps) {
  const [paymentGig, setPaymentGig] = useState<Gig | null>(null);
  const isExternalClient = userRole === "external_client";

  const handlePay = (gigId: string) => {
    const gig = gigs.find(g => g.id === gigId);
    if (gig) setPaymentGig(gig);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isLoggedIn={true} userName={userName} onLogout={onLogout} />
      <main className="flex-1 bg-muted/30">
        <GigGrid 
          gigs={gigs} 
          onApply={isExternalClient ? undefined : onApply}
          title={isExternalClient ? "Hire Talented Students" : "Browse Available Gigs"}
        />
      </main>
      <Footer />

      {paymentGig && (
        <PaymentModal
          isOpen={!!paymentGig}
          onClose={() => setPaymentGig(null)}
          gigTitle={paymentGig.title}
          amount={paymentGig.price}
          onPaymentComplete={() => {
            console.log("Payment completed for:", paymentGig.id);
            setPaymentGig(null);
          }}
        />
      )}
    </div>
  );
}
