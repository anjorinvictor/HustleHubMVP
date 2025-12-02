import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Building2 } from "lucide-react";

export type UserRole = "student" | "external_client";

interface VerificationBadgeProps {
  role: UserRole;
  isVerified?: boolean;
  size?: "sm" | "default";
}

export function VerificationBadge({ role, isVerified = true, size = "default" }: VerificationBadgeProps) {
  if (!isVerified) return null;

  const isStudent = role === "student";
  
  return (
    <Badge 
      variant="secondary"
      className={`gap-1 no-default-hover-elevate no-default-active-elevate ${
        isStudent 
          ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300" 
          : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300"
      } ${size === "sm" ? "text-xs px-2 py-0.5" : ""}`}
      data-testid={`badge-${role}-verified`}
    >
      {isStudent ? (
        <CheckCircle2 className={size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"} />
      ) : (
        <Building2 className={size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"} />
      )}
      {isStudent ? "Verified Student" : "External Client"}
    </Badge>
  );
}
