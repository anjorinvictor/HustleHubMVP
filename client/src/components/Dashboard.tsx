import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GigCard, type Gig } from "./GigCard";
import { Wallet } from "./Wallet";
import { ApplicantsList } from "./ApplicantsList";
import { VerificationBadge, type UserRole } from "./VerificationBadge";
import { StatsCards } from "./StatsCards";
import { Badge } from "@/components/ui/badge";
import { Plus, Briefcase, Send, CheckCircle2, WalletIcon, Users } from "lucide-react";

interface DashboardProps {
  userName: string;
  userRole: UserRole;
  isVerified?: boolean;
  postedGigs: Gig[];
  appliedGigs: { gig: Gig; status: "pending" | "accepted" | "rejected" }[];
  onApply?: (gigId: string) => void;
  walletData?: {
    pendingBalance: number;
    clearedBalance: number;
    withdrawnTotal: number;
  };
  showPlatformStats?: boolean;
}

export function Dashboard({ 
  userName, 
  userRole,
  isVerified = true,
  postedGigs, 
  appliedGigs, 
  onApply,
  walletData = { pendingBalance: 0, clearedBalance: 0, withdrawnTotal: 0 },
  showPlatformStats = false
}: DashboardProps) {
  const isStudent = userRole === "student";
  const [activeTab, setActiveTab] = useState(isStudent ? "applied" : "posted");

  // todo: remove mock functionality
  const mockApplicants = [
    {
      id: "1",
      name: "Adaeze Okonkwo",
      initials: "AO",
      email: "adaeze@unilag.edu.ng",
      role: "student" as const,
      isVerified: true,
      skills: ["figma", "photoshop", "illustrator"],
      appliedAt: "2 hours ago",
      coverLetter: "I'm a passionate designer with experience in logo design.",
    },
  ];

  const mockTransactions = [
    {
      id: "1",
      type: "earning" as const,
      amount: 15000,
      description: "Logo Design Project",
      status: "completed" as const,
      date: "Dec 1, 2024",
    },
    {
      id: "2",
      type: "escrow" as const,
      amount: 25000,
      description: "Blog Writing - In Progress",
      status: "pending" as const,
      date: "Nov 28, 2024",
    },
  ];

  return (
    <div className="py-12 px-4">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-bold" data-testid="text-welcome">
                Welcome back, {userName}!
              </h1>
              <VerificationBadge role={userRole} isVerified={isVerified} />
            </div>
            <p className="text-muted-foreground">
              {isStudent 
                ? "Find gigs, build your portfolio, and earn while you study"
                : "Post gigs and connect with talented UNILAG students"
              }
            </p>
          </div>
          <Link href="/post-gig">
            <Button className="gap-2" data-testid="button-post-new-gig">
              <Plus className="h-4 w-4" />
              Post a New Gig
            </Button>
          </Link>
        </div>

        {showPlatformStats && (
          <StatsCards
            totalUsers={523}
            totalGigs={1247}
            totalEarnings={15600000}
            activeGigs={89}
          />
        )}

        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {isStudent ? "Applications Sent" : "Posted Gigs"}
              </CardTitle>
              {isStudent ? <Send className="h-4 w-4 text-muted-foreground" /> : <Briefcase className="h-4 w-4 text-muted-foreground" />}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-main-count">
                {isStudent ? appliedGigs.length : postedGigs.length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {isStudent ? "Accepted" : "Total Applicants"}
              </CardTitle>
              {isStudent ? <CheckCircle2 className="h-4 w-4 text-muted-foreground" /> : <Users className="h-4 w-4 text-muted-foreground" />}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-secondary-count">
                {isStudent 
                  ? appliedGigs.filter((a) => a.status === "accepted").length
                  : mockApplicants.length * postedGigs.length
                }
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Wallet Balance
              </CardTitle>
              <WalletIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600 dark:text-green-400" data-testid="text-wallet-balance">
                ₦{walletData.clearedBalance.toLocaleString()}
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList>
            {isStudent ? (
              <>
                <TabsTrigger value="applied" data-testid="tab-applied-gigs">
                  My Applications
                </TabsTrigger>
                <TabsTrigger value="posted" data-testid="tab-posted-gigs">
                  My Posted Gigs
                </TabsTrigger>
              </>
            ) : (
              <>
                <TabsTrigger value="posted" data-testid="tab-posted-gigs">
                  My Posted Gigs
                </TabsTrigger>
                <TabsTrigger value="applicants" data-testid="tab-applicants">
                  Review Applicants
                </TabsTrigger>
              </>
            )}
            <TabsTrigger value="wallet" data-testid="tab-wallet">
              Wallet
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
                      {isStudent ? "Start earning by posting your first gig" : "Post a gig to find talented students"}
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
                  <GigCard key={gig.id} gig={gig} showApplyButton={false} isOwner={true} />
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

          <TabsContent value="applicants" className="space-y-4">
            {postedGigs.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                    <Users className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold">No gigs to review</h3>
                    <p className="text-muted-foreground">
                      Post a gig first to start receiving applications
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {postedGigs.map((gig) => (
                  <ApplicantsList
                    key={gig.id}
                    gigTitle={gig.title}
                    applicants={mockApplicants}
                    onAccept={(id) => console.log("Accepted:", id)}
                    onReject={(id) => console.log("Rejected:", id)}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="wallet" className="space-y-4">
            <Wallet
              pendingBalance={walletData.pendingBalance}
              clearedBalance={walletData.clearedBalance}
              withdrawnTotal={walletData.withdrawnTotal}
              platformFee={10}
              transactions={mockTransactions}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
