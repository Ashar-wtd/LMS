import {
  BookOpen,
  ChartLine,
  CircleHelp,
  ClipboardList,
  FolderOpen,
  GraduationCap,
  LayoutDashboard,
  ListChecks,
  MessageCircle,
  NotebookText,
  Target,
  TextSearch,
  TrendingUp,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";
import type { NavIconName } from "@/types/navigation";

const ICONS: Record<NavIconName, LucideIcon> = {
  dashboard: LayoutDashboard,
  tasks: ClipboardList,
  courses: BookOpen,
  message: MessageCircle,
  reports: ChartLine,
  resources: FolderOpen,
  help: CircleHelp,
  evidence: ListChecks,
  journals: NotebookText,
  scorecard: Target,
  classroom: GraduationCap,
  progress: TrendingUp,
  sampling: TextSearch,
};

interface NavIconProps extends LucideProps {
  name: NavIconName;
}

export function NavIcon({ name, ...props }: NavIconProps) {
  const Icon = ICONS[name];
  return <Icon aria-hidden="true" {...props} />;
}
