import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GigCard, type Gig } from "./GigCard";
import { Badge } from "@/components/ui/badge";
import { Plus, Briefcase, Send, CheckCircle2 } from "lucide-react";

interface DashboardProps {
  userName: string;
  postedGigs: Gig[];
  appliedGigs: { gig: Gig; status: "pending" | "accepted" | "rejected" }[];
  onApply?: (gigId: string) => void;
}

export function Dashboard({ userName, postedGigs, appliedGigs, onApply }: DashboardProps) {
  return (
    <div className="py-12 px-4">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold" data-testid="text-welcome">
              Welcome back, {userName}!
            </h1>
            <p className="text-muted-foreground mt-1">
              Here's what's happening with your gigs
            </p>
          </div>
          <Link href="/post-gig">
            <Button className="gap-2" data-testid="button-post-new-gig">
              <Plus className="h-4 w-4" />
              Post a New Gig
            </Button>
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Posted Gigs
              </CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-posted-count">
                {postedGigs.length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Applications Sent
              </CardTitle>
              <Send className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-applications-count">
                {appliedGigs.length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Accepted
              </CardTitle>
              <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-accepted-count">
                {appliedGigs.filter((a) => a.status === "accepted").length}
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="posted" className="space-y-6">
          <TabsList>
            <TabsTrigger value="posted" data-testid="tab-posted-gigs">
              My Posted Gigs
            </TabsTrigger>
            <TabsTrigger value="applied" data-testid="tab-applied-gigs">
              My Applications
            </TabsTrigger>
          </TabsList>

          <TabsContent value="posted" className="space-y-4">
            {postedGigs.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                    <Briefcase className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold">No gigs posted yet</h3>
                    <p className="text-muted-foreground">
                      Start earning by posting your first gig
                    </p>
                  </div>
                  <Link href="/post-gig">
                    <Button className="gap-2">
                      <Plus className="h-4 w-4" />
                      Post Your First Gig
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {postedGigs.map((gig) => (
                  <GigCard key={gig.id} gig={gig} showApplyButton={false} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="applied" className="space-y-4">
            {appliedGigs.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                    <Send className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold">No applications yet</h3>
                    <p className="text-muted-foreground">
                      Browse available gigs and start applying
                    </p>
                  </div>
                  <Link href="/gigs">
                    <Button className="gap-2">
                      Browse Gigs
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {appliedGigs.map(({ gig, status }) => (
                  <Card key={gig.id} className="hover-elevate">
                    <CardContent className="py-4">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
                        <div className="space-y-1">
                          <h3 className="font-semibold">{gig.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            Posted by {gig.authorName} • ₦{gig.price.toLocaleString()}
                          </p>
                        </div>
                        <Badge
                          variant={status === "accepted" ? "default" : status === "rejected" ? "destructive" : "secondary"}
                          className="no-default-hover-elevate no-default-active-elevate w-fit"
                        >
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
