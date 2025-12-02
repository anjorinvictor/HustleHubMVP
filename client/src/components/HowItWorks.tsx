import { Card, CardContent } from "@/components/ui/card";
import { UserPlus, Briefcase, Send, Star } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Create Account",
    description: "Sign up with your UNILAG email and complete your profile",
  },
  {
    icon: Briefcase,
    title: "Post or Browse",
    description: "Post gigs you need done or browse available opportunities",
  },
  {
    icon: Send,
    title: "Connect & Apply",
    description: "Apply for gigs or review applications from talented students",
  },
  {
    icon: Star,
    title: "Deliver & Earn",
    description: "Complete work, build your reputation, and grow your portfolio",
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 px-4 bg-muted/50">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4" data-testid="text-how-it-works-title">
            How It Works
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get started in minutes and connect with fellow UNILAG students
          </p>
        </div>
        
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Card key={index} className="text-center hover-elevate">
              <CardContent className="pt-8 pb-6 space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <step.icon className="h-7 w-7 text-primary" />
                </div>
                <div className="space-y-2">
                  <div className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {index + 1}
                  </div>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
