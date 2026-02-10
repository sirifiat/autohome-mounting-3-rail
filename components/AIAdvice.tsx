
import React from 'react';
import { Sparkles, HardHat, ShieldAlert, BookOpen } from 'lucide-react';
import { AIAdviceResponse } from '../types';

interface AIAdviceProps {
  advice: AIAdviceResponse;
  loading: boolean;
}

const AIAdvice: React.FC<AIAdviceProps> = ({ advice, loading }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden relative">
      {loading && (
        <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] z-10 flex items-center justify-center">
            <div className="flex flex-col items-center gap-3">
                <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
                <p className="text-sm font-bold text-indigo-600">Analyzing layout with Gemini...</p>
            </div>
        </div>
      )}
      
      <div className="p-4 border-b border-slate-100 flex items-center gap-2 bg-indigo-50/50">
        <Sparkles className="w-5 h-5 text-indigo-600" />
        <h2 className="font-semibold text-slate-800 uppercase tracking-tight text-sm">AI Installation Intelligence</h2>
      </div>

      <div className="p-6">
        <div className="mb-8">
          <p className="text-slate-600 italic leading-relaxed text-sm">"{advice.summary}"</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <HardHat className="w-4 h-4 text-emerald-500" />
              Expert Pro Tips
            </h3>
            <ul className="space-y-3">
              {advice.installationTips.map((tip, i) => (
                <li key={i} className="text-xs text-slate-500 flex gap-2">
                  <span className="text-emerald-500 font-bold">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <ShieldAlert className="w-4 h-4 text-rose-500" />
              Critical Safety Warnings
            </h3>
            <ul className="space-y-3">
              {advice.safetyWarnings.map((warn, i) => (
                <li key={i} className="text-xs text-slate-500 flex gap-2">
                  <span className="text-rose-500 font-bold">!</span>
                  {warn}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100">
          <h3 className="flex items-center gap-2 text-sm font-bold text-slate-800 mb-2">
            <BookOpen className="w-4 h-4 text-blue-500" />
            Structural Considerations
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
            {advice.structuralConsiderations}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIAdvice;
