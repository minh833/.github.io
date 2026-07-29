import React, { useState } from 'react';
import { Badge } from '../common/Badge';

export const SecurityCenterApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'zero-trust' | 'rbac' | 'cve' | 'soc2'>('zero-trust');

  return (
    <div className="h-full flex flex-col bg-os-bg text-gray-100 overflow-hidden">
      {/* Top Security Header */}
      <div className="flex flex-wrap items-center justify-between px-6 py-4 border-b border-os-border bg-os-slate/80 gap-3">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            Enterprise Security & Zero-Trust Governance Center
          </h2>
          <p className="text-xs text-gray-400">
            Enforcing RBAC/ABAC token scopes, mTLS microservice attestation, SOC2 Type II audit trails & GDPR PII scrubbing
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="emerald" size="md">Zero-Trust: ENFORCED</Badge>
          <Badge variant="blue" size="md">SOC2 / GDPR Ready</Badge>
        </div>
      </div>

      {/* Security Tabs */}
      <div className="flex items-center gap-2 px-6 py-3 border-b border-os-border bg-os-card">
        {[
          { id: 'zero-trust', label: 'Zero-Trust & mTLS Mesh' },
          { id: 'rbac', label: 'RBAC / ABAC Policies' },
          { id: 'cve', label: 'Vulnerability CVE Scanner' },
          { id: 'soc2', label: 'SOC2 Type II Audit Log' }
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id as any)}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === t.id
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                : 'bg-gray-800 hover:bg-gray-700 text-gray-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab Panels */}
      <div className="flex-1 overflow-y-auto p-6 font-mono text-xs">
        {activeTab === 'zero-trust' && (
          <div className="space-y-4 max-w-4xl">
            <div className="p-4 rounded-xl bg-os-card border border-os-border space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white text-sm">Spiffe / Spire Workload Attestation Mesh</span>
                <Badge variant="emerald">mTLS 1.3 Active</Badge>
              </div>
              <p className="text-gray-300">
                Every microservice container must attest its identity via RSA 4096-bit cryptographic certificates before initiating RPC calls.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 bg-gray-900 rounded border border-gray-800">
                  <span className="text-gray-500 block">Active TLS Sessions</span>
                  <span className="text-emerald-400 font-bold text-sm">1,420 Active</span>
                </div>
                <div className="p-3 bg-gray-900 rounded border border-gray-800">
                  <span className="text-gray-500 block">Certificate Validity</span>
                  <span className="text-blue-400 font-bold text-sm">90-Day Automated Rotation</span>
                </div>
                <div className="p-3 bg-gray-900 rounded border border-gray-800">
                  <span className="text-gray-500 block">Unencrypted Traffic</span>
                  <span className="text-emerald-400 font-bold text-sm">0.00% (Strict Block)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'rbac' && (
          <div className="space-y-4 max-w-4xl">
            <h4 className="font-bold text-white text-sm">Active RBAC / ABAC Permission Policies (OPA Rego Engine)</h4>
            {[
              { role: 'L5_SWARM_LEADER (CEO/CTO)', scope: '*:*', abac: 'ip_whitelist=enterprise_vpn && mfa=verified' },
              { role: 'L4_AUTONOMOUS (Director/Lead)', scope: 'eng:write, product:write, qa:admin', abac: 'tenant_id=$current && mfa=verified' },
              { role: 'L3_DELEGATED (Specialist Agent)', scope: 'eng:write, db:read, ai:read', abac: 'namespace=assigned_project' }
            ].map((rule, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-os-card border border-os-border space-y-2">
                <div className="flex items-center justify-between font-bold">
                  <span className="text-blue-400">{rule.role}</span>
                  <Badge variant="purple" size="sm">Scope: {rule.scope}</Badge>
                </div>
                <div className="text-gray-400 bg-gray-950 p-2.5 rounded border border-gray-800">
                  ABAC Constraint: <span className="text-emerald-300">{rule.abac}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'cve' && (
          <div className="space-y-4 max-w-4xl">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-white text-sm">Trivy & Snyk Container CVE Vulnerability Report</h4>
              <Badge variant="emerald">0 Critical CVEs</Badge>
            </div>
            {[
              { image: 'agi-registry/identity-service:v2.6', cve: 'CVE-2026-0041', severity: 'LOW', pkg: 'openssl', status: 'MITIGATED' },
              { image: 'agi-registry/llm-router-service:v2.6', cve: 'CVE-2026-0012', severity: 'LOW', pkg: 'libcurl', status: 'MITIGATED' },
              { image: 'agi-registry/vector-db-service:v2.6', cve: 'CVE-2026-0089', severity: 'LOW', pkg: 'zlib', status: 'MITIGATED' }
            ].map((cve, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-os-card border border-os-border flex items-center justify-between">
                <div>
                  <span className="text-white font-bold">{cve.image}</span>
                  <div className="text-gray-400 text-[11px]">Pkg: {cve.pkg} • CVE ID: {cve.cve}</div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="gray" size="sm">{cve.severity}</Badge>
                  <Badge variant="emerald" size="sm">{cve.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'soc2' && (
          <div className="space-y-3 max-w-4xl">
            <h4 className="font-bold text-white text-sm">Immutable WORM Audit Logs (SOC2 Type II & GDPR Evidence)</h4>
            {[
              { time: '04:14:22', agent: 'agent-ceo-01', action: 'CAPITAL_ALLOCATION_APPROVAL', status: 'SIGNED_SHA256' },
              { time: '04:12:10', agent: 'agent-ciso-01', action: 'ZERO_TRUST_MTLS_CERT_ROTATION', status: 'SIGNED_SHA256' },
              { time: '04:09:44', agent: 'agent-chief-arch-01', action: 'MERGE_PR_2026_042', status: 'SIGNED_SHA256' },
              { time: '04:05:01', agent: 'agent-cdo-01', action: 'GDPR_RIGHT_TO_BE_FORGOTTEN_PURGE', status: 'SIGNED_SHA256' }
            ].map((log, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-between">
                <div>
                  <span className="text-blue-400 font-bold">[{log.time}] {log.agent}</span>
                  <span className="text-gray-200 ml-2">→ {log.action}</span>
                </div>
                <Badge variant="emerald" size="sm">{log.status}</Badge>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
