import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { VerificationBadge, type UserRole } from "./VerificationBadge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CheckCircle2, XCircle, User, Mail, FileText } from "lucide-react";

interface Applicant {
  id: string;
  name: string;
  initials: string;
  email: string;
  role: UserRole;
  isVerified: boolean;
  skills: string[];
  appliedAt: string;
  coverLetter?: string;
}

interface ApplicantsListProps {
  gigTitle: string;
  applicants: Applicant[];
  onAccept: (applicantId: string) => void;
  onReject: (applicantId: string) => void;
}

export function ApplicantsList({ gigTitle, applicants, onAccept, onReject }: ApplicantsListProps) {
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null);

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Applicants for "{gigTitle}"</CardTitle>
        </CardHeader>
        <CardContent>
          {applicants.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <User className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No applicants yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {applicants.map((applicant) => (
                <div 
                  key={applicant.id}
                  className="flex flex-col sm:flex-row gap-4 p-4 border rounded-lg hover-elevate"
                >
                  <div className="flex items-start gap-3 flex-1">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {applicant.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-semibold">{applicant.name}</h4>
                        <VerificationBadge role={applicant.role} isVerified={applicant.isVerified} size="sm" />
                      </div>
                      <p className="text-sm text-muted-foreground">{applicant.email}</p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {applicant.skills.slice(0, 3).map((skill) => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                        {applicant.skills.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{applicant.skills.length - 3}
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        Applied {applicant.appliedAt}
                      </p>
                    </div>
                  </div>
                  <div className="flex sm:flex-col gap-2 sm:items-end">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => setSelectedApplicant(applicant)}
                      data-testid={`button-view-applicant-${applicant.id}`}
                    >
                      <FileText className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="text-red-600 hover:text-red-700"
                        onClick={() => onReject(applicant.id)}
                        data-testid={`button-reject-${applicant.id}`}
                      >
                        <XCircle className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm"
                        onClick={() => onAccept(applicant.id)}
                        data-testid={`button-accept-${applicant.id}`}
                      >
                        <CheckCircle2 className="h-4 w-4 mr-1" />
                        Accept
                      </Button>
                    </div>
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
                    {selectedApplicant.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold text-lg">{selectedApplicant.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    {selectedApplicant.email}
                  </div>
                  <VerificationBadge 
                    role={selectedApplicant.role} 
                    isVerified={selectedApplicant.isVerified} 
                    size="sm" 
                  />
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Skills</h4>
                <div className="flex flex-wrap gap-1">
                  {selectedApplicant.skills.map((skill) => (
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
                  onClick={() => {
                    onReject(selectedApplicant.id);
                    setSelectedApplicant(null);
                  }}
                >
                  <XCircle className="h-4 w-4 mr-2" />
                  Reject
                </Button>
                <Button 
                  className="flex-1"
                  onClick={() => {
                    onAccept(selectedApplicant.id);
                    setSelectedApplicant(null);
                  }}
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
