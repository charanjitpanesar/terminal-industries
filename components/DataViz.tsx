
import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';

const data = [
  { name: '00:00', throughput: 12, efficiency: 85 },
  { name: '04:00', throughput: 8, efficiency: 82 },
  { name: '08:00', throughput: 45, efficiency: 94 },
  { name: '12:00', throughput: 65, efficiency: 91 },
  { name: '16:00', throughput: 55, efficiency: 93 },
  { name: '20:00', throughput: 30, efficiency: 88 },
  { name: '23:59', throughput: 15, efficiency: 86 },
];

export const YardStatsChart: React.FC = () => {
  return (
    <div className="w-full h-[300px] bg-terminal-charcoal/50 p-6 rounded-2xl border border-terminal-muted/20 backdrop-blur-md">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-semibold text-terminal-silver uppercase tracking-wider">Yard Optimization Delta</h3>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-terminal-neon"></div>
            <span className="text-[10px] text-terminal-muted">Throughput</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-white"></div>
            <span className="text-[10px] text-terminal-muted">Efficiency %</span>
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorThroughput" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
          <XAxis 
            dataKey="name" 
            stroke="#475569" 
            fontSize={10} 
            tickLine={false} 
            axisLine={false} 
          />
          <YAxis 
            stroke="#475569" 
            fontSize={10} 
            tickLine={false} 
            axisLine={false} 
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
            itemStyle={{ fontSize: '12px' }}
          />
          <Area 
            type="monotone" 
            dataKey="throughput" 
            stroke="#38bdf8" 
            fillOpacity={1} 
            fill="url(#colorThroughput)" 
            strokeWidth={3}
          />
          <Area 
            type="monotone" 
            dataKey="efficiency" 
            stroke="#ffffff" 
            fillOpacity={0} 
            strokeWidth={2}
            strokeDasharray="5 5"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
