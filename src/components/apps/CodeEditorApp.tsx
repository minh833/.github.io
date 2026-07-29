import React, { useState } from 'react';
import { GeneratedFile } from '../../orchestration/ProjectGenerator';
import { Badge } from '../common/Badge';
import { OsIcon } from '../common/Icons';

const DEFAULT_FILES: GeneratedFile[] = [
  {
    path: 'src/orchestration/SwarmEngine.ts',
    language: 'typescript',
    category: 'backend',
    content: `// Core 10,000+ Agent Swarm Orchestration Engine
export class SwarmEngine {
  public assignTask(title: string, description: string, departmentTarget?: string) {
    // Dynamically selects optimal agent worker
    return { id: 'task-01', status: 'QUEUED' };
  }
}`
  },
  {
    path: 'k8s/deployment.yaml',
    language: 'yaml',
    category: 'infrastructure',
    content: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: agi-orchestrator
  namespace: agi-enterprise
spec:
  replicas: 10
  template:
    spec:
      containers:
      - name: orchestrator
        image: agi-registry/orchestrator:v2.0`
  },
  {
    path: 'src/database/schema.sql',
    language: 'sql',
    category: 'database',
    content: `CREATE TABLE IF NOT EXISTS agent_tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  agent_id VARCHAR(64) NOT NULL,
  status VARCHAR(32) DEFAULT 'QUEUED',
  created_at TIMESTAMPTZ DEFAULT NOW()
);`
  }
];

interface CodeEditorAppProps {
  externalFile?: GeneratedFile | null;
}

export const CodeEditorApp: React.FC<CodeEditorAppProps> = ({ externalFile }) => {
  const [files, setFiles] = useState<GeneratedFile[]>(() => {
    return externalFile ? [externalFile, ...DEFAULT_FILES] : DEFAULT_FILES;
  });
  const [activeFile, setActiveFile] = useState<GeneratedFile>(files[0]);
  const [code, setCode] = useState(activeFile.content);
  const [saved, setSaved] = useState(false);

  const handleSelectFile = (file: GeneratedFile) => {
    setActiveFile(file);
    setCode(file.content);
    setSaved(false);
  };

  const handleSave = () => {
    setFiles(prev =>
      prev.map(f => (f.path === activeFile.path ? { ...f, content: code } : f))
    );
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="h-full flex flex-col bg-os-bg text-gray-100 overflow-hidden">
      {/* Top Editor Toolbar */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-os-border bg-os-slate/80">
        <div className="flex items-center gap-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            Enterprise Code Editor & Sandbox Runtime
          </h2>
          <div className="flex items-center gap-2">
            <Badge variant="blue">{activeFile.language}</Badge>
            <Badge variant="emerald">{activeFile.category}</Badge>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleSave}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors shadow-lg shadow-blue-600/30"
          >
            <OsIcon name="check" size={14} />
            {saved ? 'Saved!' : 'Save Changes'}
          </button>
        </div>
      </div>

      {/* Main Split: Left File Explorer, Right Editor */}
      <div className="flex-1 flex overflow-hidden">
        <div className="w-64 border-r border-os-border bg-os-card p-3 space-y-1 overflow-y-auto font-mono text-xs">
          <div className="text-[11px] text-gray-500 uppercase font-semibold mb-2 px-2">Open Project Files</div>
          {files.map((file, idx) => {
            const isSelected = activeFile.path === file.path;
            return (
              <button
                key={idx}
                onClick={() => handleSelectFile(file)}
                className={`w-full text-left px-3 py-2 rounded-lg truncate transition-colors ${
                  isSelected ? 'bg-blue-600/30 text-blue-300 border border-blue-700 font-bold' : 'hover:bg-os-hover text-gray-300'
                }`}
              >
                {file.path}
              </button>
            );
          })}
        </div>

        <div className="flex-1 flex flex-col bg-gray-950 overflow-hidden">
          <textarea
            value={code}
            onChange={e => setCode(e.target.value)}
            className="flex-1 bg-transparent text-gray-200 font-mono text-xs p-6 focus:outline-none resize-none leading-relaxed"
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  );
};
