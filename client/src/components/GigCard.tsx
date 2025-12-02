import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { CategoryBadge, type GigCategory } from "./CategoryBadge";
import { Clock } from "lucide-react";

export interface Gig {
  id: string;
  title: string;
  description: string;
  price: number;
  category: GigCategory;
  authorName: string;
  authorInitials: string;
  postedAt: string;
}

interface GigCardProps {
  gig: Gig;
  onApply?: (gigId: string) => void;
  showApplyButton?: boolean;
}

export function GigCard({ gig, onApply, showApplyButton = true }: GigCardProps) {
  return (
    <Card className="flex flex-col h-full hover-elevate" data-testid={`card-gig-${gig.id}`}>
      <CardHeader className="flex flex-row items-start justify-between gap-2 pb-3">
        <CategoryBadge category={gig.category} />
        <span className="text-lg font-bold text-primary" data-testid={`text-price-${gig.id}`}>
          ₦{gig.price.toLocaleString()}
        </span>
      </CardHeader>
      <CardContent className="flex-1 space-y-3">
        <h3 className="font-semibold text-lg leading-tight line-clamp-2" data-testid={`text-title-${gig.id}`}>
          {gig.title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-3" data-testid={`text-description-${gig.id}`}>
          {gig.description}
        </p>
      </CardContent>
      <CardFooter className="flex flex-col gap-3 pt-3 border-t">
        <div className="flex items-center justify-between w-full gap-2">
          <div className="flex items-center gap-2">
            <Avatar className="h-7 w-7">
              <AvatarFallback className="text-xs bg-primary/10 text-primary">
                {gig.authorInitials}
              </AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium" data-testid={`text-author-${gig.id}`}>
              {gig.authorName}
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span>{gig.postedAt}</span>
          </div>
        </div>
        {showApplyButton && (
          <Button 
            className="w-full" 
            onClick={() => onApply?.(gig.id)}
            data-testid={`button-apply-${gig.id}`}
          >
            Apply Now
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
