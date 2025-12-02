import { StatsCards } from "../StatsCards";

export default function StatsCardsExample() {
  return (
    <div className="p-6">
      <StatsCards
        totalUsers={523}
        totalGigs={1247}
        totalEarnings={15600000}
        activeGigs={89}
      />
    </div>
  );
}
