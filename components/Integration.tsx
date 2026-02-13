
import React from 'react';
import { Network, Database, Server, UserCheck, Microscope, ScanEye } from 'lucide-react';

const Integration: React.FC = () => {
  const nodes = [
    { label: 'Revenue Service (TIN)', icon: Database, color: 'blue' },
    { label: 'Pharmacists Council', icon: UserCheck, color: 'purple' },
    { label: 'NAFDAC Laboratories', icon: Microscope, color: 'green' },
    { label: 'GMP Inspection Unit', icon: ScanEye, color: 'amber' },
    { label: 'Remote Platform', icon: Server, color: 'indigo' },
  ];

  return (
    <section className="py-24 nafdac-gradient text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl font-extrabold mb-4">Interconnected Regulatory Ecosystem</h2>
          <p className="text-emerald-100 opacity-80 max-w-2xl mx-auto">
            Our platform integrates with key national and internal entities to ensure data transparency, 
            rapid verification, and high-integrity regulatory decisions.
          </p>
        </div>

        <div className="relative h-[400px] flex items-center justify-center">
          {/* Central Hub */}
          <div className="relative z-20 w-32 h-32 bg-white rounded-3xl flex flex-col items-center justify-center shadow-2xl">
            <Network className="w-12 h-12 text-nafdac-green mb-2" />
            <span className="text-nafdac-green font-black text-sm uppercase tracking-tighter">iRIMS Core</span>
            <div className="absolute inset-0 bg-white rounded-3xl animate-ping opacity-20"></div>
          </div>

          {/* Connection Lines (SVGs) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
            <line x1="50%" y1="50%" x2="20%" y2="20%" stroke="white" strokeWidth="2" strokeDasharray="5,5" />
            <line x1="50%" y1="50%" x2="80%" y2="20%" stroke="white" strokeWidth="2" strokeDasharray="5,5" />
            <line x1="50%" y1="50%" x2="15%" y2="70%" stroke="white" strokeWidth="2" strokeDasharray="5,5" />
            <line x1="50%" y1="50%" x2="85%" y2="70%" stroke="white" strokeWidth="2" strokeDasharray="5,5" />
            <line x1="50%" y1="50%" x2="50%" y2="85%" stroke="white" strokeWidth="2" strokeDasharray="5,5" />
          </svg>

          {/* Nodes */}
          <div className="absolute top-[10%] left-[15%] flex flex-col items-center animate-bounce transition-all duration-[3000ms]">
            <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center shadow-lg mb-2">
              <Database className="w-8 h-8 text-white" />
            </div>
            <p className="text-xs font-bold whitespace-nowrap">Revenue Service (TIN)</p>
          </div>

          <div className="absolute top-[10%] right-[15%] flex flex-col items-center animate-pulse">
            <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center shadow-lg mb-2">
              <UserCheck className="w-8 h-8 text-white" />
            </div>
            <p className="text-xs font-bold whitespace-nowrap">Pharmacists Council</p>
          </div>

          <div className="absolute bottom-[10%] left-[10%] flex flex-col items-center">
            <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-lg mb-2">
              <Microscope className="w-8 h-8 text-white" />
            </div>
            <p className="text-xs font-bold whitespace-nowrap">NAFDAC Laboratories</p>
          </div>

          <div className="absolute bottom-[10%] right-[10%] flex flex-col items-center">
            <div className="w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center shadow-lg mb-2">
              <ScanEye className="w-8 h-8 text-white" />
            </div>
            <p className="text-xs font-bold whitespace-nowrap">GMP Inspection Unit</p>
          </div>

          <div className="absolute bottom-[2%] left-[50%] -translate-x-1/2 flex flex-col items-center">
            <div className="w-16 h-16 bg-indigo-500 rounded-2xl flex items-center justify-center shadow-lg mb-2">
              <Server className="w-8 h-8 text-white" />
            </div>
            <p className="text-xs font-bold whitespace-nowrap">Remote Platform</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Integration;
