import React, { useState, useEffect } from 'react';
import { History, Shield, Search, RefreshCw, UserCheck, CheckCircle, AlertCircle } from 'lucide-react';
import { AdminLayout } from '../AdminLayout';
import { adminApiClient } from '../../services/adminApi';
import { AuditLog } from '../../types';

export const AdminAuditLogsPage: React.FC = () => {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const res = await adminApiClient.getAuditLogs();
      if (res.success && res.auditLogs) {
        setLogs(res.auditLogs);
      }
    } catch (err) {
      console.error('Error loading audit logs:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredLogs = logs.filter((log) => {
    const term = searchTerm.toLowerCase();
    return (
      log.action.toLowerCase().includes(term) ||
      log.adminUsername.toLowerCase().includes(term) ||
      log.target.toLowerCase().includes(term) ||
      log.details.toLowerCase().includes(term)
    );
  });

  return (
    <AdminLayout
      title="Security & System Audit Logs"
      subtitle="Immutable event logs recording all administrative operations, balance modifications, and configuration revisions."
      actions={
        <button
          onClick={fetchLogs}
          className="px-3.5 py-2 bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition"
        >
          <RefreshCw className="w-4 h-4 text-zinc-400" />
          Refresh Logs
        </button>
      }
    >
      {/* Search and Filters */}
      <div className="p-4 rounded-2xl bg-zinc-900/80 border border-white/10 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search action, admin, target, details..."
            className="w-full pl-10 pr-4 py-2 bg-zinc-950/80 border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
          />
        </div>

        <div className="text-xs text-zinc-400 font-mono">
          Showing <span className="text-white font-bold">{filteredLogs.length}</span> log records
        </div>
      </div>

      {/* Logs Table */}
      <div className="rounded-2xl bg-zinc-900/80 border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-950/80 border-b border-white/10 text-zinc-400 uppercase tracking-wider font-mono text-[10px]">
              <tr>
                <th className="px-4 py-3.5">Timestamp</th>
                <th className="px-4 py-3.5">Admin Operator</th>
                <th className="px-4 py-3.5">Action Event</th>
                <th className="px-4 py-3.5">Target Entity</th>
                <th className="px-4 py-3.5">Details & Payload</th>
                <th className="px-4 py-3.5 text-right">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-mono">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-zinc-500 font-sans">
                    <div className="w-6 h-6 border-2 border-rose-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                    Loading audit trail...
                  </td>
                </tr>
              ) : filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-zinc-500 font-sans">
                    No audit logs matching search.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-zinc-800/30 transition">
                    <td className="px-4 py-3.5 text-zinc-400 text-[11px] whitespace-nowrap">
                      {new Date(log.timestamp).toLocaleString()}
                    </td>

                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-white">{log.adminUsername}</span>
                      </div>
                    </td>

                    <td className="px-4 py-3.5">
                      <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded bg-rose-500/10 text-rose-300 border border-rose-500/20 uppercase">
                        {log.action}
                      </span>
                    </td>

                    <td className="px-4 py-3.5 text-zinc-300 font-semibold">{log.target}</td>

                    <td className="px-4 py-3.5 text-zinc-300 max-w-md font-sans text-xs">
                      {log.details}
                    </td>

                    <td className="px-4 py-3.5 text-right text-zinc-500 text-[11px]">
                      {log.ipAddress || '127.0.0.1'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};
