import { Briefcase, TrendingUp, Clock, Target } from 'lucide-react';
import { Card } from '@/components/ui/card';
import type { Application } from '@/lib/types';

interface StatsBarProps {
  applications: Application[];
}

export function StatsBar({ applications }: StatsBarProps) {
  const total = applications.length;
  const responded = applications.filter(a => a.stage !== 'applied').length;
  const responseRate = total > 0 ? Math.round((responded / total) * 100) : 0;

  const now = new Date();
  const avgDays = total > 0
    ? Math.round(
        applications.reduce((sum, a) => {
          const applied = new Date(a.dateApplied);
          const diff = Math.floor((now.getTime() - applied.getTime()) / (1000 * 60 * 60 * 24));
          return sum + diff;
        }, 0) / total
      )
    : 0;

  const offers = applications.filter(a => a.stage === 'offer').length;
  const offerRate = total > 0 ? Math.round((offers / total) * 100) : 0;

  const stats = [
    { label: 'Total Applications', value: total, icon: Briefcase, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Response Rate', value: `${responseRate}%`, icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Avg. Time in Pipeline', value: `${avgDays}d`, icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Offer Rate', value: `${offerRate}%`, icon: Target, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="p-4 border border-border/60 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl ${stat.bg}`}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div>
              <p className="text-2xl font-bold tracking-tight text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground font-medium">{stat.label}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
