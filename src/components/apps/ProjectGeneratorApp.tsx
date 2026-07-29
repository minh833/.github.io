import React, { useState } from 'react';
import { ProjectGenerator, GeneratedProject, GeneratedFile } from '../../orchestration/ProjectGenerator';
import { Badge } from '../common/Badge';
import { OsIcon } from '../common/Icons';

interface ProjectGeneratorAppProps {
  onOpenInCodeEditor?: (file: GeneratedFile) => void;
}

export const ProjectGeneratorApp: React.FC<ProjectGeneratorAppProps> = ({ onOpenInCodeEditor }) => {
  const [prompt, setPrompt] = useState('Autonomous FinTech Payment Processing Microservice with Kafka Events');
  const [projectType, setProjectType] = useState<'FULLSTACK_MICROSERVICE' | 'AI_RAG_SYSTEM' | 'FINTECH_API'>('FULLSTACK_MICROSERVICE');
  const [isGenerating, setIsGenerating] = useState(false);
  const [project, setProject] = useState<GeneratedProject | null>(null);
  const [selectedFile, setSelectedFile] = useState<GeneratedFile | null>(null);
  const [copied, setCopied] = useState(false);

  const generator = new ProjectGenerator();

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const result = generator.generateProject(prompt, projectType);
      setProject(result);
      setSelectedFile(result.files[0] || null);
      setIsGenerating(false);
    }, 600);
  };

  const handleCopy = () => {
    if (!selectedFile) return;
    navigator.clipboard.writeText(selectedFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="h-full flex flex-col bg-os-bg text-gray-100 overflow-hidden">
      {/* Top Generator Header & Prompt Input */}
      <div className="p-6 border-b border-os-border bg-os-slate/80 space-y-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              Autonomous Project Generation Engine (GENERATE)
            </h2>
            <p className="text-xs text-gray-400">
              Generates Complete Architecture, Frontend, Backend, Database, API, Microservices, Folder Structure, Docs, Code & Test Suites
            </p>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={projectType}
              onChange={e => setProjectType(e.target.value as any)}
              className="bg-gray-800 border border-gray-700 text-gray-200 text-xs rounded-lg px-3 py-2 font-mono focus:outline-none focus:border-blue-500"
            >
              <option value="FULLSTACK_MICROSERVICE">Full Stack Microservice</option>
              <option value="AI_RAG_SYSTEM">Distributed AI RAG System</option>
              <option value="FINTECH_API">FinTech Payment & Ledger API</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="text"
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            placeholder="Describe the software company project to generate autonomously..."
            className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-4 py-2.5 text-xs text-gray-100 focus:outline-none focus:border-blue-500 font-mono"
          />
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-xs font-semibold shadow-lg transition-all whitespace-nowrap ${
              isGenerating
                ? 'bg-amber-600/50 text-amber-200 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/30'
            }`}
          >
            <OsIcon name="project-generator" size={16} />
            {isGenerating ? 'GENERATING...' : 'GENERATE PROJECT'}
          </button>
        </div>

        {/* Preset suggestions */}
        <div className="flex items-center gap-2 text-xs text-gray-400 overflow-x-auto pb-1">
          <span className="text-[11px] font-semibold text-gray-500">Presets:</span>
          {[
            'Autonomous FinTech Payment Processing Microservice with Kafka Events',
            'Zero-Trust mTLS Authentication Service with JWT Revocation Blocklist',
            'Distributed Vector RAG System with Milvus & Neo4j Graph Retrieval',
            'Real-Time Infinite Canvas Workflow Builder Backend in Go'
          ].map((preset, idx) => (
            <button
              key={idx}
              onClick={() => setPrompt(preset)}
              className="px-2.5 py-1 rounded bg-gray-800/80 hover:bg-gray-800 text-gray-300 transition-colors text-[11px] truncate max-w-xs font-mono"
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      {/* Main Results View */}
      {project ? (
        <div className="flex-1 flex overflow-hidden">
          {/* Left Panel: Folder Structure & File Tree */}
          <div className="w-80 border-r border-os-border bg-os-card flex flex-col h-full overflow-hidden">
            <div className="p-4 border-b border-os-border bg-os-slate/40">
              <h3 className="font-semibold text-white text-xs uppercase tracking-wider">Generated Architecture</h3>
              <div className="mt-2 flex items-center justify-between text-xs font-mono text-gray-400">
                <span>{project.metrics.totalFiles} Files</span>
                <span>{project.metrics.linesOfCode} LOC</span>
                <span className="text-emerald-400">{project.metrics.testCoverageEstimated}% Cov</span>
              </div>
            </div>

            {/* Folder Structure Tree */}
            <div className="flex-1 overflow-y-auto p-3 space-y-1 text-xs font-mono">
              <div className="text-[11px] text-gray-500 uppercase font-semibold mb-2 px-2">Project Files</div>
              {project.files.map((file, idx) => {
                const isSelected = selectedFile?.path === file.path;
                const categoryBadgeColor = {
                  frontend: 'blue' as const,
                  backend: 'emerald' as const,
                  database: 'purple' as const,
                  infrastructure: 'amber' as const,
                  tests: 'rose' as const,
                  documentation: 'gray' as const
                }[file.category] || ('gray' as const);

                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedFile(file)}
                    className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between transition-colors ${
                      isSelected ? 'bg-blue-600/30 text-blue-300 border border-blue-700' : 'hover:bg-os-hover text-gray-300'
                    }`}
                  >
                    <span className="truncate">{file.path}</span>
                    <Badge variant={categoryBadgeColor} size="sm">
                      {file.category.slice(0, 4)}
                    </Badge>
                  </button>
                );
              })}

              <div className="pt-4 px-2">
                <div className="text-[11px] text-gray-500 uppercase font-semibold mb-2">Folder Tree</div>
                <pre className="text-[10px] text-gray-400 bg-gray-950 p-2.5 rounded-lg border border-gray-800 leading-tight">
                  {project.folderStructure.join('\n')}
                </pre>
              </div>
            </div>
          </div>

          {/* Right Panel: Selected File Code Viewer */}
          <div className="flex-1 flex flex-col bg-gray-950 overflow-hidden">
            {selectedFile ? (
              <>
                <div className="flex items-center justify-between px-6 py-3 border-b border-os-border bg-os-card">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-white font-bold">{selectedFile.path}</span>
                    <Badge variant="blue">{selectedFile.language}</Badge>
                    <Badge variant="emerald">{selectedFile.category}</Badge>
                  </div>

                  <div className="flex items-center gap-2">
                    {onOpenInCodeEditor && (
                      <button
                        onClick={() => onOpenInCodeEditor(selectedFile)}
                        className="flex items-center gap-1.5 px-3 py-1 rounded bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs transition-colors"
                      >
                        <OsIcon name="code-editor" size={14} /> Open in Code Editor
                      </button>
                    )}
                    <button
                      onClick={handleCopy}
                      className="flex items-center gap-1.5 px-3 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white text-xs transition-colors"
                    >
                      <OsIcon name="copy" size={14} />
                      {copied ? 'Copied!' : 'Copy Code'}
                    </button>
                  </div>
                </div>

                <div className="flex-1 overflow-auto p-6 font-mono text-xs text-gray-200 leading-relaxed">
                  <pre className="selection:bg-blue-600 selection:text-white">
                    {selectedFile.content}
                  </pre>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-gray-500 text-xs">
                Select a file from the left tree to inspect generated production code.
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
          <div className="w-16 h-16 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center mb-4 text-blue-400">
            <OsIcon name="project-generator" size={32} />
          </div>
          <h3 className="text-base font-bold text-white mb-2">Ready to Generate Enterprise Software Project</h3>
          <p className="text-xs text-gray-400 max-w-md mb-6 leading-relaxed">
            AGI Company OS will synthesize complete multi-service architectures, frontend UI, backend APIs, PostgreSQL database schemas, Kubernetes deployments, and Vitest automation test suites.
          </p>
          <button
            onClick={handleGenerate}
            className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors shadow-lg shadow-blue-600/30 flex items-center gap-2"
          >
            <OsIcon name="play" size={14} />
            Generate FinTech Payment Microservice
          </button>
        </div>
      )}
    </div>
  );
};
