
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { THEME, MOCK_ASSETS, MOCK_WORK_ORDERS } from '../constants';
import { Priority, WorkOrderStatus } from '../types';

const STATS_DATA = [
  { label: 'Total Assets', value: '142', sub: '+3 this month', color: 'blue' },
  { label: 'Out of Service', value: '8', sub: 'Critical Repairs', color: 'red' },
  { label: 'Maintenance Backlog', value: '24', sub: 'Hours: 340', color: 'orange' },
  { label: 'Fleet Availability', value: '94.2%', sub: 'Target: 96%', color: 'green' },
];

const CHART_DATA = [
  { name: 'Jan', downtime: 45, compliance: 88 },
  { name: 'Feb', downtime: 52, compliance: 92 },
  { name: 'Mar', downtime: 38, compliance: 95 },
  { name: 'Apr', downtime: 65, compliance: 89 },
  { name: 'May', downtime: 48, compliance: 94 },
];

const AVAILABILITY_DATA = [
  { name: 'In Service', value: 128, color: '#fbbf24' }, // Caterpillar Yellow
  { name: 'Maintenance', value: 14, color: '#2d333d' }, // Muted Industrial Gray
];

const StatCard: React.FC<{ stat: typeof STATS_DATA[0] }> = ({ stat }) => (
  <div className="bg-[#1a1d23] border border-[#2d333d] p-4 lg:p-6 relative overflow-hidden group">
    <div className="absolute top-0 right-0 p-1 opacity-20 transition-opacity group-hover:opacity-40">
       <svg className="w-12 h-12 lg:w-16 lg:h-16 text-gray-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
    </div>
    <p className="text-[10px] lg:text-xs font-heading text-gray-400 mb-1">{stat.label}</p>
    <p className="text-2xl lg:text-3xl font-bold text-white mb-2">{stat.value}</p>
    <p className={`text-[10px] lg:text-xs font-semibold ${
      stat.color === 'red' ? 'text-red-500' : 
      stat.color === 'orange' ? 'text-orange-500' : 
      stat.color === 'green' ? 'text-green-500' : 'text-blue-500'
    }`}>{stat.sub}</p>
    <div className={`absolute bottom-0 left-0 h-1 transition-all duration-300 w-full opacity-30 ${
      stat.color === 'red' ? 'bg-red-500' : 
      stat.color === 'orange' ? 'bg-orange-500' : 
      stat.color === 'green' ? 'bg-green-500' : 'bg-blue-500'
    }`}></div>
  </div>
);

const PriorityBadge: React.FC<{ priority: Priority }> = ({ priority }) => {
  const styles = {
    [Priority.CRITICAL]: 'bg-red-500/10 text-red-500 border-red-500/50',
    [Priority.HIGH]: 'bg-orange-500/10 text-orange-500 border-orange-500/50',
    [Priority.MEDIUM]: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/50',
    [Priority.LOW]: 'bg-blue-500/10 text-blue-500 border-blue-500/50',
  };
  return (
    <span className={`px-2 py-0.5 rounded-sm border text-[10px] font-bold uppercase tracking-wider whitespace-nowrap ${styles[priority]}`}>
      {priority}
    </span>
  );
};

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
        <div>
          <h2 className="text-2xl lg:text-3xl font-heading font-bold text-white">COMMAND CENTER</h2>
          <p className="text-sm text-gray-400">Real-time fleet operations and maintenance</p>
        </div>
        <div className="flex gap-2">
          <button className="flex-1 sm:flex-none px-4 py-2 bg-gray-800 border border-gray-700 text-xs font-heading hover:bg-gray-700 transition-colors">7 DAYS</button>
          <button className="flex-1 sm:flex-none px-4 py-2 bg-amber-500 text-black text-xs font-heading font-bold">30 DAYS</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS_DATA.map((s, idx) => <StatCard key={idx} stat={s} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[#1a1d23] border border-[#2d333d] p-4 lg:p-6">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-6 gap-2">
            <h3 className="font-heading font-bold text-gray-300 text-sm lg:text-base uppercase tracking-widest">Downtime Trends</h3>
            <div className="flex gap-4 text-[10px]">
              <span className="flex items-center gap-1"><span className="w-2 h-2 bg-amber-500"></span> Downtime</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 bg-blue-500"></span> Compliance</span>
            </div>
          </div>
          <div className="h-48 lg:h-64 min-w-0">
            <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
              <BarChart data={CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d333d" vertical={false} />
                <XAxis dataKey="name" stroke="#4b5563" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#4b5563" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                   contentStyle={{ backgroundColor: '#1a1d23', border: '1px solid #2d333d', borderRadius: '4px', fontSize: '10px' }}
                   itemStyle={{ color: '#f3f4f6' }}
                />
                <Bar dataKey="downtime" fill="#fbbf24" radius={[2, 2, 0, 0]} />
                <Bar dataKey="compliance" fill="#3b82f6" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#1a1d23] border border-[#2d333d] p-6 flex flex-col items-center">
          <h3 className="font-heading font-bold text-gray-300 mb-6 uppercase text-sm self-start tracking-widest">Fleet Availability</h3>
          
          <div className="relative w-40 h-40 lg:w-48 lg:h-48 flex items-center justify-center min-w-0 min-h-0">
            <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
              <PieChart>
                <Pie
                  data={AVAILABILITY_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius="75%"
                  outerRadius="100%"
                  paddingAngle={0}
                  dataKey="value"
                  startAngle={90}
                  endAngle={450}
                  stroke="none"
                >
                  {AVAILABILITY_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
               <span className="text-xl lg:text-3xl font-bold text-white tracking-tighter">90%</span>
               <span className="text-[8px] lg:text-[10px] text-gray-400 font-heading font-bold">UPTIME</span>
            </div>
          </div>

          <div className="mt-8 space-y-4 w-full">
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] lg:text-xs">
                 <span className="text-gray-400 uppercase font-bold tracking-wider">In Service</span>
                 <span className="text-white font-mono">128 UNITS</span>
              </div>
              <div className="w-full bg-gray-800 h-2 rounded-none overflow-hidden border border-white/5">
                 <div className="bg-[#fbbf24] h-full w-[90%] transition-all duration-1000 ease-out"></div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] lg:text-xs pt-1">
                 <span className="text-gray-400 uppercase font-bold tracking-wider">Maintenance</span>
                 <span className="text-white font-mono">14 UNITS</span>
              </div>
              <div className="w-full bg-gray-800 h-2 rounded-none overflow-hidden border border-white/5">
                 <div className="bg-gray-600 h-full w-[10%] transition-all duration-1000 ease-out"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#1a1d23] border border-[#2d333d]">
        <div className="p-4 border-b border-[#2d333d] flex justify-between items-center bg-black/20">
          <h3 className="font-heading font-bold text-gray-300 text-sm tracking-widest uppercase">Active Work Orders</h3>
          <button className="text-[10px] text-amber-500 font-heading hover:underline uppercase font-bold tracking-widest">View All</button>
        </div>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-left min-w-[800px] lg:min-w-0">
            <thead>
              <tr className="text-gray-500 text-[10px] font-heading border-b border-[#2d333d] uppercase">
                <th className="px-6 py-3 font-bold">WO-ID</th>
                <th className="px-6 py-3 font-bold">Asset Unit</th>
                <th className="px-6 py-3 font-bold">Symptom/Task</th>
                <th className="px-6 py-3 font-bold">Priority</th>
                <th className="px-6 py-3 font-bold">Due Date</th>
                <th className="px-6 py-3 font-bold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2d333d]">
              {MOCK_WORK_ORDERS.map((wo) => (
                <tr key={wo.id} className="text-xs lg:text-sm hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-amber-500 font-bold">{wo.id}</td>
                  <td className="px-6 py-4 text-white font-bold">{wo.assetName}</td>
                  <td className="px-6 py-4 text-gray-400 truncate max-w-[240px] italic">"{wo.title}"</td>
                  <td className="px-6 py-4">
                    <PriorityBadge priority={wo.priority} />
                  </td>
                  <td className="px-6 py-4 text-gray-400 font-mono">{wo.dueDate}</td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-2">
                       <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          wo.status === WorkOrderStatus.IN_PROGRESS ? 'bg-amber-500 animate-pulse' : 'bg-gray-500'
                       }`}></span>
                       <span className="text-[10px] uppercase font-bold text-gray-300 whitespace-nowrap tracking-wider">{wo.status}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
