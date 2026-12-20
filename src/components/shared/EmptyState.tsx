import type { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function EmptyState({ icon: Icon, title, description }: EmptyStateProps) {
  return (
    <div className="empty-state" data-reveal>
      <span className="empty-state-icon">
        <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
      </span>
      <h3 className="text-lg font-extrabold text-forest-950">{title}</h3>
      <p className="max-w-lg text-sm leading-loose text-ink-mute">{description}</p>
    </div>
  );
}
