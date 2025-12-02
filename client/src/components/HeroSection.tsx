import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Briefcase, Star } from "lucide-react";
import heroBg from "@assets/generated_images/purple_gradient_hero_background.png";

interface HeroSectionProps {
  isLoggedIn?: boolean;
}

export function HeroSection({ isLoggedIn = false }: HeroSectionProps) {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      
      <div className="relative z-10 mx-auto max-w-4xl px-4 py-20 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-sm">
          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          <span>Trusted by 500+ UNILAG Students</span>
        </div>
        
        <h1 
          className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
          data-testid="text-hero-headline"
        >
          HustleHub – UNILAG Student Gig Marketplace
        </h1>
        
        <p className="mb-8 text-lg text-white/80 sm:text-xl max-w-2xl mx-auto">
          Connect with talented students. Post gigs. Build your portfolio. 
          The campus marketplace where opportunities meet skills.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {isLoggedIn ? (
            <>
              <Link href="/gigs">
                <Button size="lg" className="gap-2" data-testid="button-browse-gigs">
                  Browse Gigs
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/post-gig">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="bg-white/10 border-white/30 text-white backdrop-blur-sm"
                  data-testid="button-post-gig-hero"
                >
                  Post a Gig
                </Button>
              </Link>
            </>
          ) : (
            <>
              <Link href="/register">
                <Button size="lg" className="gap-2" data-testid="button-get-started">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/login">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="bg-white/10 border-white/30 text-white backdrop-blur-sm"
                  data-testid="button-login-hero"
                >
                  Login
                </Button>
              </Link>
            </>
          )}
        </div>
        
        <div className="mt-16 grid grid-cols-3 gap-8 text-white">
          <div className="flex flex-col items-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
              <Users className="h-6 w-6" />
            </div>
            <span className="text-2xl font-bold">500+</span>
            <span className="text-sm text-white/70">Active Users</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
              <Briefcase className="h-6 w-6" />
            </div>
            <span className="text-2xl font-bold">1,200+</span>
            <span className="text-sm text-white/70">Gigs Posted</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
              <Star className="h-6 w-6" />
            </div>
            <span className="text-2xl font-bold">4.8</span>
            <span className="text-sm text-white/70">Avg Rating</span>
          </div>
        </div>
      </div>
    </section>
  );
}
