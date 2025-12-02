import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, ArrowRight, Home } from "lucide-react";

interface ApplicationSuccessProps {
  gigTitle?: string;
}

export function ApplicationSuccess({ gigTitle }: ApplicationSuccessProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/5 via-background to-primary/10">
      <Card className="w-full max-w-md text-center">
        <CardContent className="pt-12 pb-8 space-y-6">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
            <CheckCircle2 className="h-10 w-10 text-green-600 dark:text-green-400" />
          </div>
          
          <div className="space-y-2">
            <h1 className="text-2xl font-bold" data-testid="text-success-title">
              Application Submitted!
            </h1>
            <p className="text-muted-foreground">
              {gigTitle 
                ? `Your application for "${gigTitle}" has been sent successfully.`
                : "Your application has been sent successfully."
              }
            </p>
            <p className="text-sm text-muted-foreground">
              The gig poster will review your application and get back to you soon.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Link href="/gigs" className="flex-1">
              <Button variant="outline" className="w-full gap-2" data-testid="button-browse-more">
                <ArrowRight className="h-4 w-4" />
                Browse More Gigs
              </Button>
            </Link>
            <Link href="/dashboard" className="flex-1">
              <Button className="w-full gap-2" data-testid="button-go-dashboard">
                <Home className="h-4 w-4" />
                Go to Dashboard
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
