import React, { useState, useEffect } from 'react';
import { AppId, OSWindow, OSNotification } from '../../types/os';
import { INITIAL_ENTERPRISE_METRICS } from '../../data/mockTelemetry';
import { SwarmEngine } from '../../orchestration/SwarmEngine';
import { TopBar } from './TopBar';
import { Dock } from './Dock';
import { WindowFrame } from './WindowFrame';
import { DashboardApp } from '../apps/DashboardApp';
import { InfiniteCanvasApp } from '../apps/InfiniteCanvasApp';
import { AgentMarketplaceApp } from '../apps/AgentMarketplaceApp';
import { SwarmCollaborationApp } from '../apps/SwarmCollaborationApp';
import { ProjectGeneratorApp } from '../apps/ProjectGeneratorApp';
import { MicroservicesExplorerApp } from '../apps/MicroservicesExplorerApp';
import { OrganizationChartApp } from '../apps/OrganizationChartApp';
import { LLMRouterApp } from '../apps/LLMRouterApp';
import { CodeEditorApp } from '../apps/CodeEditorApp';
import { TerminalApp } from '../apps/TerminalApp';
import { KanbanApp } from '../apps/KanbanApp';
import { GanttApp } from '../apps/GanttApp';
import { SecurityCenterApp } from '../apps/SecurityCenterApp';
import { DocsViewerApp } from '../apps/DocsViewerApp';
import { Modal } from '../common/Modal';
import { OsIcon } from '../common/Icons';

const createDefaultWindows = (): Record<AppId, OSWindow> => ({
  dashboard: {
    id: 'dashboard',
    title: 'Enterprise Real-Time Telemetry Dashboard',
    icon: 'dashboard',
    isOpen: true,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 40, y: 60 },
    size: { width: 1100, height: 740 }
  },
  'workflow-builder': {
    id: 'workflow-builder',
    title: 'Infinite Canvas & Visual Workflow Engine',
    icon: 'workflow-builder',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 5,
    position: { x: 100, y: 80 },
    size: { width: 1200, height: 760 }
  },
  'agent-marketplace': {
    id: 'agent-marketplace',
    title: 'AI Agent Registry & Enterprise Marketplace',
    icon: 'agent-marketplace',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 5,
    position: { x: 140, y: 100 },
    size: { width: 1150, height: 750 }
  },
  'swarm-collaboration': {
    id: 'swarm-collaboration',
    title: 'Multi-Agent Autonomous Collaboration & Swarm Hub',
    icon: 'swarm-collaboration',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 5,
    position: { x: 180, y: 120 },
    size: { width: 1050, height: 700 }
  },
  'project-generator': {
    id: 'project-generator',
    title: 'Autonomous Project Generation Engine (GENERATE)',
    icon: 'project-generator',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 5,
    position: { x: 200, y: 140 },
    size: { width: 1150, height: 740 }
  },
  'microservices-explorer': {
    id: 'microservices-explorer',
    title: 'Distributed Microservices Architecture Catalog (107 Services)',
    icon: 'microservices-explorer',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 5,
    position: { x: 80, y: 90 },
    size: { width: 1200, height: 760 }
  },
  'org-chart': {
    id: 'org-chart',
    title: 'AGI Company OS — Autonomous Organization Hierarchy',
    icon: 'org-chart',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 5,
    position: { x: 120, y: 110 },
    size: { width: 1180, height: 750 }
  },
  'llm-router': {
    id: 'llm-router',
    title: 'Multi-LLM Universal Router & Model Benchmark Hub',
    icon: 'llm-router',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 5,
    position: { x: 160, y: 130 },
    size: { width: 1150, height: 750 }
  },
  'code-editor': {
    id: 'code-editor',
    title: 'Enterprise Code Editor & Sandbox Runtime',
    icon: 'code-editor',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 5,
    position: { x: 140, y: 110 },
    size: { width: 1100, height: 720 }
  },
  terminal: {
    id: 'terminal',
    title: 'OS Command-Line Terminal & Bash',
    icon: 'terminal',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 5,
    position: { x: 220, y: 150 },
    size: { width: 950, height: 600 }
  },
  kanban: {
    id: 'kanban',
    title: 'Autonomous Agent Swarm Kanban Board',
    icon: 'kanban',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 5,
    position: { x: 100, y: 100 },
    size: { width: 1200, height: 740 }
  },
  gantt: {
    id: 'gantt',
    title: 'Autonomous Sprint Execution Timeline (Gantt Chart)',
    icon: 'gantt',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 5,
    position: { x: 140, y: 120 },
    size: { width: 1100, height: 700 }
  },
  'security-center': {
    id: 'security-center',
    title: 'Enterprise Security & Zero-Trust Governance Center',
    icon: 'security-center',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 5,
    position: { x: 160, y: 110 },
    size: { width: 1100, height: 720 }
  },
  'docs-viewer': {
    id: 'docs-viewer',
    title: 'AGI Company OS — Production Architecture Library',
    icon: 'docs-viewer',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 5,
    position: { x: 80, y: 80 },
    size: { width: 1200, height: 760 }
  }
});

export const Desktop: React.FC = () => {
  const [windows, setWindows] = useState<Record<AppId, OSWindow>>(createDefaultWindows);
  const [highestZ, setHighestZ] = useState(20);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState<OSNotification[]>([]);
  const [activeWorkspace, setActiveWorkspace] = useState<1 | 2 | 3>(1);
  const [metrics] = useState(INITIAL_ENTERPRISE_METRICS);
  const [swarmEngine] = useState(() => new SwarmEngine());

  // Listen for Ctrl+K quick search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const openApp = (id: AppId) => {
    setHighestZ(z => z + 1);
    setWindows(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        isOpen: true,
        isMinimized: false,
        zIndex: highestZ + 1
      }
    }));
  };

  const closeApp = (id: AppId) => {
    setWindows(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        isOpen: false
      }
    }));
  };

  const minimizeApp = (id: AppId) => {
    setWindows(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        isMinimized: true
      }
    }));
  };

  const maximizeApp = (id: AppId) => {
    setWindows(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        isMaximized: !prev[id].isMaximized,
        isMinimized: false,
        zIndex: highestZ + 1
      }
    }));
    setHighestZ(z => z + 1);
  };

  const focusApp = (id: AppId) => {
    setHighestZ(z => z + 1);
    setWindows(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        zIndex: highestZ + 1,
        isMinimized: false
      }
    }));
  };

  const moveApp = (id: AppId, pos: { x: number; y: number }) => {
    setWindows(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        position: pos
      }
    }));
  };

  const resizeApp = (id: AppId, size: { width: number; height: number }) => {
    setWindows(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        size
      }
    }));
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-os-bg overflow-hidden select-none relative">
      {/* Top Status Bar */}
      <TopBar
        metrics={metrics}
        onOpenApp={openApp}
        onToggleSearch={() => setIsSearchOpen(true)}
      />

      {/* Desktop Background Wallpaper with Workspace Switcher */}
      <div className="flex-1 relative overflow-hidden bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:24px_24px]">
        {/* Workspace Quick Switcher Overlay (Top-Right) */}
        <div className="absolute top-4 right-4 z-10 flex items-center bg-os-card/80 backdrop-blur-md border border-os-border rounded-xl p-1 gap-1 shadow-lg text-xs font-mono">
          <span className="px-2 text-gray-500 font-bold">Workspace:</span>
          {[1, 2, 3].map(ws => (
            <button
              key={ws}
              onClick={() => setActiveWorkspace(ws as any)}
              className={`px-3 py-1 rounded-lg transition-colors ${
                activeWorkspace === ws ? 'bg-blue-600 text-white font-bold' : 'text-gray-400 hover:text-white'
              }`}
            >
              WS #{ws}
            </button>
          ))}
        </div>

        {/* Desktop Quick Shortcuts (On wallpaper) */}
        <div className="absolute top-6 left-6 z-0 grid grid-cols-1 gap-4 font-mono text-xs text-gray-300">
          {[
            { id: 'dashboard', title: 'Telemetry', icon: 'dashboard' },
            { id: 'workflow-builder', title: 'Workflows', icon: 'workflow-builder' },
            { id: 'agent-marketplace', title: '110+ Agents', icon: 'agent-marketplace' },
            { id: 'project-generator', title: 'GENERATE', icon: 'project-generator' },
            { id: 'microservices-explorer', title: '107 Services', icon: 'microservices-explorer' },
            { id: 'docs-viewer', title: 'Architecture', icon: 'docs-viewer' }
          ].map(shortcut => (
            <button
              key={shortcut.id}
              onClick={() => openApp(shortcut.id as AppId)}
              className="flex items-center gap-3 p-2 rounded-xl hover:bg-os-hover/60 transition-colors w-40 text-left group"
            >
              <div className="w-9 h-9 rounded-lg bg-gray-900/90 border border-gray-800 flex items-center justify-center text-blue-400 group-hover:scale-105 transition-transform">
                <OsIcon name={shortcut.icon} size={18} />
              </div>
              <span className="truncate font-semibold text-gray-200 group-hover:text-white">
                {shortcut.title}
              </span>
            </button>
          ))}
        </div>

        {/* All 14 Application Windows */}
        <WindowFrame
          window={windows.dashboard}
          onClose={closeApp}
          onMinimize={minimizeApp}
          onMaximize={maximizeApp}
          onFocus={focusApp}
          onMove={moveApp}
          onResize={resizeApp}
        >
          <DashboardApp />
        </WindowFrame>

        <WindowFrame
          window={windows['workflow-builder']}
          onClose={closeApp}
          onMinimize={minimizeApp}
          onMaximize={maximizeApp}
          onFocus={focusApp}
          onMove={moveApp}
          onResize={resizeApp}
        >
          <InfiniteCanvasApp />
        </WindowFrame>

        <WindowFrame
          window={windows['agent-marketplace']}
          onClose={closeApp}
          onMinimize={minimizeApp}
          onMaximize={maximizeApp}
          onFocus={focusApp}
          onMove={moveApp}
          onResize={resizeApp}
        >
          <AgentMarketplaceApp />
        </WindowFrame>

        <WindowFrame
          window={windows['swarm-collaboration']}
          onClose={closeApp}
          onMinimize={minimizeApp}
          onMaximize={maximizeApp}
          onFocus={focusApp}
          onMove={moveApp}
          onResize={resizeApp}
        >
          <SwarmCollaborationApp swarmEngine={swarmEngine} />
        </WindowFrame>

        <WindowFrame
          window={windows['project-generator']}
          onClose={closeApp}
          onMinimize={minimizeApp}
          onMaximize={maximizeApp}
          onFocus={focusApp}
          onMove={moveApp}
          onResize={resizeApp}
        >
          <ProjectGeneratorApp
            onOpenInCodeEditor={file => {
              openApp('code-editor');
            }}
          />
        </WindowFrame>

        <WindowFrame
          window={windows['microservices-explorer']}
          onClose={closeApp}
          onMinimize={minimizeApp}
          onMaximize={maximizeApp}
          onFocus={focusApp}
          onMove={moveApp}
          onResize={resizeApp}
        >
          <MicroservicesExplorerApp />
        </WindowFrame>

        <WindowFrame
          window={windows['org-chart']}
          onClose={closeApp}
          onMinimize={minimizeApp}
          onMaximize={maximizeApp}
          onFocus={focusApp}
          onMove={moveApp}
          onResize={resizeApp}
        >
          <OrganizationChartApp />
        </WindowFrame>

        <WindowFrame
          window={windows['llm-router']}
          onClose={closeApp}
          onMinimize={minimizeApp}
          onMaximize={maximizeApp}
          onFocus={focusApp}
          onMove={moveApp}
          onResize={resizeApp}
        >
          <LLMRouterApp />
        </WindowFrame>

        <WindowFrame
          window={windows['code-editor']}
          onClose={closeApp}
          onMinimize={minimizeApp}
          onMaximize={maximizeApp}
          onFocus={focusApp}
          onMove={moveApp}
          onResize={resizeApp}
        >
          <CodeEditorApp />
        </WindowFrame>

        <WindowFrame
          window={windows.terminal}
          onClose={closeApp}
          onMinimize={minimizeApp}
          onMaximize={maximizeApp}
          onFocus={focusApp}
          onMove={moveApp}
          onResize={resizeApp}
        >
          <TerminalApp />
        </WindowFrame>

        <WindowFrame
          window={windows.kanban}
          onClose={closeApp}
          onMinimize={minimizeApp}
          onMaximize={maximizeApp}
          onFocus={focusApp}
          onMove={moveApp}
          onResize={resizeApp}
        >
          <KanbanApp />
        </WindowFrame>

        <WindowFrame
          window={windows.gantt}
          onClose={closeApp}
          onMinimize={minimizeApp}
          onMaximize={maximizeApp}
          onFocus={focusApp}
          onMove={moveApp}
          onResize={resizeApp}
        >
          <GanttApp />
        </WindowFrame>

        <WindowFrame
          window={windows['security-center']}
          onClose={closeApp}
          onMinimize={minimizeApp}
          onMaximize={maximizeApp}
          onFocus={focusApp}
          onMove={moveApp}
          onResize={resizeApp}
        >
          <SecurityCenterApp />
        </WindowFrame>

        <WindowFrame
          window={windows['docs-viewer']}
          onClose={closeApp}
          onMinimize={minimizeApp}
          onMaximize={maximizeApp}
          onFocus={focusApp}
          onMove={moveApp}
          onResize={resizeApp}
        >
          <DocsViewerApp />
        </WindowFrame>
      </div>

      {/* Interactive Dock */}
      <Dock windows={windows} onOpenApp={openApp} />

      {/* Quick Search Modal Popup */}
      <Modal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        title="Enterprise Quick Search (Ctrl+K)"
      >
        <div className="space-y-4 text-xs">
          <input
            type="text"
            placeholder="Type application name, agent role, microservice ID, or RFC number..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 font-mono"
            autoFocus
          />
          <div className="space-y-1">
            <span className="text-[11px] text-gray-500 uppercase font-semibold">Quick Application Launch</span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {Object.values(windows).map(win => (
                <button
                  key={win.id}
                  onClick={() => {
                    openApp(win.id);
                    setIsSearchOpen(false);
                  }}
                  className="p-2.5 rounded-lg bg-gray-900/80 hover:bg-os-hover border border-gray-800 text-left flex items-center gap-2"
                >
                  <span className="font-bold text-gray-300 truncate">{win.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};
