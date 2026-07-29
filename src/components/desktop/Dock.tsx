import React from 'react';
import { AppId, OSWindow } from '../../types/os';
import { OsIcon } from '../common/Icons';

interface DockItemConfig {
  id: AppId;
  title: string;
  icon: string;
  badge?: string;
  category: string;
}

const DOCK_APPS: DockItemConfig[] = [
  { id: 'dashboard', title: 'Telemetry Dashboard', icon: 'dashboard', category: 'Executive' },
  { id: 'workflow-builder', title: 'Infinite Canvas & Workflows', icon: 'workflow-builder', category: 'Engineering' },
  { id: 'agent-marketplace', title: 'AI Agent Marketplace', icon: 'agent-marketplace', badge: '110+', category: 'Enterprise' },
  { id: 'swarm-collaboration', title: 'Swarm Collaboration Hub', icon: 'swarm-collaboration', category: 'Enterprise' },
  { id: 'project-generator', title: 'Project Generator (GENERATE)', icon: 'project-generator', badge: 'AI', category: 'Engineering' },
  { id: 'microservices-explorer', title: 'Microservices Architecture', icon: 'microservices-explorer', badge: '107', category: 'Architecture' },
  { id: 'org-chart', title: 'Organization Hierarchy', icon: 'org-chart', category: 'Executive' },
  { id: 'llm-router', title: 'Multi-LLM Universal Router', icon: 'llm-router', category: 'AI' },
  { id: 'code-editor', title: 'Enterprise Code Editor', icon: 'code-editor', category: 'Engineering' },
  { id: 'terminal', title: 'OS Terminal & Bash', icon: 'terminal', category: 'DevOps' },
  { id: 'kanban', title: 'Kanban Task Board', icon: 'kanban', category: 'Product' },
  { id: 'gantt', title: 'Sprint Gantt Timeline', icon: 'gantt', category: 'Product' },
  { id: 'security-center', title: 'Zero-Trust Security Center', icon: 'security-center', category: 'Security' },
  { id: 'docs-viewer', title: 'Architecture Library & RFCs', icon: 'docs-viewer', category: 'Docs' }
];

interface DockProps {
  windows: Record<AppId, OSWindow>;
  onOpenApp: (id: AppId) => void;
}

export const Dock: React.FC<DockProps> = ({ windows, onOpenApp }) => {
  return (
    <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 max-w-[96vw] overflow-x-auto">
      <div className="flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-os-card/80 backdrop-blur-xl border border-os-border shadow-2xl">
        {DOCK_APPS.map(item => {
          const win = windows[item.id];
          const isOpen = win?.isOpen;
          const isMinimized = win?.isMinimized;

          return (
            <div key={item.id} className="relative group">
              <button
                onClick={() => onOpenApp(item.id)}
                className={`relative p-2.5 rounded-xl transition-all duration-200 flex flex-col items-center justify-center hover:scale-110 hover:-translate-y-1 ${
                  isOpen && !isMinimized
                    ? 'bg-blue-600/30 text-blue-400 border border-blue-500/50 shadow-lg shadow-blue-500/20'
                    : isOpen && isMinimized
                    ? 'bg-gray-800/80 text-gray-400 border border-gray-700'
                    : 'bg-transparent text-gray-300 hover:bg-os-hover hover:text-white'
                }`}
              >
                <OsIcon name={item.icon} size={20} />

                {item.badge && (
                  <span className="absolute -top-1 -right-1 px-1 py-0.5 text-[9px] font-bold bg-blue-600 text-white rounded-full leading-none shadow">
                    {item.badge}
                  </span>
                )}
              </button>

              {/* Open Indicator Dot */}
              {isOpen && (
                <div
                  className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${
                    isMinimized ? 'bg-gray-400' : 'bg-blue-400'
                  }`}
                />
              )}

              {/* Tooltip Label */}
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-gray-900 border border-gray-700 text-gray-200 text-[11px] font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl z-50">
                {item.title}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
