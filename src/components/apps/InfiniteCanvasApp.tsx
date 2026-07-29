import React, { useState, useRef } from 'react';
import { DEFAULT_WORKFLOWS } from '../../data/defaultWorkflows';
import { WorkflowDefinition, WorkflowNode, WorkflowEdge } from '../../types/workflow';
import { Badge } from '../common/Badge';
import { OsIcon } from '../common/Icons';

export const InfiniteCanvasApp: React.FC = () => {
  const [selectedWorkflow, setSelectedWorkflow] = useState<WorkflowDefinition>(DEFAULT_WORKFLOWS[0]);
  const [nodes, setNodes] = useState<WorkflowNode[]>(selectedWorkflow.nodes);
  const [edges, setEdges] = useState<WorkflowEdge[]>(selectedWorkflow.edges);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionLogs, setExecutionLogs] = useState<Array<{ timestamp: string; nodeTitle: string; message: string; level: 'INFO' | 'SUCCESS' | 'WARN' }>>([]);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDraggingCanvas, setIsDraggingCanvas] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const draggingNodeId = useRef<string | null>(null);

  const handleWorkflowChange = (wf: WorkflowDefinition) => {
    setSelectedWorkflow(wf);
    setNodes(wf.nodes);
    setEdges(wf.edges);
    setSelectedNodeId(null);
    setExecutionLogs([]);
  };

  // Node drag logic
  const handleNodeMouseDown = (e: React.MouseEvent, nodeId: string) => {
    e.stopPropagation();
    draggingNodeId.current = nodeId;
    setSelectedNodeId(nodeId);
  };

  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    setIsDraggingCanvas(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleCanvasMouseMove = (e: React.MouseEvent) => {
    if (draggingNodeId.current) {
      const targetId = draggingNodeId.current;
      setNodes(prev =>
        prev.map(n =>
          n.id === targetId
            ? { ...n, x: n.x + e.movementX / zoom, y: n.y + e.movementY / zoom }
            : n
        )
      );
    } else if (isDraggingCanvas) {
      setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
    }
  };

  const handleCanvasMouseUp = () => {
    draggingNodeId.current = null;
    setIsDraggingCanvas(false);
  };

  // Add new node
  const addNewNode = (type: WorkflowNode['type']) => {
    const newId = `node-${Date.now().toString(36)}`;
    const newNode: WorkflowNode = {
      id: newId,
      type,
      title: `${type} Step`,
      subtitle: 'Configurable step',
      x: 300 - pan.x / zoom,
      y: 300 - pan.y / zoom,
      config: { prompt: 'Execute subtask instructions...' },
      status: 'IDLE'
    };

    // Automatically connect to previous node if available
    let newEdges = [...edges];
    if (nodes.length > 0) {
      const lastNode = nodes[nodes.length - 1];
      newEdges.push({
        id: `edge-${lastNode.id}-${newId}`,
        sourceId: lastNode.id,
        targetId: newId
      });
    }

    setNodes([...nodes, newNode]);
    setEdges(newEdges);
    setSelectedNodeId(newId);
  };

  // Run visual simulation
  const triggerWorkflowExecution = async () => {
    setIsExecuting(true);
    setExecutionLogs([]);
    
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      setNodes(prev => prev.map(n => n.id === node.id ? { ...n, status: 'RUNNING' } : n));
      
      setExecutionLogs(prev => [
        ...prev,
        {
          timestamp: new Date().toLocaleTimeString(),
          nodeTitle: node.title,
          message: `Executing step [${node.type}]...`,
          level: 'INFO'
        }
      ]);

      await new Promise(r => setTimeout(r, 450)); // Simulated node processing time

      setNodes(prev => prev.map(n => n.id === node.id ? { ...n, status: 'SUCCESS' } : n));
      setExecutionLogs(prev => [
        ...prev,
        {
          timestamp: new Date().toLocaleTimeString(),
          nodeTitle: node.title,
          message: `Completed successfully. Sent events over Kafka.`,
          level: 'SUCCESS'
        }
      ]);
    }

    setIsExecuting(false);
  };

  const selectedNode = nodes.find(n => n.id === selectedNodeId);

  return (
    <div className="h-full flex flex-col bg-os-bg text-gray-100 overflow-hidden">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between px-6 py-3 border-b border-os-border bg-os-slate/80 gap-3">
        <div className="flex items-center gap-4">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              Infinite Canvas & Visual Workflow Engine
            </h2>
            <p className="text-xs text-gray-400">
              Drag nodes, connect conditional branches, and orchestrate swarm tasks
            </p>
          </div>

          <select
            value={selectedWorkflow.id}
            onChange={e => {
              const found = DEFAULT_WORKFLOWS.find(w => w.id === e.target.value);
              if (found) handleWorkflowChange(found);
            }}
            className="bg-gray-800 border border-gray-700 text-gray-200 text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-blue-500 font-mono"
          >
            {DEFAULT_WORKFLOWS.map(w => (
              <option key={w.id} value={w.id}>
                {w.name}
              </option>
            ))}
          </select>
        </div>

        {/* Node Addition & Execution Controls */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-gray-900 border border-gray-800 rounded-lg p-1 gap-1">
            <button
              onClick={() => addNewNode('AGENT_TASK')}
              className="px-2.5 py-1 rounded text-xs bg-gray-800 hover:bg-gray-700 text-gray-200 transition-colors flex items-center gap-1.5"
            >
              <OsIcon name="plus" size={12} /> Agent Task
            </button>
            <button
              onClick={() => addNewNode('CONDITIONAL')}
              className="px-2.5 py-1 rounded text-xs bg-gray-800 hover:bg-gray-700 text-gray-200 transition-colors flex items-center gap-1.5"
            >
              <OsIcon name="plus" size={12} /> Conditional
            </button>
            <button
              onClick={() => addNewNode('PARALLEL_BRANCH')}
              className="px-2.5 py-1 rounded text-xs bg-gray-800 hover:bg-gray-700 text-gray-200 transition-colors flex items-center gap-1.5"
            >
              <OsIcon name="plus" size={12} /> Parallel
            </button>
          </div>

          <button
            onClick={triggerWorkflowExecution}
            disabled={isExecuting}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold shadow-lg transition-all ${
              isExecuting
                ? 'bg-amber-600/50 text-amber-200 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/30'
            }`}
          >
            <OsIcon name="play" size={14} />
            {isExecuting ? 'EXECUTING SWARM...' : 'RUN WORKFLOW'}
          </button>
        </div>
      </div>

      {/* Main Canvas Workspace */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* SVG Canvas Area */}
        <div
          className="flex-1 h-full relative overflow-hidden bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:16px_16px] cursor-grab active:cursor-grabbing"
          onMouseDown={handleCanvasMouseDown}
          onMouseMove={handleCanvasMouseMove}
          onMouseUp={handleCanvasMouseUp}
        >
          {/* Zoom and Pan Controls */}
          <div className="absolute top-4 left-4 z-10 flex items-center bg-os-card/90 backdrop-blur-sm border border-os-border rounded-lg p-1 gap-1 shadow-lg">
            <button
              onClick={() => setZoom(z => Math.min(2, z + 0.1))}
              className="px-2 py-1 text-xs text-gray-300 hover:bg-os-hover rounded"
            >
              +
            </button>
            <span className="px-2 text-xs font-mono text-gray-400">{Math.round(zoom * 100)}%</span>
            <button
              onClick={() => setZoom(z => Math.max(0.4, z - 0.1))}
              className="px-2 py-1 text-xs text-gray-300 hover:bg-os-hover rounded"
            >
              -
            </button>
            <button
              onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }}
              className="px-2 py-1 text-xs text-blue-400 hover:bg-os-hover rounded ml-1"
            >
              Reset
            </button>
          </div>

          {/* SVG Edges Layer */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transformOrigin: '0 0' }}>
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#4b5563" />
              </marker>
              <marker id="arrow-active" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#3b82f6" />
              </marker>
            </defs>
            {edges.map(edge => {
              const sourceNode = nodes.find(n => n.id === edge.sourceId);
              const targetNode = nodes.find(n => n.id === edge.targetId);
              if (!sourceNode || !targetNode) return null;

              const x1 = sourceNode.x + 110;
              const y1 = sourceNode.y + 40;
              const x2 = targetNode.x - 10;
              const y2 = targetNode.y + 40;
              const dx = Math.abs(x2 - x1) * 0.4;

              const pathData = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
              const isActive = sourceNode.status === 'SUCCESS' && targetNode.status === 'RUNNING';

              return (
                <g key={edge.id}>
                  <path
                    d={pathData}
                    fill="none"
                    stroke={isActive ? '#3b82f6' : '#4b5563'}
                    strokeWidth={isActive ? 3 : 2}
                    markerEnd={isActive ? 'url(#arrow-active)' : 'url(#arrow)'}
                    className="transition-colors duration-300"
                  />
                  {edge.label && (
                    <text
                      x={(x1 + x2) / 2}
                      y={(y1 + y2) / 2 - 8}
                      fill="#9ca3af"
                      fontSize="11"
                      textAnchor="middle"
                      className="font-mono"
                    >
                      {edge.label}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          {/* HTML Nodes Layer */}
          <div className="absolute inset-0 pointer-events-none" style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transformOrigin: '0 0' }}>
            {nodes.map(node => {
              const isSelected = selectedNodeId === node.id;
              const statusColors = {
                IDLE: 'border-os-border bg-os-card',
                RUNNING: 'border-blue-500 bg-blue-950/40 ring-4 ring-blue-500/20 animate-pulse',
                SUCCESS: 'border-emerald-500 bg-emerald-950/30',
                FAILED: 'border-rose-500 bg-rose-950/40',
                WAITING_APPROVAL: 'border-amber-500 bg-amber-950/40'
              };

              const typeBadge = {
                TRIGGER: { label: 'TRIGGER', color: 'purple' as const },
                AGENT_TASK: { label: 'AGENT TASK', color: 'blue' as const },
                CONDITIONAL: { label: 'CONDITIONAL', color: 'amber' as const },
                PARALLEL_BRANCH: { label: 'PARALLEL', color: 'cyan' as const },
                HUMAN_APPROVAL: { label: 'APPROVAL GATE', color: 'rose' as const },
                MERGE_RESULT: { label: 'CONVERGENCE', color: 'emerald' as const },
                API_CALL: { label: 'MICROSERVICE API', color: 'blue' as const },
                LOOP: { label: 'LOOP ITERATION', color: 'amber' as const },
                RETRY_BLOCK: { label: 'RETRY BLOCK', color: 'gray' as const }
              }[node.type] || { label: node.type, color: 'gray' as const };

              return (
                <div
                  key={node.id}
                  onMouseDown={e => handleNodeMouseDown(e, node.id)}
                  style={{ transform: `translate(${node.x}px, ${node.y}px)` }}
                  className={`absolute w-56 p-3.5 rounded-xl border-2 pointer-events-auto cursor-pointer shadow-xl transition-all ${
                    statusColors[node.status || 'IDLE']
                  } ${isSelected ? 'ring-2 ring-blue-400 border-blue-400' : ''}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant={typeBadge.color} size="sm">
                      {typeBadge.label}
                    </Badge>
                    <span className="text-[10px] font-mono text-gray-400">
                      {node.status || 'IDLE'}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white truncate">{node.title}</h4>
                  {node.subtitle && (
                    <p className="text-xs text-gray-400 truncate mt-0.5">{node.subtitle}</p>
                  )}
                  {node.config.prompt && (
                    <p className="text-[11px] text-gray-400 font-mono mt-2 bg-gray-900/80 p-1.5 rounded truncate border border-gray-800">
                      {node.config.prompt}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Panel: Selected Node Inspector & Live Execution Logs */}
        <div className="w-80 border-l border-os-border bg-os-card flex flex-col h-full">
          {selectedNode ? (
            <div className="p-4 border-b border-os-border space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-white text-sm">Node Inspector</h3>
                <Badge variant="blue" size="sm">{selectedNode.type}</Badge>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="text-gray-400 block mb-1">Title</label>
                  <input
                    type="text"
                    value={selectedNode.title}
                    onChange={e => {
                      const val = e.target.value;
                      setNodes(prev => prev.map(n => n.id === selectedNode.id ? { ...n, title: val } : n));
                    }}
                    className="w-full bg-gray-900 border border-gray-700 rounded px-2.5 py-1.5 text-gray-200 font-mono"
                  />
                </div>
                <div>
                  <label className="text-gray-400 block mb-1">Assigned Agent ID</label>
                  <input
                    type="text"
                    value={selectedNode.assignedAgentId || ''}
                    readOnly
                    placeholder="e.g. agent-fe-lead-01"
                    className="w-full bg-gray-900/60 border border-gray-800 rounded px-2.5 py-1.5 text-gray-400 font-mono"
                  />
                </div>
                <div>
                  <label className="text-gray-400 block mb-1">Task Prompt / Instruction</label>
                  <textarea
                    rows={3}
                    value={selectedNode.config.prompt || ''}
                    onChange={e => {
                      const val = e.target.value;
                      setNodes(prev => prev.map(n => n.id === selectedNode.id ? { ...n, config: { ...n.config, prompt: val } } : n));
                    }}
                    className="w-full bg-gray-900 border border-gray-700 rounded p-2 text-gray-200 font-mono text-xs"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="p-4 border-b border-os-border text-xs text-gray-400">
              Select any node on the infinite canvas to inspect its configuration, agent assignment, and execution parameters.
            </div>
          )}

          {/* Execution Logs Stream */}
          <div className="flex-1 flex flex-col overflow-hidden p-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2 flex items-center justify-between">
              <span>Live Run Telemetry</span>
              <span className="text-[10px] font-mono text-blue-400">{executionLogs.length} events</span>
            </h4>
            <div className="flex-1 bg-gray-950 border border-gray-800 rounded-lg p-3 overflow-y-auto font-mono text-[11px] space-y-2">
              {executionLogs.length === 0 ? (
                <p className="text-gray-600 italic">Click "RUN WORKFLOW" to simulate execution across the agent swarm...</p>
              ) : (
                executionLogs.map((log, idx) => (
                  <div key={idx} className="border-l-2 border-blue-500 pl-2">
                    <div className="flex items-center justify-between text-gray-500 text-[10px]">
                      <span>{log.nodeTitle}</span>
                      <span>{log.timestamp}</span>
                    </div>
                    <div className={`mt-0.5 ${
                      log.level === 'SUCCESS' ? 'text-emerald-400' : log.level === 'WARN' ? 'text-amber-400' : 'text-gray-300'
                    }`}>
                      {log.message}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
