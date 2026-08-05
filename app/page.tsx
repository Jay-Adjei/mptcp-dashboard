"use client";

import { useState, useEffect } from "react";

// define types
type TunnelStatus = {
  name: string;
  status: string;
  latency: string;
  type?: string;
};

type RouterData = {
  uptime: string;
  status: string;
  tunnels: TunnelStatus[];
};

export default function Dashboard() {
  const [data, setData] = useState<RouterData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/router/status");
      const json = await res.json();
      
      if (!res.ok) {
        throw new Error(json.message || "Failed to fetch data");
      }
      
      setData(json.data);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-6 sm:p-12 font-sans selection:bg-blue-500/30">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">StarBridge Dashboard</h1>
            <p className="text-slate-400 mt-1">Remote Multipath TCP (MPTCP) Control Plane</p>
          </div>
          <button 
            onClick={fetchData}
            disabled={loading}
            className="px-4 py-2 bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/30 rounded-lg transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed font-medium shadow-[0_0_15px_rgba(37,99,235,0.15)] hover:shadow-[0_0_20px_rgba(37,99,235,0.25)]"
          >
            {loading ? (
              <svg className="animate-spin h-4 w-4 text-blue-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            )}
            Refresh
          </button>
        </div>

        {/* Main Content */}
        <section className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden shadow-xl backdrop-blur-sm">
          <div className="p-6 border-b border-slate-800 bg-slate-900/80 flex justify-between items-center">
            <h2 className="text-xl font-semibold text-slate-100 flex items-center gap-3">
              <div className={`w-2.5 h-2.5 rounded-full ${data?.status === 'online' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : loading ? 'bg-slate-500' : 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]'}`}></div>
              Core Aggregation Server
            </h2>
            {data?.status && (
              <span className={`px-3 py-1 text-xs font-medium rounded-full ${data.status === 'online' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                {data.status.toUpperCase()}
              </span>
            )}
          </div>
          
          <div className="p-6">
            {error ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-slate-200 mb-2">Connection Failed</h3>
                <p className="text-slate-400 max-w-md mb-6">{error}</p>
                <button 
                  onClick={fetchData}
                  className="px-5 py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 rounded-lg transition-colors font-medium flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Retry Connection
                </button>
              </div>
            ) : loading && !data ? (
              <div className="animate-pulse space-y-8 py-4">
                <div>
                  <div className="h-4 bg-slate-800 rounded w-1/4 mb-2"></div>
                  <div className="h-6 bg-slate-800 rounded w-1/2"></div>
                </div>
                <div>
                  <div className="h-4 bg-slate-800 rounded w-1/5 mb-4"></div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="h-24 bg-slate-800 rounded-xl"></div>
                    ))}
                  </div>
                </div>
              </div>
            ) : data ? (
              <div className="space-y-8">
                {/* Uptime Stat */}
                <div>
                  <p className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-1">System Uptime</p>
                  <p className="text-2xl font-semibold text-slate-200">{data.uptime}</p>
                </div>

                {/* Tunnels */}
                <div>
                  <p className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Active Tunnels</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {data.tunnels.map((tunnel, idx) => (
                      <div key={idx} className="bg-slate-950 border border-slate-800 rounded-xl p-5 flex flex-col justify-between hover:border-slate-700 transition-colors relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-1 h-full bg-blue-500/50 group-hover:bg-blue-400 transition-colors"></div>
                        
                        <div className="flex justify-between items-start mb-4">
                          <h4 className="font-medium text-slate-200">{tunnel.name}</h4>
                          <span className={`flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-md ${tunnel.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'}`}>
                            {tunnel.status === 'active' && <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>}
                            {tunnel.status}
                          </span>
                        </div>
                        
                        <div className="flex items-end justify-between">
                          <div>
                            <p className="text-xs text-slate-500 mb-1">Latency</p>
                            <p className="text-lg font-mono text-slate-300">{tunnel.latency}</p>
                          </div>
                          {tunnel.type && (
                            <div className="text-slate-600">
                              {tunnel.type === 'lte' && (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z" /></svg>
                              )}
                              {tunnel.type === 'fiber' && (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" /></svg>
                              )}
                              {tunnel.type === 'satellite' && (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </div>
  );
}
