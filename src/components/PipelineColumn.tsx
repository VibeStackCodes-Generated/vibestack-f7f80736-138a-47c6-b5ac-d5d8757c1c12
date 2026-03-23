import { Badge } from '@/components/ui/badge';
import { ApplicationCard } from './ApplicationCard';
import type { Application, Stage } from '@/lib/types';
import type { STAGES } from '@/lib/types';

interface PipelineColumnProps {
  stageConfig: (typeof STAGES)[number];
  applications: Application[];
  onUpdateStage: (id: string, stage: Stage) => void;
  onRemove: (id: string) => void;
}

export function PipelineColumn({ stageConfig, applications, onUpdateStage, onRemove }: PipelineColumnProps) {
  return (
    <div className="flex flex-col min-w-[280px] max-w-[320px] flex-1">
      <div className={`flex items-center gap-2 mb-3 px-1`}>
        <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: stageConfig.color }} />
        <h3 className="font-semibold text-sm text-foreground">{stageConfig.label}</h3>
        <Badge variant="secondary" className="ml-auto text-xs font-bold px-2 py-0.5 rounded-full">
          {applications.length}
        </Badge>
      </div>

      <div className={`flex-1 rounded-xl p-2.5 ${stageConfig.bgLight} border border-border/40 space-y-2.5 min-h-[200px]`}>
        {applications.length === 0 && (
          <div className="flex items-center justify-center h-24 text-xs text-muted-foreground">
            No applications
          </div>
        )}
        {applications.map((app) => (
          <ApplicationCard
            key={app.id}
            application={app}
            onUpdateStage={onUpdateStage}
            onRemove={onRemove}
          />
        ))}
      </div>
    </div>
  );
}
