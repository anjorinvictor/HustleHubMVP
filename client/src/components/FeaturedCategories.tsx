import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Palette, PenTool, Megaphone, Code, GraduationCap, MoreHorizontal } from "lucide-react";

const categories = [
  { id: "design", name: "Design", icon: Palette, count: 124, color: "text-pink-500" },
  { id: "writing", name: "Writing", icon: PenTool, count: 89, color: "text-blue-500" },
  { id: "marketing", name: "Marketing", icon: Megaphone, count: 56, color: "text-orange-500" },
  { id: "tech", name: "Tech", icon: Code, count: 203, color: "text-green-500" },
  { id: "tutoring", name: "Tutoring", icon: GraduationCap, count: 167, color: "text-purple-500" },
  { id: "other", name: "Other", icon: MoreHorizontal, count: 45, color: "text-gray-500" },
];

export function FeaturedCategories() {
  return (
    <section className="py-20 px-4">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4" data-testid="text-categories-title">
            Browse by Category
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Find the perfect gig in your area of expertise
          </p>
        </div>
        
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link key={category.id} href={`/gigs?category=${category.id}`}>
              <Card className="hover-elevate cursor-pointer group">
                <CardContent className="py-6">
                  <div className="flex items-center gap-4">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-lg bg-muted ${category.color}`}>
                      <category.icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold group-hover:text-primary transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {category.count} gigs available
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
