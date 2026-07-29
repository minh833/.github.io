import React from 'react';
import * as Lucide from 'lucide-react';

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

export const OsIcon: React.FC<IconProps> = ({ name, className = 'w-4 h-4', size = 18 }) => {
  // Map icon names to Lucide icon components
  const iconMap: Record<string, any> = {
    dashboard: Lucide.Activity,
    'workflow-builder': Lucide.GitBranch,
    'agent-marketplace': Lucide.Users,
    'swarm-collaboration': Lucide.MessageSquare,
    'project-generator': Lucide.Wand2,
    'microservices-explorer': Lucide.Layers,
    'org-chart': Lucide.Network,
    'llm-router': Lucide.Cpu,
    'code-editor': Lucide.Code,
    terminal: Lucide.Terminal,
    kanban: Lucide.Kanban,
    gantt: Lucide.Calendar,
    'security-center': Lucide.ShieldCheck,
    'docs-viewer': Lucide.BookOpen,
    close: Lucide.X,
    minimize: Lucide.Minus,
    maximize: Lucide.Maximize2,
    search: Lucide.Search,
    play: Lucide.Play,
    refresh: Lucide.RefreshCw,
    check: Lucide.CheckCircle2,
    alert: Lucide.AlertTriangle,
    dollar: Lucide.DollarSign,
    server: Lucide.Server,
    database: Lucide.Database,
    cloud: Lucide.Cloud,
    shield: Lucide.Shield,
    lock: Lucide.Lock,
    zap: Lucide.Zap,
    plus: Lucide.Plus,
    trash: Lucide.Trash2,
    download: Lucide.Download,
    copy: Lucide.Copy,
    eye: Lucide.Eye,
    setting: Lucide.Settings,
    user: Lucide.User,
    moon: Lucide.Moon,
    sun: Lucide.Sun,
    git: Lucide.GitCommit,
    external: Lucide.ExternalLink
  };

  const IconComponent = iconMap[name] || Lucide.HelpCircle;
  return <IconComponent className={className} size={size} />;
};
