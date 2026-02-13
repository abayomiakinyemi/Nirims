
import React from 'react';
import { Download, FileText, Calendar, BookOpen, HelpCircle, PlayCircle, Info } from 'lucide-react';

const Guidance: React.FC = () => {
  const categories = [
    { title: 'Regulatory Guidelines', icon: BookOpen, count: 24 },
    { title: 'Dossier Templates', icon: FileText, count: 12 },
    { title: 'Fee Schedules', icon: Calendar, count: 5 },
    { title: 'Help & FAQ', icon: HelpCircle, count: 150 },
  ];

  const popularDocs = [
    { title: 'Quality Manual for Importers', format: 'PDF', size: '2.4 MB' },
    { title: 'GMP Inspection Checklist v4.0', format: 'DOCX', size: '1.1 MB' },
    { title: 'Marketing Authorization Fee Structure 2024', format: 'PDF', size: '450 KB' },
    { title: 'Adverse Drug Reaction Reporting Guide', format: 'PDF', size: '3.2 MB' },
  ];

  return (
    <section id="resources" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <div className="sticky top-24">
              <h2 className="text-3xl font-extrabold text-gray-900 mb-6 leading-tight">Industry Technical Guidance</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Empowering regulated entities with official documentation, compliance templates, 
                and comprehensive learning resources for successful regulatory pathways.
              </p>
              
              <div className="space-y-4">
                <button className="w-full p-4 bg-nafdac-green/5 border border-nafdac-green/20 rounded-xl flex items-center gap-4 group hover:bg-nafdac-green hover:text-white transition-all">
                  <PlayCircle className="w-6 h-6 text-nafdac-green group-hover:text-white" />
                  <div className="text-left">
                    <p className="text-sm font-bold">Video Tutorials</p>
                    <p className="text-[11px] opacity-70">Watch how-to guides for iRIMS</p>
                  </div>
                </button>
                <button className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl flex items-center gap-4 group hover:bg-nafdac-green hover:text-white transition-all">
                  <Info className="w-6 h-6 text-gray-400 group-hover:text-white" />
                  <div className="text-left">
                    <p className="text-sm font-bold">First-Time User Guide</p>
                    <p className="text-[11px] text-gray-500 group-hover:text-emerald-100">Quick start instructions for new companies</p>
                  </div>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:w-2/3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              {categories.map((cat, idx) => (
                <div key={idx} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:border-nafdac-green transition-colors cursor-pointer group">
                  <div className="flex items-center justify-between mb-4">
                    <cat.icon className="w-8 h-8 text-nafdac-green" />
                    <span className="text-xs font-bold text-gray-400 bg-white px-2 py-1 rounded-md">{cat.count} Files</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800">{cat.title}</h3>
                </div>
              ))}
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm">
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <h4 className="font-bold text-gray-900">Most Downloaded Guidelines</h4>
                <button className="text-nafdac-green text-xs font-bold uppercase hover:underline">View All Library</button>
              </div>
              <div className="divide-y divide-gray-50">
                {popularDocs.map((doc, idx) => (
                  <div key={idx} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-red-50 text-red-600 rounded flex items-center justify-center font-bold text-xs">
                        {doc.format}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-800">{doc.title}</p>
                        <p className="text-[11px] text-gray-500">{doc.size} • Updated Oct 2023</p>
                      </div>
                    </div>
                    <button className="p-2 text-gray-400 hover:text-nafdac-green transition-colors">
                      <Download className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Guidance;
