import React, { useState, useRef } from 'react';
import { OSWindow } from '../../types/os';
import { OsIcon } from '../common/Icons';

interface WindowFrameProps {
  window: OSWindow;
  onClose: (id: any) => void;
  onMinimize: (id: any) => void;
  onMaximize: (id: any) => void;
  onFocus: (id: any) => void;
  onMove: (id: any, pos: { x: number; y: number }) => void;
  onResize: (id: any, size: { width: number; height: number }) => void;
  children: React.ReactNode;
}

export const WindowFrame: React.FC<WindowFrameProps> = ({
  window,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  onMove,
  onResize,
  children
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isResizing, setIsResizing] = useState(false);
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, w: 0, h: 0 });

  const windowRef = useRef<HTMLDivElement>(null);

  if (!window.isOpen || window.isMinimized) {
    return null;
  }

  // Window drag handler
  const handleTitleMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFocus(window.id);
    if (window.isMaximized) return;
    setIsDragging(true);
    setDragOffset({ x: e.clientX - window.position.x, y: e.clientY - window.position.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      const newX = Math.max(0, Math.min(globalThis.innerWidth || 1920, e.clientX - dragOffset.x));
      const newY = Math.max(40, Math.min(globalThis.innerHeight || 1080, e.clientY - dragOffset.y));
      onMove(window.id, { x: newX, y: newY });
    } else if (isResizing) {
      const newW = Math.max(480, resizeStart.w + (e.clientX - resizeStart.x));
      const newH = Math.max(360, resizeStart.h + (e.clientY - resizeStart.y));
      onResize(window.id, { width: newW, height: newH });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setIsResizing(false);
  };

  // Window resize handler
  const handleResizeMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFocus(window.id);
    if (window.isMaximized) return;
    setIsResizing(true);
    setResizeStart({ x: e.clientX, y: e.clientY, w: window.size.width, h: window.size.height });
  };

  const winStyle: React.CSSProperties = window.isMaximized
    ? {
        top: 40,
        left: 0,
        width: '100vw',
        height: 'calc(100vh - 40px - 64px)',
        zIndex: window.zIndex
      }
    : {
        top: window.position.y,
        left: window.position.x,
        width: window.size.width,
        height: window.size.height,
        zIndex: window.zIndex
      };

  return (
    <div
      ref={windowRef}
      onMouseDown={() => onFocus(window.id)}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      style={winStyle}
      className={`fixed flex flex-col bg-os-card border border-os-border rounded-xl shadow-os-window overflow-hidden transition-shadow ${
        window.isMaximized ? 'rounded-none border-0' : ''
      }`}
    >
      {/* Title Bar */}
      <div
        onMouseDown={handleTitleMouseDown}
        onDoubleClick={() => onMaximize(window.id)}
        className="h-10 bg-os-slate/90 border-b border-os-border px-4 flex items-center justify-between select-none cursor-move shrink-0"
      >
        <div className="flex items-center gap-3">
          {/* macOS-style traffic light window controls */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={e => { e.stopPropagation(); onClose(window.id); }}
              className="w-3 h-3 rounded-full bg-rose-500 hover:bg-rose-400 flex items-center justify-center transition-colors group"
            >
              <OsIcon name="close" size={8} className="opacity-0 group-hover:opacity-100 text-black" />
            </button>
            <button
              onClick={e => { e.stopPropagation(); onMinimize(window.id); }}
              className="w-3 h-3 rounded-full bg-amber-500 hover:bg-amber-400 flex items-center justify-center transition-colors group"
            >
              <OsIcon name="minimize" size={8} className="opacity-0 group-hover:opacity-100 text-black" />
            </button>
            <button
              onClick={e => { e.stopPropagation(); onMaximize(window.id); }}
              className="w-3 h-3 rounded-full bg-emerald-500 hover:bg-emerald-400 flex items-center justify-center transition-colors group"
            >
              <OsIcon name="maximize" size={8} className="opacity-0 group-hover:opacity-100 text-black" />
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-gray-200">
            <OsIcon name={window.icon} size={14} />
            <span>{window.title}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[11px] font-mono text-gray-400">
          <span>AGI-OS Container</span>
          <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
        </div>
      </div>

      {/* Main Window Content */}
      <div className="flex-1 overflow-hidden relative">
        {children}
      </div>

      {/* Resize Handle (bottom-right) */}
      {!window.isMaximized && (
        <div
          onMouseDown={handleResizeMouseDown}
          className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize flex items-center justify-center text-gray-600 hover:text-gray-400 z-50"
        >
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18h8v-8l-8 8zm-8 0h8v-8l-8 8z" />
          </svg>
        </div>
      )}
    </div>
  );
};
