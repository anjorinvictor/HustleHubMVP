import { CategoryBadge, type GigCategory } from "../CategoryBadge";

export default function CategoryBadgeExample() {
  const categories: GigCategory[] = ["design", "writing", "marketing", "tech", "tutoring", "other"];
  
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <CategoryBadge key={cat} category={cat} />
      ))}
    </div>
  );
}
