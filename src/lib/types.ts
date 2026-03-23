export type Stage = 'applied' | 'phone_screen' | 'interview' | 'offer' | 'rejected';

export interface Application {
  id: string;
  company: string;
  role: string;
  salaryMin: number;
  salaryMax: number;
  stage: Stage;
  dateApplied: string;
  notes?: string;
}

export const STAGES: { key: Stage; label: string; color: string; bgLight: string; bgCard: string; borderColor: string }[] = [
  { key: 'applied', label: 'Applied', color: 'hsl(217 91% 50%)', bgLight: 'bg-blue-50', bgCard: 'bg-blue-500/10', borderColor: 'border-blue-400' },
  { key: 'phone_screen', label: 'Phone Screen', color: 'hsl(262 83% 58%)', bgLight: 'bg-purple-50', bgCard: 'bg-purple-500/10', borderColor: 'border-purple-400' },
  { key: 'interview', label: 'Interview', color: 'hsl(30 80% 55%)', bgLight: 'bg-orange-50', bgCard: 'bg-orange-500/10', borderColor: 'border-orange-400' },
  { key: 'offer', label: 'Offer', color: 'hsl(142 71% 45%)', bgLight: 'bg-green-50', bgCard: 'bg-green-500/10', borderColor: 'border-green-400' },
  { key: 'rejected', label: 'Rejected', color: 'hsl(0 84% 60%)', bgLight: 'bg-red-50', bgCard: 'bg-red-500/10', borderColor: 'border-red-400' },
];

export function getStageConfig(stage: Stage) {
  return STAGES.find(s => s.key === stage) || STAGES[0];
}
