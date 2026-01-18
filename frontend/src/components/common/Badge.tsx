import type { ReactNode } from 'react';
import type { Category, Priority } from '../../types';
import { CATEGORY_LABELS, PRIORITY_LABELS } from '../../types';

type BadgeVariant = 'category' | 'priority' | 'default';

interface BadgeProps {
  children?: ReactNode;
  variant?: BadgeVariant;
  category?: Category;
  priority?: Priority;
  className?: string;
}

const categoryColors: Record<Category, string> = {
  planning: 'bg-purple-100 text-purple-800',
  design: 'bg-indigo-100 text-indigo-800',
  implementation: 'bg-blue-100 text-blue-800',
  testing: 'bg-green-100 text-green-800',
  review: 'bg-yellow-100 text-yellow-800',
  debugging: 'bg-orange-100 text-orange-800',
  research: 'bg-cyan-100 text-cyan-800',
  operation: 'bg-gray-100 text-gray-800',
  meeting: 'bg-pink-100 text-pink-800',
  other: 'bg-slate-100 text-slate-800',
};

const priorityColors: Record<Priority, string> = {
  high: 'bg-red-100 text-red-800',
  medium: 'bg-yellow-100 text-yellow-800',
  low: 'bg-green-100 text-green-800',
};

const Badge = ({ children, variant = 'default', category, priority, className = '' }: BadgeProps) => {
  const baseStyles = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium';

  let colorStyles = 'bg-gray-100 text-gray-800';
  let label: ReactNode = children;

  if (variant === 'category' && category) {
    colorStyles = categoryColors[category];
    label = CATEGORY_LABELS[category];
  } else if (variant === 'priority' && priority) {
    colorStyles = priorityColors[priority];
    label = PRIORITY_LABELS[priority];
  }

  return <span className={`${baseStyles} ${colorStyles} ${className}`}>{label}</span>;
};

export default Badge;
