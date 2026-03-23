import { format } from 'date-fns';
import { Building2, Calendar, DollarSign, MoreHorizontal, ArrowRight, Trash2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { Application, Stage } from '@/lib/types';
import { getStageConfig, STAGES } from '@/lib/types';

interface ApplicationCardProps {
  application: Application;
  onUpdateStage: (id: string, stage: Stage) => void;
  onRemove: (id: string) => void;
}

function formatSalary(amount: number) {
  return `$${(amount / 1000).toFixed(0)}k`;
}

const COMPANY_LOGOS: Record<string, string> = {
  'Stripe': '💳',
  'Vercel': '▲',
  'Figma': '🎨',
  'Notion': '📝',
  'Linear': '🔷',
  'Datadog': '🐕',
  'Airbnb': '🏠',
  'Plaid': '🔗',
  'Shopify': '🛍️',
  'Coinbase': '🪙',
  'Meta': '🔵',
  'Google': '🔍',
  'Netflix': '🎬',
};

export function ApplicationCard({ application, onUpdateStage, onRemove }: ApplicationCardProps) {
  const config = getStageConfig(application.stage);
  const emoji = COMPANY_LOGOS[application.company] || '🏢';

  return (
    <Card className={`p-4 border-l-4 ${config.borderColor} shadow-sm hover:shadow-md transition-all duration-200 group cursor-default`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="text-xl flex-shrink-0">{emoji}</span>
          <div className="min-w-0">
            <h4 className="font-semibold text-sm text-foreground truncate">{application.company}</h4>
            <p className="text-xs text-muted-foreground truncate">{application.role}</p>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <ArrowRight className="mr-2 h-4 w-4" />
                Move to Stage
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                {STAGES.map((s) => (
                  <DropdownMenuItem
                    key={s.key}
                    onClick={() => onUpdateStage(application.id, s.key)}
                    disabled={s.key === application.stage}
                  >
                    <span className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: s.color }} />
                    {s.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => onRemove(application.id)} className="text-destructive focus:text-destructive">
              <Trash2 className="mr-2 h-4 w-4" />
              Remove
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <DollarSign className="h-3 w-3" />
          {formatSalary(application.salaryMin)}–{formatSalary(application.salaryMax)}
        </span>
        <span className="flex items-center gap-1">
          <Calendar className="h-3 w-3" />
          {format(new Date(application.dateApplied), 'MMM d')}
        </span>
      </div>
    </Card>
  );
}
