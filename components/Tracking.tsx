
import React, { useState } from 'react';
import { Search, CheckCircle2, Clock, FileCheck, PackageCheck, ScrollText } from 'lucide-react';
import { ApplicationStatus } from '../types';

const Tracking: React.FC = () => {
  const [refNumber, setRefNumber] = useState('');
  const [isSearched, setIsSearched] = useState(false);

  const steps = [
    { label: ApplicationStatus.SUBMITTED, icon: ScrollText, date: '12 Oct 2023', active: true, completed: true },
    { label: ApplicationStatus.UNDER_REVIEW, icon: Clock, date: '15 Oct 2023', active: true, completed: true },
    { label: ApplicationStatus.INSPECTION, icon: Search, date: 'Pending', active: true, completed: false },
    { label: ApplicationStatus.APPROVED, icon: FileCheck, date: '', active: false, completed: false },
    { label: ApplicationStatus.CERTIFICATE_ISSUED, icon: PackageCheck, date: '', active: false, completed: false },
  ];

  return (
    <section id="track" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-3">
            <div className="p-10 lg:p-16 nafdac-gradient text-white flex flex-col justify-center">
              <h2 className="text-3xl font-extrabold mb-6">Real-Time Application Tracking</h2>
              <p className="text-emerald-50/80 mb-8 leading-relaxed">
                Stay updated on your regulatory journey. Enter your unique Application Reference Number 
                and Company Name to retrieve the current status of your submission.
              </p>
              <div className="flex items-center gap-3 p-4 bg-white/10 rounded-xl border border-white/20">
                <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                <span className="text-sm font-medium">Official status data synced every 15 minutes.</span>
              </div>
            </div>

            <div className="p-10 lg:p-16 col-span-2">
              <div className="mb-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Application Ref. Number</label>
                    <input 
                      type="text" 
                      placeholder="e.g. NAF/APP/2023/8892"
                      value={refNumber}
                      onChange={(e) => setRefNumber(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-nafdac-green/20 focus:border-nafdac-green transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Company Name</label>
                    <input 
                      type="text" 
                      placeholder="Enter registered company name"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-nafdac-green/20 focus:border-nafdac-green transition-all"
                    />
                  </div>
                </div>
                <button 
                  onClick={() => setIsSearched(true)}
                  className="w-full md:w-auto px-8 py-3 bg-nafdac-green text-white font-bold rounded-lg hover:bg-[#003d22] transition-colors flex items-center justify-center gap-2"
                >
                  <Search className="w-5 h-5" /> Track Application
                </button>
              </div>

              {isSearched && (
                <div className="mt-8 animate-in fade-in duration-500">
                  <div className="flex items-center justify-between mb-8">
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Live Progress Timeline</h4>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-bold rounded-full">ACTION REQUIRED: INSPECTION</span>
                  </div>
                  
                  <div className="relative">
                    {/* Line Background */}
                    <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 rounded-full overflow-hidden">
                       <div className="h-full bg-nafdac-green w-1/2 transition-all duration-1000"></div>
                    </div>

                    <div className="relative flex justify-between">
                      {steps.map((step, idx) => (
                        <div key={idx} className="flex flex-col items-center">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center relative z-10 transition-all duration-300 ${
                            step.completed ? 'bg-nafdac-green text-white shadow-lg' : 
                            step.active ? 'bg-white border-4 border-nafdac-green text-nafdac-green' : 
                            'bg-gray-100 text-gray-400 border-4 border-white'
                          }`}>
                            <step.icon className="w-5 h-5" />
                          </div>
                          <div className="mt-4 text-center">
                            <p className={`text-[11px] font-extrabold uppercase tracking-tighter ${step.active ? 'text-nafdac-green' : 'text-gray-400'}`}>
                              {step.label}
                            </p>
                            {step.date && <p className="text-[10px] text-gray-400 mt-1 font-medium">{step.date}</p>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tracking;
