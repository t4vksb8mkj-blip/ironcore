
import React, { useState } from 'react';
import { getDiagnosticAdvice } from '../services/geminiService';
import { MOCK_ASSETS } from '../constants';

export const Diagnostic: React.FC = () => {
  const [assetId, setAssetId] = useState(MOCK_ASSETS[0].id);
  const [symptoms, setSymptoms] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const selectedAsset = MOCK_ASSETS.find(a => a.id === assetId);

  const handleDiagnose = async () => {
    if (!symptoms) return;
    setLoading(true);
    setResult(null);
    const data = await getDiagnosticAdvice(symptoms, selectedAsset?.model || 'Generic Heavy Machinery');
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 lg:space-y-8 animate-in slide-in-from-bottom duration-500">
      <div>
        <h2 className="text-2xl lg:text-3xl font-heading font-bold text-white">AI DIAGNOSTIC HUB</h2>
        <p className="text-sm lg:text-base text-gray-400">Input symptoms for real-time fault analysis.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-4 lg:space-y-6">
          <div className="bg-[#1a1d23] border border-[#2d333d] p-5 lg:p-6">
            <h3 className="font-heading font-bold text-gray-300 mb-4 uppercase text-xs tracking-widest">Target Unit</h3>
            <div className="space-y-4">
              <select 
                value={assetId}
                onChange={(e) => setAssetId(e.target.value)}
                className="w-full bg-[#0f1115] border border-[#2d333d] p-3 text-sm focus:border-amber-500 outline-none text-white font-medium"
              >
                {MOCK_ASSETS.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
              </select>
              {selectedAsset && (
                <div className="bg-black/20 p-3 space-y-2 border border-white/5">
                   <p className="text-[9px] text-gray-500 uppercase font-heading tracking-widest">Telemetry Data</p>
                   <div className="flex justify-between text-xs"><span className="text-gray-400">Model</span> <span className="text-white font-mono">{selectedAsset.model}</span></div>
                   <div className="flex justify-between text-xs"><span className="text-gray-400">Op Hours</span> <span className="text-white font-mono">{selectedAsset.hours}h</span></div>
                </div>
              )}
            </div>
          </div>
          
          <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-sm flex gap-3">
             <svg className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/></svg>
             <p className="text-[10px] lg:text-[11px] text-amber-500/80 leading-relaxed uppercase font-medium">
               Analysis utilizes manufacturer service schemas and fault history.
             </p>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#1a1d23] border border-[#2d333d] p-5 lg:p-6">
            <h3 className="font-heading font-bold text-gray-300 mb-4 uppercase text-xs tracking-widest">Symptom Log</h3>
            <textarea 
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder="Enter observed faults (e.g. erratic hydraulic pressure, cooling fan vibrations)..."
              className="w-full bg-[#0f1115] border border-[#2d333d] p-4 text-sm focus:border-amber-500 outline-none text-white h-48 lg:h-40 resize-none font-medium placeholder:text-gray-600"
            />
            <button 
              onClick={handleDiagnose}
              disabled={loading || !symptoms}
              className="mt-4 w-full bg-amber-500 hover:bg-amber-600 disabled:opacity-50 disabled:cursor-not-allowed text-black font-heading font-bold py-3.5 flex items-center justify-center gap-2 transition-all text-xs tracking-widest"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  COMMENCING SCAN...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M11.3 1.047a1 1 0 01.897.95l.006.14V3.01l.413.06a4.48 4.48 0 013.385 4.341l.004.2v4.757a4.5 4.5 0 001.21 3.102l.133.136a1 1 0 01.127 1.25l-.095.12a1 1 0 01-.84.44H3.45a1 1 0 01-.935-1.37l.044-.11a4.498 4.498 0 001.294-2.183l.035-.116.004-6.07a4.48 4.48 0 013.386-4.34l.412-.06V2.137a1 1 0 011.04-.99l.135.006zM11 15v1a2 2 0 11-4 0v-1h4z" clipRule="evenodd"/></svg>
                  RUN DIAGNOSTIC
                </>
              )}
            </button>
          </div>

          {result && (
            <div className="bg-[#1a1d23] border border-[#2d333d] overflow-hidden animate-in zoom-in-95 duration-300">
               <div className={`px-5 py-3 flex justify-between items-center ${
                 result.urgency === 'Critical' ? 'bg-red-600' : 'bg-amber-600'
               }`}>
                  <h4 className="font-heading font-bold text-white text-xs lg:text-sm tracking-widest">SYSTEM REPORT</h4>
                  <span className="bg-black/20 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest">{result.urgency}</span>
               </div>
               <div className="p-5 lg:p-6 space-y-6">
                  <div>
                    <h5 className="text-[9px] font-heading text-gray-500 mb-2 uppercase tracking-widest font-bold">Primary Diagnosis</h5>
                    <p className="text-white text-sm font-medium leading-relaxed">{result.diagnosis}</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h5 className="text-[9px] font-heading text-gray-500 mb-3 uppercase tracking-widest font-bold">Potential Root Causes</h5>
                      <ul className="space-y-3">
                        {result.potentialCauses.map((c: string, i: number) => (
                          <li key={i} className="flex items-start gap-2 text-xs lg:text-sm text-gray-300 leading-snug">
                            <span className="mt-1.5 w-1 h-1 bg-amber-500 rounded-full shrink-0"></span>
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h5 className="text-[9px] font-heading text-gray-500 mb-3 uppercase tracking-widest font-bold">Inventory Requirements</h5>
                      <div className="space-y-2">
                        {result.recommendedParts.map((p: string, i: number) => (
                          <div key={i} className="bg-white/5 border border-white/5 p-2 flex justify-between items-center group hover:bg-white/10 transition-colors">
                            <span className="text-[10px] lg:text-xs text-white font-medium">{p}</span>
                            <span className="text-[9px] text-gray-500 font-mono">STOCK: READY</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-[#2d333d] flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                    <div>
                       <p className="text-[10px] text-gray-500 uppercase font-heading font-bold">Labor Est.</p>
                       <p className="text-xl font-bold text-white">{result.estimatedLaborHours} HRS</p>
                    </div>
                    <button className="bg-white text-black font-heading font-bold px-6 py-3 hover:bg-gray-200 transition-colors text-xs tracking-widest shadow-lg active:scale-95">
                      DEPLOY WORK ORDER
                    </button>
                  </div>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
