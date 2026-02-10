
import React from 'react';
import { Box, Package, Hash } from 'lucide-react';
import { BOMData } from '../types';

interface BOMCardProps {
  bom: BOMData;
}

const BOMCard: React.FC<BOMCardProps> = ({ bom }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-1.5 bg-emerald-50 rounded-lg">
          <Box className="w-5 h-5 text-emerald-600" />
        </div>
        <h2 className="text-lg font-bold text-slate-800">Bill of Materials (BOM)</h2>
      </div>

      <div className="space-y-3">
        <BOMItem icon={<Hash className="w-3.5 h-3.5" />} label="Total Modules" value={bom.totalPanels} unit="PCS" color="bg-blue-600" />
        <div className="h-px bg-slate-100 my-4" />
        
        <BOMItem label="L-Feet Brackets" value={bom.lFeet} unit="PCS" color="bg-rose-500" description="3 per module" />
        <BOMItem label="End Clamps" value={bom.endClamps} unit="PCS" color="bg-emerald-500" description="For row boundaries" />
        <BOMItem label="Mid Clamps" value={bom.midClamps} unit="PCS" color="bg-amber-500" description="Inter-module locking" />
        <BOMItem label="Rail Splices" value={bom.splices} unit="PCS" color="bg-purple-500" description="Structural joints" />
        <BOMItem label="Grounding Kits" value={bom.grounding} unit="PCS" color="bg-slate-900" description="Electrical safety" />
        
        <div className="mt-6 pt-6 border-t border-slate-100">
          <div className="bg-slate-900 rounded-xl p-4 flex items-center justify-between text-white shadow-lg">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">Total Rails Needed</p>
              <h3 className="text-2xl font-bold">{bom.rails} <span className="text-sm font-medium text-slate-400">Lines</span></h3>
            </div>
            <div className="bg-white/10 p-2 rounded-lg">
                <Package className="w-6 h-6 text-white" />
            </div>
          </div>
          <p className="text-[10px] text-slate-400 text-center mt-3 font-medium">Calculation based on 4.2m standard aluminum rails</p>
        </div>
      </div>
    </div>
  );
};

interface BOMItemProps {
  label: string;
  value: number;
  unit: string;
  color: string;
  description?: string;
  icon?: React.ReactNode;
}

const BOMItem: React.FC<BOMItemProps> = ({ label, value, unit, color, description, icon }) => (
  <div className="group">
    <div className="flex justify-between items-center py-1">
      <div className="flex items-center gap-2">
        <div className={`w-1.5 h-1.5 rounded-full ${color}`} />
        <span className="text-sm font-medium text-slate-600">{label}</span>
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className="text-base font-bold text-slate-900">{value}</span>
        <span className="text-[10px] font-bold text-slate-400 tracking-tighter uppercase">{unit}</span>
      </div>
    </div>
    {description && <p className="text-[10px] text-slate-400 ml-3.5 group-hover:text-slate-500 transition-colors">{description}</p>}
  </div>
);

export default BOMCard;
