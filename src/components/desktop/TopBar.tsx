import React, { useState, useEffect } from 'react';
import { EnterpriseResourceMetrics } from '../../types/os';
import { OsIcon } from '../common/Icons';
import { Badge } from '../common/Badge';

interface TopBarProps {
  metrics: EnterpriseResourceMetrics;
  onOpenApp: (appId: any) => void;
  onToggleSearch: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ metrics, onOpenApp, onToggleSearch }) => {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) +
          ' ' +
          now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      );
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-10 bg-os-card/90 backdrop-blur-md border-b border-os-border px-4 flex items-center justify-between text-xs select-none z-40">
      {/* Left: OS Brand & Quick Menu */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => onOpenApp('dashboard')}
          className="flex items-center gap-2 font-bold text-white hover:text-blue-400 transition-colors"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block animate-pulse" />
          <span>AGI Company OS</span>
        </button>
        <span className="text-gray-600">|</span>
        <button
          onClick={() => onOpenApp('org-chart')}
          className="text-gray-300 hover:text-white transition-colors flex items-center gap-1 font-mono text-[11px]"
        >
          <span>110+ Agents</span>
        </button>
        <span className="text-gray-600">|</span>
        <button
          onClick={() => onOpenApp('microservices-explorer')}
          className="text-gray-300 hover:text-white transition-colors flex items-center gap-1 font-mono text-[11px]"
        >
          <span>107 Microservices</span>
        </button>
      </div>

      {/* Middle: Quick Search Trigger */}
      <button
        onClick={onToggleSearch}
        className="hidden md:flex items-center gap-2 px-3 py-1 bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-full text-gray-400 hover:text-gray-200 transition-all font-mono text-[11px] w-64"
      >
        <OsIcon name="search" size={12} />
        <span>Search agents, services, or docs... (Ctrl+K)</span>
      </button>

      {/* Right: Live Metrics Ticker & Clock */}
      <div className="flex items-center gap-3 font-mono text-[11px]">
        <div className="hidden lg:flex items-center gap-2 bg-gray-900/80 px-2.5 py-0.5 rounded border border-gray-800">
          <span className="text-gray-400">Tokens/s:</span>
          <span className="text-emerald-400 font-bold">
            {metrics.liveTokenUsage.tokensPerSecond.toLocaleString()}
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-2 bg-gray-900/80 px-2.5 py-0.5 rounded border border-gray-800">
          <span className="text-gray-400">GPU:</span>
          <span className="text-purple-400 font-bold">{metrics.compute.gpuUtilization}%</span>
        </div>

        <div className="hidden sm:flex items-center gap-2 bg-gray-900/80 px-2.5 py-0.5 rounded border border-gray-800">
          <span className="text-gray-400">Cost:</span>
          <span className="text-amber-400 font-bold">${metrics.cost.hourlyCostUsd.toFixed(2)}/h</span>
        </div>

        <Badge variant="blue">UTC</Badge>
        <span className="text-gray-200 font-semibold min-w-[130px] text-right">{timeStr}</span>
      </div>
    </div>
  );
};
