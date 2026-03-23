import { useState, useCallback } from 'react';
import type { Application, Stage } from './types';

const INITIAL_APPLICATIONS: Application[] = [
  { id: '1', company: 'Stripe', role: 'Senior Frontend Engineer', salaryMin: 180000, salaryMax: 220000, stage: 'applied', dateApplied: '2025-03-10' },
  { id: '2', company: 'Vercel', role: 'Staff Software Engineer', salaryMin: 200000, salaryMax: 260000, stage: 'applied', dateApplied: '2025-03-12' },
  { id: '3', company: 'Figma', role: 'Product Designer', salaryMin: 160000, salaryMax: 200000, stage: 'applied', dateApplied: '2025-03-08' },
  { id: '4', company: 'Notion', role: 'Full Stack Engineer', salaryMin: 170000, salaryMax: 210000, stage: 'phone_screen', dateApplied: '2025-02-28' },
  { id: '5', company: 'Linear', role: 'Frontend Engineer', salaryMin: 150000, salaryMax: 190000, stage: 'phone_screen', dateApplied: '2025-03-01' },
  { id: '6', company: 'Datadog', role: 'Senior SRE', salaryMin: 190000, salaryMax: 240000, stage: 'interview', dateApplied: '2025-02-15' },
  { id: '7', company: 'Airbnb', role: 'Staff Frontend Engineer', salaryMin: 220000, salaryMax: 280000, stage: 'interview', dateApplied: '2025-02-20' },
  { id: '8', company: 'Plaid', role: 'Backend Engineer', salaryMin: 175000, salaryMax: 215000, stage: 'interview', dateApplied: '2025-02-18' },
  { id: '9', company: 'Shopify', role: 'Senior React Developer', salaryMin: 165000, salaryMax: 205000, stage: 'offer', dateApplied: '2025-01-25' },
  { id: '10', company: 'Coinbase', role: 'Frontend Lead', salaryMin: 210000, salaryMax: 270000, stage: 'offer', dateApplied: '2025-02-01' },
  { id: '11', company: 'Meta', role: 'Software Engineer E5', salaryMin: 250000, salaryMax: 320000, stage: 'rejected', dateApplied: '2025-01-15' },
  { id: '12', company: 'Google', role: 'Senior SWE L5', salaryMin: 230000, salaryMax: 300000, stage: 'rejected', dateApplied: '2025-01-20' },
  { id: '13', company: 'Netflix', role: 'UI Engineer', salaryMin: 240000, salaryMax: 310000, stage: 'rejected', dateApplied: '2025-01-10' },
];

export function useApplicationStore() {
  const [applications, setApplications] = useState<Application[]>(INITIAL_APPLICATIONS);

  const addApplication = useCallback((app: Omit<Application, 'id'>) => {
    setApplications(prev => [
      ...prev,
      { ...app, id: Date.now().toString() },
    ]);
  }, []);

  const removeApplication = useCallback((id: string) => {
    setApplications(prev => prev.filter(a => a.id !== id));
  }, []);

  const updateStage = useCallback((id: string, stage: Stage) => {
    setApplications(prev => prev.map(a => a.id === id ? { ...a, stage } : a));
  }, []);

  return { applications, addApplication, removeApplication, updateStage };
}
