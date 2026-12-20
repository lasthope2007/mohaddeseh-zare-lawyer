import { BookOpen, FileText, Landmark, ShieldCheck, Users, type LucideIcon } from 'lucide-react';

const icons: Record<string, LucideIcon> = {
  civil: Landmark,
  family: Users,
  criminal: ShieldCheck,
  contract: FileText,
  term: BookOpen,
};

export default function CategoryIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? BookOpen;
  return <Icon className={className} aria-hidden="true" strokeWidth={1.6} />;
}
