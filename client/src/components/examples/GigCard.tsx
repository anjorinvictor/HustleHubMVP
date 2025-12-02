import { GigCard, type Gig } from "../GigCard";

export default function GigCardExample() {
  // todo: remove mock functionality
  const mockGig: Gig = {
    id: "1",
    title: "Design a Modern Logo for Tech Startup",
    description: "Looking for a creative designer to create a minimalist logo for my new tech startup. Must be delivered in vector format with multiple variations.",
    price: 15000,
    category: "design",
    authorName: "Adaeze O.",
    authorInitials: "AO",
    postedAt: "2 hours ago",
  };

  return (
    <div className="max-w-sm">
      <GigCard 
        gig={mockGig} 
        onApply={(id) => console.log("Applied to gig:", id)} 
      />
    </div>
  );
}
