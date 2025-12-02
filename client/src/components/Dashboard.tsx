import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GigCard, type Gig } from "./GigCard";
import { Wallet } from "./Wallet";
import { VerificationBadge, type UserRole } from "./VerificationBadge";
import { StatsCards } from "./StatsCards";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Plus, Briefcase, Send, CheckCircle2, WalletIcon, Users, XCircle, FileText, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { usePlatformStats } from "@/hooks/useStats";
import { useWalletTransactions, useWithdraw } from "@/hooks/useWallet";
import { useGigApplications, useUpdateApplicationStatus } from "@/hooks/useApplications";
import { useToast } from "@/hooks/use-toast";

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
  const { data: stats } = usePlatformStats();
  const { data: transactions } = useWalletTransactions();
  const { toast } = useToast();

  const formattedTransactions = (transactions || []).slice(0, 5).map(tx => ({
    id: tx.id,
    type: tx.type as "earning" | "withdrawal" | "escrow",
    amount: tx.amount,
    description: tx.description || "",
    status: tx.status as "pending" | "completed" | "processing",
    date: new Date(tx.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
  }));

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

        {showPlatformStats && stats && (
          <StatsCards
            totalUsers={stats.totalUsers}
            totalGigs={stats.totalGigs}
            totalEarnings={stats.totalEarnings}
            activeGigs={stats.activeGigs}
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
                  : 0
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
                  <GigApplicantsCard key={gig.id} gig={gig} />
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
              transactions={formattedTransactions}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function GigApplicantsCard({ gig }: { gig: Gig }) {
  const { data: applications, isLoading } = useGigApplications(gig.id);
  const updateStatusMutation = useUpdateApplicationStatus();
  const { toast } = useToast();
  const [selectedApplicant, setSelectedApplicant] = useState<any>(null);

  const handleAccept = async (applicationId: string) => {
    try {
      await updateStatusMutation.mutateAsync({ id: applicationId, status: "accepted" });
      toast({
        title: "Applicant accepted",
        description: "The freelancer has been notified.",
      });
      setSelectedApplicant(null);
    } catch (error) {
      toast({
        title: "Failed to accept",
        description: "Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleReject = async (applicationId: string) => {
    try {
      await updateStatusMutation.mutateAsync({ id: applicationId, status: "rejected" });
      toast({
        title: "Applicant rejected",
        description: "The freelancer has been notified.",
      });
      setSelectedApplicant(null);
    } catch (error) {
      toast({
        title: "Failed to reject",
        description: "Please try again.",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">"{gig.title}"</CardTitle>
        </CardHeader>
        <CardContent className="flex justify-center py-8">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </CardContent>
      </Card>
    );
  }

  const applicants = applications || [];

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Applicants for "{gig.title}"</CardTitle>
        </CardHeader>
        <CardContent>
          {applicants.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Users className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No applicants yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {applicants.map((app) => (
                <div 
                  key={app.id}
                  className="flex flex-col sm:flex-row gap-4 p-4 border rounded-lg hover-elevate"
                >
                  <div className="flex items-start gap-3 flex-1">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {app.applicant?.name?.split(" ").map(n => n[0]).join("").toUpperCase() || "??"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-semibold">{app.applicant?.name || "Unknown"}</h4>
                        {app.applicant && (
                          <VerificationBadge role={app.applicant.role} isVerified={app.applicant.isVerified} size="sm" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{app.applicant?.email}</p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {(app.applicant?.skills || []).slice(0, 3).map((skill) => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                        {(app.applicant?.skills?.length || 0) > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{(app.applicant?.skills?.length || 0) - 3}
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        Applied {formatTimeAgo(app.createdAt)}
                      </p>
                    </div>
                  </div>
                  <div className="flex sm:flex-col gap-2 sm:items-end">
                    {app.status === "pending" ? (
                      <>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => setSelectedApplicant(app)}
                        >
                          <FileText className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            className="text-red-600 hover:text-red-700"
                            onClick={() => handleReject(app.id)}
                            disabled={updateStatusMutation.isPending}
                          >
                            <XCircle className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm"
                            onClick={() => handleAccept(app.id)}
                            disabled={updateStatusMutation.isPending}
                          >
                            <CheckCircle2 className="h-4 w-4 mr-1" />
                            Accept
                          </Button>
                        </div>
                      </>
                    ) : (
                      <Badge
                        variant={app.status === "accepted" ? "default" : "destructive"}
                        className="no-default-hover-elevate no-default-active-elevate"
                      >
                        {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={!!selectedApplicant} onOpenChange={() => setSelectedApplicant(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Applicant Details</DialogTitle>
            <DialogDescription>
              Review the applicant's profile and cover letter
            </DialogDescription>
          </DialogHeader>
          {selectedApplicant && (
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-3">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="bg-primary/10 text-primary text-xl">
                    {selectedApplicant.applicant?.name?.split(" ").map((n: string) => n[0]).join("").toUpperCase() || "??"}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold text-lg">{selectedApplicant.applicant?.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedApplicant.applicant?.email}</p>
                  {selectedApplicant.applicant && (
                    <VerificationBadge 
                      role={selectedApplicant.applicant.role} 
                      isVerified={selectedApplicant.applicant.isVerified} 
                      size="sm" 
                    />
                  )}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Skills</h4>
                <div className="flex flex-wrap gap-1">
                  {(selectedApplicant.applicant?.skills || []).map((skill: string) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              {selectedApplicant.coverLetter && (
                <div>
                  <h4 className="font-medium mb-2">Cover Letter</h4>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                    {selectedApplicant.coverLetter}
                  </p>
                </div>
              )}

              <div className="flex gap-2 pt-4">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => handleReject(selectedApplicant.id)}
                  disabled={updateStatusMutation.isPending}
                >
                  <XCircle className="h-4 w-4 mr-2" />
                  Reject
                </Button>
                <Button 
                  className="flex-1"
                  onClick={() => handleAccept(selectedApplicant.id)}
                  disabled={updateStatusMutation.isPending}
                >
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Accept
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

function formatTimeAgo(date: Date | string): string {
  const now = new Date();
  const past = new Date(date);
  const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);
  
  if (diffInSeconds < 60) return "Just now";
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;
  return past.toLocaleDateString();
}
