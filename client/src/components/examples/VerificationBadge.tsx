import { VerificationBadge } from "../VerificationBadge";

export default function VerificationBadgeExample() {
  return (
    <div className="flex flex-wrap gap-4">
      <VerificationBadge role="student" isVerified={true} />
      <VerificationBadge role="external_client" isVerified={true} />
      <VerificationBadge role="student" isVerified={true} size="sm" />
      <VerificationBadge role="external_client" isVerified={true} size="sm" />
    </div>
  );
}
