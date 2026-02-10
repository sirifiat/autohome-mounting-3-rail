
import React from 'react';
import { Settings, Info } from 'lucide-react';

interface ControlPanelProps {
  panelsPerRow: number;
  setPanelsPerRow: (val: number) => void;
  rows: number;
  setRows: (val: number) => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ panelsPerRow, setPanelsPerRow, rows, setRows }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-1.5 bg-blue-50 rounded-lg">
          <Settings className="w-5 h-5 text-blue-600" />
        </div>
        <h2 className="text-lg font-bold text-slate-800">System Configuration</h2>
      </div>

      <div className="space-y-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-semibold text-slate-700">Modules Per Row</label>
            <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">{panelsPerRow} Panels</span>
          </div>
          <input
            type="range"
            min="1"
            max="20"
            value={panelsPerRow}
            onChange={(e) => setPanelsPerRow(parseInt(e.target.value))}
            className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-1 uppercase font-bold tracking-tighter">
            <span>1 Unit</span>
            <span>20 Units</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-semibold text-slate-700">Number of Rows</label>
            <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">{rows} Rows</span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            value={rows}
            onChange={(e) => setRows(parseInt(e.target.value))}
            className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-1 uppercase font-bold tracking-tighter">
            <span>1 Row</span>
            <span>10 Rows</span>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-50 flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
          <Info className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-slate-500 leading-relaxed">
            The 3-rail system provides enhanced stability for large format modules (500W+), distributing wind and snow loads more effectively than dual-rail setups.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;
