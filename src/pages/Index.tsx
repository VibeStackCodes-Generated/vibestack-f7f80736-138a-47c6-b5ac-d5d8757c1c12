import { useState, useMemo } from 'react';
import { Briefcase } from 'lucide-react';
import { StatsBar } from '@/components/StatsBar';
import { PipelineColumn } from '@/components/PipelineColumn';
import { AddApplicationDialog } from '@/components/AddApplicationDialog';
import { FilterBar } from '@/components/FilterBar';
import { useApplicationStore } from '@/lib/store';
import { STAGES } from '@/lib/types';
import type { Stage } from '@/lib/types';

export default function Index() {
  const { applications, addApplication, removeApplication, updateStage } = useApplicationStore();

  const [stageFilter, setStageFilter] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (stageFilter !== 'all') count++;
    if (dateFrom) count++;
    if (dateTo) count++;
    return count;
  }, [stageFilter, dateFrom, dateTo]);

  const clearFilters = () => {
    setStageFilter('all');
    setDateFrom('');
    setDateTo('');
  };

  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      if (stageFilter !== 'all' && app.stage !== stageFilter) return false;
      if (dateFrom && app.dateApplied < dateFrom) return false;
      if (dateTo && app.dateApplied > dateTo) return false;
      return true;
    });
  }, [applications, stageFilter, dateFrom, dateTo]);

  const stagesToShow = stageFilter === 'all'
    ? STAGES
    : STAGES.filter(s => s.key === stageFilter);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/60 bg-card/80 backdrop-blur-sm sticky top-0 z-30">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary/10">
              <Briefcase className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground tracking-tight">JobFlow</h1>
              <p className="text-xs text-muted-foreground -mt-0.5">Application Tracker</p>
            </div>
          </div>
          <AddApplicationDialog onAdd={addApplication} />
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Stats */}
        <StatsBar applications={applications} />

        {/* Filters */}
        <div className="bg-card rounded-xl border border-border/60 p-4 shadow-sm">
          <FilterBar
            stageFilter={stageFilter}
            onStageFilterChange={setStageFilter}
            dateFrom={dateFrom}
            dateTo={dateTo}
            onDateFromChange={setDateFrom}
            onDateToChange={setDateTo}
            activeFilterCount={activeFilterCount}
            onClearFilters={clearFilters}
          />
        </div>

        {/* Pipeline Board */}
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-4" style={{ minWidth: stagesToShow.length * 300 }}>
            {stagesToShow.map((stageConfig) => (
              <PipelineColumn
                key={stageConfig.key}
                stageConfig={stageConfig}
                applications={filteredApplications.filter(a => a.stage === stageConfig.key)}
                onUpdateStage={updateStage}
                onRemove={removeApplication}
              />
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center py-6 text-xs text-muted-foreground">
          JobFlow — Track your career journey · {applications.length} applications tracked
        </footer>
      </main>
    </div>
  );
}
