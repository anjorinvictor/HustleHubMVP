import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Briefcase, TrendingUp, DollarSign } from "lucide-react";

interface StatsCardsProps {
  totalUsers: number;
  totalGigs: number;
  totalEarnings: number;
  activeGigs: number;
}

export function StatsCards({ totalUsers, totalGigs, totalEarnings, activeGigs }: StatsCardsProps) {
  const stats = [
    {
      title: "Total Users",
      value: totalUsers.toLocaleString(),
      icon: Users,
      trend: "+12%",
      color: "text-blue-500",
    },
    {
      title: "Total Gigs",
      value: totalGigs.toLocaleString(),
      icon: Briefcase,
      trend: "+8%",
      color: "text-purple-500",
    },
    {
      title: "Active Gigs",
      value: activeGigs.toLocaleString(),
      icon: TrendingUp,
      trend: "+15%",
      color: "text-green-500",
    },
    {
      title: "Total Earnings",
      value: `₦${(totalEarnings / 1000000).toFixed(1)}M`,
      icon: DollarSign,
      trend: "+23%",
      color: "text-yellow-500",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="hover-elevate">
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid={`text-stat-${stat.title.toLowerCase().replace(/\s/g, "-")}`}>
              {stat.value}
            </div>
            <p className="text-xs text-green-600 dark:text-green-400 mt-1">
              {stat.trend} from last month
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
