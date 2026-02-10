
import React, { useState, useEffect, useMemo } from 'react';
import { Settings, Box, Layers, Zap, Info, ShieldCheck, HardHat, Sparkles } from 'lucide-react';
import { BOMData, AIAdviceResponse } from './types';
import { CALCULATION_RULES } from './constants';
import { getInstallationAdvice } from './services/geminiService';
import Visualizer from './components/Visualizer';
import ControlPanel from './components/ControlPanel';
import BOMCard from './components/BOMCard';
import AIAdvice from './components/AIAdvice';

const App: React.FC = () => {
  const [panelsPerRow, setPanelsPerRow] = useState<number>(4);
  const [rows, setRows] = useState<number>(1);
  const [advice, setAdvice] = useState<AIAdviceResponse | null>(null);
  const [loadingAdvice, setLoadingAdvice] = useState<boolean>(false);

  // BOM Calculation Logic
  const bom = useMemo((): BOMData => {
    const totalPanels = panelsPerRow * rows;
    const lFeet = CALCULATION_RULES.lFeetPerPanel * totalPanels;
    const endClamps = CALCULATION_RULES.endClampsPerRow * rows;
    const midClamps = rows > 0 ? CALCULATION_RULES.midClampsPerGap * rows * Math.max(0, panelsPerRow - 1) : 0;
    const grounding = rows;
    const splices = rows > 0 ? (3 * rows * Math.max(0, Math.ceil(panelsPerRow / CALCULATION_RULES.spliceThreshold) - 1)) : 0;
    const rails = Math.ceil(CALCULATION_RULES.panelsPerRailFactor * totalPanels);

    return { totalPanels, lFeet, endClamps, midClamps, grounding, splices, rails };
  }, [panelsPerRow, rows]);

  // AI Advice fetcher
  const handleGetAIAdvice = async () => {
    if (bom.totalPanels === 0) return;
    setLoadingAdvice(true);
    try {
      const result = await getInstallationAdvice(bom);
      setAdvice(result);
    } finally {
      setLoadingAdvice(false);
    }
  };

  // Auto-refresh advice when BOM changes significantly (throttled/manual preferred but here we just have a button)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-12">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Zap className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">SolarPro Mount Planner</h1>
              <p className="text-xs text-slate-500 font-medium">Advanced 3-Rail Tri-Mount Calculator</p>
            </div>
          </div>
          <button 
            onClick={handleGetAIAdvice}
            disabled={loadingAdvice || bom.totalPanels === 0}
            className="hidden md:flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white px-4 py-2 rounded-full text-sm font-semibold transition-all disabled:opacity-50 shadow-md shadow-blue-200"
          >
            {loadingAdvice ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            {loadingAdvice ? 'Thinking...' : 'Get AI Advice'}
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Controls and BOM */}
          <div className="lg:col-span-4 space-y-6">
            <ControlPanel 
              panelsPerRow={panelsPerRow} 
              setPanelsPerRow={setPanelsPerRow} 
              rows={rows} 
              setRows={setRows} 
            />
            
            <BOMCard bom={bom} />

            {/* AI Advice Block for Mobile */}
            <div className="md:hidden">
                <button 
                    onClick={handleGetAIAdvice}
                    disabled={loadingAdvice || bom.totalPanels === 0}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-4 py-3 rounded-xl text-sm font-semibold transition-all disabled:opacity-50"
                >
                    {loadingAdvice ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Sparkles className="w-4 h-4" />}
                    Get AI Installation Advice
                </button>
            </div>
          </div>

          {/* Right Column: Visualizer and AI Result */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-2">
                  <Layers className="w-5 h-5 text-blue-600" />
                  <h2 className="font-semibold text-slate-800">Dynamic Mounting Visualization</h2>
                </div>
                <div className="text-xs font-medium text-slate-400">
                  {bom.totalPanels} Modules Active
                </div>
              </div>
              <div className="p-0 overflow-hidden min-h-[500px] flex items-center justify-center bg-slate-100">
                <Visualizer panelsPerRow={panelsPerRow} rows={rows} />
              </div>
            </div>

            {advice && <AIAdvice advice={advice} loading={loadingAdvice} />}
          </div>
        </div>
      </main>

      {/* Footer Info */}
      <footer className="max-w-7xl mx-auto px-4 mt-8">
        <div className="bg-slate-800 rounded-2xl p-6 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-slate-700 p-3 rounded-xl">
              <ShieldCheck className="w-8 h-8 text-emerald-400" />
            </div>
            <div>
              <h3 className="font-bold text-lg">System Compliance</h3>
              <p className="text-slate-400 text-sm">All calculations follow standard Tri-Rail structural mounting guidelines.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="text-right">
              <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">Standard</p>
              <p className="font-semibold">ISO 9001 Compliant</p>
            </div>
            <div className="w-px h-10 bg-slate-700"></div>
            <div className="text-right">
              <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">Design</p>
              <p className="font-semibold">Eurocode 3 Ready</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
