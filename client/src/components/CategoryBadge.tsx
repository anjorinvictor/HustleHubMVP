import { Badge } from "@/components/ui/badge";
import { 
  Palette, 
  PenTool, 
  Megaphone, 
  Code, 
  GraduationCap, 
  MoreHorizontal,
  type LucideIcon
} from "lucide-react";

export type GigCategory = "design" | "writing" | "marketing" | "tech" | "tutoring" | "other";

const categoryConfig: Record<GigCategory, { label: string; icon: LucideIcon; className: string }> = {
  design: { 
    label: "Design", 
    icon: Palette, 
    className: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300" 
  },
  writing: { 
    label: "Writing", 
    icon: PenTool, 
    className: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300" 
  },
  marketing: { 
    label: "Marketing", 
    icon: Megaphone, 
    className: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300" 
  },
  tech: { 
    label: "Tech", 
    icon: Code, 
    className: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300" 
  },
  tutoring: { 
    label: "Tutoring", 
    icon: GraduationCap, 
    className: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300" 
  },
  other: { 
    label: "Other", 
    icon: MoreHorizontal, 
    className: "bg-gray-100 text-gray-700 dark:bg-gray-800/50 dark:text-gray-300" 
  },
};

interface CategoryBadgeProps {
  category: GigCategory;
  showIcon?: boolean;
}

export function CategoryBadge({ category, showIcon = true }: CategoryBadgeProps) {
  const config = categoryConfig[category];
  const Icon = config.icon;
  
  return (
    <Badge 
      variant="secondary" 
      className={`${config.className} no-default-hover-elevate no-default-active-elevate gap-1`}
      data-testid={`badge-category-${category}`}
    >
      {showIcon && <Icon className="h-3 w-3" />}
      {config.label}
    </Badge>
  );
}
