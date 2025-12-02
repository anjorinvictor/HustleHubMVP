import { Link } from "wouter";
import { Briefcase } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Briefcase className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold">HustleHub</span>
            </div>
            <p className="text-sm text-muted-foreground">
              The campus marketplace for UNILAG students to connect, 
              collaborate, and grow their skills.
            </p>
          </div>
          
          <div>
            <h4 className="mb-4 font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/gigs" className="text-muted-foreground hover:text-primary transition-colors">
                  Browse Gigs
                </Link>
              </li>
              <li>
                <Link href="/post-gig" className="text-muted-foreground hover:text-primary transition-colors">
                  Post a Gig
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-muted-foreground hover:text-primary transition-colors">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="mb-4 font-semibold">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-muted-foreground">Design</li>
              <li className="text-muted-foreground">Writing</li>
              <li className="text-muted-foreground">Tech</li>
              <li className="text-muted-foreground">Tutoring</li>
            </ul>
          </div>
          
          <div>
            <h4 className="mb-4 font-semibold">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>University of Lagos</li>
              <li>Akoka, Yaba</li>
              <li>Lagos, Nigeria</li>
              <li className="text-primary">hello@hustlehub.ng</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} HustleHub. Made with love for UNILAG students.</p>
        </div>
      </div>
    </footer>
  );
}
