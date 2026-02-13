
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp, Users, FileBarChart, CheckCircle } from 'lucide-react';

const data = [
  { name: 'Food', count: 4200 },
  { name: 'Drugs', count: 3100 },
  { name: 'Cosmetics', count: 1800 },
  { name: 'Medical Devices', count: 1200 },
  { name: 'Chemicals', count: 950 },
];

const Dashboard: React.FC = () => {
  const metrics = [
    { label: 'Total Applications', value: '142,508', icon: FileBarChart, trend: '+12% this month' },
    { label: 'Avg Review Time', value: '45 Days', icon: TrendingUp, trend: '-8% vs last year' },
    { label: 'Active Certificates', value: '28,491', icon: CheckCircle, trend: '+450 new' },
    { label: 'Compliance Rate', value: '98.2%', icon: Users, trend: 'High Excellence' },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Public Regulatory Dashboard</h2>
            <p className="text-gray-600">Real-time transparency into NAFDAC regulatory activities and efficiency metrics.</p>
          </div>
          <div className="text-right">
            <p className="text-[11px] font-extrabold text-gray-400 uppercase tracking-widest mb-1">System Status</p>
            <div className="flex items-center gap-2 justify-end">
              <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-sm font-bold text-gray-700">All Systems Operational</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {metrics.map((m, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4">
              <div className="p-3 bg-nafdac-green/5 text-nafdac-green rounded-xl">
                <m.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase mb-1">{m.label}</p>
                <p className="text-2xl font-extrabold text-gray-900 mb-1">{m.value}</p>
                <p className={`text-[10px] font-bold ${m.trend?.includes('+') ? 'text-green-600' : 'text-nafdac-green'}`}>{m.trend}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-800 mb-8">Registered Products by Category (2024 YTD)</h3>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#64748b', fontSize: 12, fontWeight: 600}} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#64748b', fontSize: 12}} 
                />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}} 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]} barSize={50}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#004d2c' : '#c5a059'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
