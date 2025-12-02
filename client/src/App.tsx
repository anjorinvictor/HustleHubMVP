import { useState } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import DashboardPage from "@/pages/DashboardPage";
import GigsPage from "@/pages/GigsPage";
import PostGigPage from "@/pages/PostGigPage";
import ApplicationSuccessPage from "@/pages/ApplicationSuccessPage";
import NotFound from "@/pages/not-found";
import type { Gig } from "@/components/GigCard";
import type { UserRole } from "@/components/VerificationBadge";

// todo: remove mock functionality - this mock data will be replaced with real API calls
const mockAllGigs: Gig[] = [
  {
    id: "1",
    title: "Design a Modern Logo for Tech Startup",
    description: "Looking for a creative designer to create a minimalist logo for my new tech startup. Must be delivered in vector format with multiple variations.",
    price: 15000,
    category: "design",
    authorName: "Adaeze O.",
    authorInitials: "AO",
    authorRole: "external_client",
    authorVerified: true,
    postedAt: "2 hours ago",
    skills: ["logo design", "branding", "illustrator"],
  },
  {
    id: "2",
    title: "Write SEO Blog Articles for E-commerce Site",
    description: "Need 5 well-researched blog articles about fashion and lifestyle. Each article should be 1000+ words with proper SEO optimization.",
    price: 25000,
    category: "writing",
    authorName: "Chidi K.",
    authorInitials: "CK",
    authorRole: "external_client",
    authorVerified: true,
    postedAt: "5 hours ago",
    skills: ["content writing", "seo", "research"],
  },
  {
    id: "3",
    title: "Build a React Landing Page",
    description: "Need a responsive landing page built with React and Tailwind CSS. Should include hero section, features, and contact form.",
    price: 50000,
    category: "tech",
    authorName: "Emeka N.",
    authorInitials: "EN",
    authorRole: "external_client",
    authorVerified: true,
    postedAt: "1 day ago",
    skills: ["react", "tailwindcss", "frontend"],
  },
  {
    id: "4",
    title: "Private Math Tutoring for JAMB",
    description: "Looking for an experienced tutor to help prepare for JAMB mathematics. Sessions twice a week for 2 months.",
    price: 30000,
    category: "tutoring",
    authorName: "Blessing A.",
    authorInitials: "BA",
    authorRole: "student",
    authorVerified: true,
    postedAt: "3 days ago",
    skills: ["mathematics", "tutoring", "jamb"],
  },
  {
    id: "5",
    title: "Social Media Marketing Campaign",
    description: "Need help running a 2-week Instagram marketing campaign for a new clothing brand. Must have experience with content creation.",
    price: 40000,
    category: "marketing",
    authorName: "Tunde M.",
    authorInitials: "TM",
    authorRole: "external_client",
    authorVerified: true,
    postedAt: "4 days ago",
    skills: ["instagram", "social media", "content creation"],
  },
  {
    id: "6",
    title: "Mobile App UI/UX Design",
    description: "Looking for a UI/UX designer to create mockups for a food delivery mobile application. Figma experience required.",
    price: 60000,
    category: "design",
    authorName: "Ngozi I.",
    authorInitials: "NI",
    authorRole: "external_client",
    authorVerified: true,
    postedAt: "5 days ago",
    skills: ["figma", "ui/ux", "mobile design"],
  },
];

function Router() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  // todo: remove mock functionality - state will be replaced with actual auth
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [userRole, setUserRole] = useState<UserRole>("student");
  const [appliedGigTitle, setAppliedGigTitle] = useState("");
  const [postedGigs, setPostedGigs] = useState<Gig[]>([]);
  const [appliedGigs, setAppliedGigs] = useState<{ gig: Gig; status: "pending" | "accepted" | "rejected" }[]>([]);
  
  // todo: remove mock functionality - wallet data
  const [walletData] = useState({
    pendingBalance: 25000,
    clearedBalance: 45000,
    withdrawnTotal: 120000,
  });

  const handleLogin = (data: { email: string; password: string }) => {
    // todo: remove mock functionality - will call actual API
    console.log("Login:", data);
    const name = data.email.split("@")[0];
    setUserName(name.charAt(0).toUpperCase() + name.slice(1));
    // Detect role from email
    const isStudentEmail = data.email.endsWith("@unilag.edu.ng") || data.email.endsWith("@live.unilag.edu.ng");
    setUserRole(isStudentEmail ? "student" : "external_client");
    setIsLoggedIn(true);
    toast({
      title: "Welcome back!",
      description: "You have successfully logged in.",
    });
    setLocation("/dashboard");
  };

  const handleRegister = (data: { name: string; email: string; password: string; confirmPassword: string; role: UserRole }) => {
    // todo: remove mock functionality - will call actual API
    console.log("Register:", data);
    setUserName(data.name.split(" ")[0]);
    setUserRole(data.role);
    setIsLoggedIn(true);
    toast({
      title: "Account created!",
      description: `Welcome to HustleHub${data.role === "external_client" ? " as an external client" : ""}.`,
    });
    setLocation("/dashboard");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName("");
    setUserRole("student");
    setPostedGigs([]);
    setAppliedGigs([]);
    toast({
      title: "Logged out",
      description: "See you next time!",
    });
    setLocation("/");
  };

  const handleApply = (gigId: string) => {
    // todo: remove mock functionality - will call actual API
    const gig = mockAllGigs.find((g) => g.id === gigId);
    if (gig) {
      setAppliedGigTitle(gig.title);
      setAppliedGigs((prev) => [...prev, { gig, status: "pending" }]);
      toast({
        title: "Application submitted!",
        description: `You applied to "${gig.title}"`,
      });
      setLocation("/apply-success");
    }
  };

  const handlePostGig = (data: { title: string; description: string; price: string; category: string }) => {
    // todo: remove mock functionality - will call actual API
    console.log("Post gig:", data);
    const newGig: Gig = {
      id: String(Date.now()),
      title: data.title,
      description: data.description,
      price: Number(data.price),
      category: data.category as Gig["category"],
      authorName: userName,
      authorInitials: userName.slice(0, 2).toUpperCase(),
      authorRole: userRole,
      authorVerified: true,
      postedAt: "Just now",
    };
    setPostedGigs((prev) => [newGig, ...prev]);
    toast({
      title: "Gig posted!",
      description: "Your gig is now live.",
    });
    setLocation("/dashboard");
  };

  // Filter gigs for students - they can apply to external client gigs
  const gigsForStudents = userRole === "student" 
    ? mockAllGigs.filter(g => g.authorRole === "external_client" || g.authorRole === "student")
    : mockAllGigs;

  return (
    <Switch>
      <Route path="/">
        <Home 
          isLoggedIn={isLoggedIn} 
          userName={userName} 
          onLogout={handleLogout} 
        />
      </Route>
      <Route path="/login">
        <Login onLogin={handleLogin} />
      </Route>
      <Route path="/register">
        <Register onRegister={handleRegister} />
      </Route>
      <Route path="/dashboard">
        <DashboardPage
          userName={userName}
          userRole={userRole}
          postedGigs={postedGigs}
          appliedGigs={appliedGigs}
          walletData={walletData}
          onLogout={handleLogout}
        />
      </Route>
      <Route path="/gigs">
        <GigsPage
          userName={userName}
          userRole={userRole}
          gigs={gigsForStudents}
          onApply={handleApply}
          onLogout={handleLogout}
        />
      </Route>
      <Route path="/post-gig">
        <PostGigPage
          userName={userName}
          userRole={userRole}
          onSubmit={handlePostGig}
          onLogout={handleLogout}
        />
      </Route>
      <Route path="/apply-success">
        <ApplicationSuccessPage
          userName={userName}
          userRole={userRole}
          gigTitle={appliedGigTitle}
          onLogout={handleLogout}
        />
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
