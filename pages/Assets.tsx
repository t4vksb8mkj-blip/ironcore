
import React, { useState, useMemo } from 'react';
import { MOCK_ASSETS } from '../constants';
import { AssetStatus } from '../types';

export const Assets: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Comprehensive list of filterable statuses
  const statuses = [
    AssetStatus.IN_SERVICE,
    AssetStatus.UNDER_REPAIR,
    AssetStatus.OUT_OF_SERVICE
  ];

  const filteredAssets = useMemo(() => {
    return MOCK_ASSETS.filter(asset => {
      // Status match
      const matchesFilter = filter === 'All' || asset.status === filter;
      
      // Search match (Name, Model, Serial, or Technician)
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = searchTerm === '' || 
                           asset.name.toLowerCase().includes(searchLower) ||
                           asset.model.toLowerCase().includes(searchLower) ||
                           asset.serial.toLowerCase().includes(searchLower) ||
                           (asset.assignedTechnician && asset.assignedTechnician.toLowerCase().includes(searchLower));

      return matchesFilter && matchesSearch;
    });
  }, [filter, searchTerm]);

  const FilterButton: React.FC<{ label: string; active: boolean; onClick: () => void }> = ({ label, active, onClick }) => (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-[10px] font-heading border transition-all whitespace-nowrap tracking-widest font-bold ${
        active 
          ? 'bg-amber-500 border-amber-500 text-black shadow-[0_0_15px_rgba(251,191,36,0.3)]' 
          : 'border-[#2d333d] text-gray-500 hover:text-white hover:border-gray-500 bg-[#1a1d23]/50'
      }`}
    >
      {label.toUpperCase()}
    </button>
  );

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6">
        <div>
          <h2 className="text-2xl lg:text-3xl font-heading font-bold text-white tracking-tight">ASSET REGISTER</h2>
          <p className="text-sm text-gray-400 font-medium">
            Total Fleet Intelligence: <span className="text-amber-500 font-bold">{filteredAssets.length}</span> Units Filtered
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search serial, tech, or unit..." 
              className="w-full sm:w-72 bg-[#1a1d23] border border-[#2d333d] px-4 py-2.5 text-xs focus:outline-none focus:border-amber-500 transition-colors text-white placeholder:text-gray-600 font-medium"
            />
            <svg className="absolute right-3 top-3 w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          </div>
          <button className="bg-amber-500 hover:bg-amber-600 text-black px-6 py-2.5 font-heading text-xs font-bold flex items-center justify-center gap-2 rounded-sm active:scale-95 transition-all shadow-lg">
             <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"/></svg>
             REGISTER NEW ASSET
          </button>
        </div>
      </div>

      {/* Filter Section */}
      <div className="space-y-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-[9px] font-heading font-bold text-gray-500 tracking-[0.2em] uppercase mb-1">
             <span className="w-4 h-px bg-gray-700"></span>
             Service Status Filters
          </div>
          <div className="flex gap-2 overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar items-center">
            <FilterButton 
              label="All Fleet" 
              active={filter === 'All'} 
              onClick={() => setFilter('All')} 
            />
            <div className="h-6 w-px bg-gray-800 mx-1 shrink-0"></div>
            
            {/* Status Filters */}
            {statuses.map(status => (
              <FilterButton 
                key={status} 
                label={status} 
                active={filter === status} 
                onClick={() => setFilter(status)} 
              />
            ))}
          </div>
        </div>
      </div>

      {/* Grid Section */}
      {filteredAssets.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6 pb-12">
          {filteredAssets.map(asset => (
            <div 
              key={asset.id} 
              className="bg-[#1a1d23] border border-[#2d333d] group cursor-pointer hover:border-amber-500/50 transition-all duration-300 flex flex-col shadow-2xl"
            >
              <div className="relative aspect-video overflow-hidden bg-black/40">
                <img 
                  src={asset.image} 
                  alt={asset.name} 
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 group-hover:opacity-80 transition-all duration-700"
                />
                <div className="absolute top-0 right-0 p-3">
                   <span className={`px-2 py-0.5 rounded-none text-[9px] font-bold uppercase tracking-tighter shadow-xl border border-white/10 ${
                     asset.status === AssetStatus.IN_SERVICE ? 'bg-green-600/90 text-white' :
                     asset.status === AssetStatus.UNDER_REPAIR ? 'bg-amber-600/90 text-white' : 'bg-red-600/90 text-white'
                   }`}>
                     {asset.status}
                   </span>
                </div>
                <div className="absolute bottom-0 left-0 p-3 bg-gradient-to-t from-black/90 to-transparent w-full">
                   <p className="text-[10px] font-heading text-amber-500 font-bold tracking-widest uppercase">
                     {asset.assignedTechnician ? `TECH: ${asset.assignedTechnician}` : 'UNASSIGNED'}
                   </p>
                   <h4 className="text-sm lg:text-base text-white font-bold truncate tracking-tight">{asset.name}</h4>
                </div>
              </div>
              
              <div className="p-4 space-y-4 flex-1 flex flex-col bg-[#14171c]/50">
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-black/20 p-2 rounded-sm border border-white/5">
                     <p className="text-[9px] font-heading text-gray-500 uppercase font-bold tracking-wider">Meter</p>
                     <p className="text-xs font-mono text-white font-bold">{asset.hours.toLocaleString()} H</p>
                  </div>
                  <div className="bg-black/20 p-2 rounded-sm border border-white/5">
                     <p className="text-[9px] font-heading text-gray-500 uppercase font-bold tracking-wider">Serial</p>
                     <p className="text-xs font-mono text-gray-400 truncate">{asset.serial}</p>
                  </div>
                </div>
                
                <div className="pt-3 mt-auto border-t border-[#2d333d] flex justify-between items-center">
                   <div className="flex items-center gap-1.5 text-[9px] text-gray-400 uppercase font-bold truncate">
                      <svg className="w-3.5 h-3.5 shrink-0 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                      </svg>
                      <span className="truncate">{asset.location}</span>
                   </div>
                   <button className="text-gray-500 group-hover:text-amber-500 transition-colors p-1 bg-[#1a1d23] border border-[#2d333d] hover:border-amber-500/50">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
                      </svg>
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-20 flex flex-col items-center justify-center text-center space-y-4 bg-[#1a1d23] border border-[#2d333d] border-dashed rounded-lg opacity-60">
           <div className="p-4 bg-gray-800/50 rounded-full">
              <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
           </div>
           <div>
              <p className="text-lg font-heading font-bold text-gray-300 uppercase tracking-tighter">No Units Matching Criteria</p>
              <p className="text-sm text-gray-500 max-w-xs mx-auto">Verify your service status filter or search parameters.</p>
           </div>
           <button 
             onClick={() => { setFilter('All'); setSearchTerm(''); }}
             className="text-amber-500 font-heading text-xs font-bold hover:underline tracking-widest border border-amber-500/20 px-4 py-2 hover:bg-amber-500/5 transition-all"
           >
             RESET GLOBAL FILTERS
           </button>
        </div>
      )}
    </div>
  );
};
