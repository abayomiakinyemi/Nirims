
import React from 'react';
import { Mail, Phone, MapPin, Shield, Twitter, Facebook, Linkedin, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="help" className="bg-[#002d19] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Shield className="w-8 h-8 text-emerald-400" />
              <h2 className="font-extrabold text-xl">NAFDAC iRIMS</h2>
            </div>
            <p className="text-emerald-100/60 text-sm leading-relaxed mb-8">
              National Agency for Food and Drug Administration and Control. 
              Safeguarding the health of the nation through effective and digital-first regulation.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-emerald-400 hover:text-nafdac-green transition-all"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-emerald-400 hover:text-nafdac-green transition-all"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-emerald-400 hover:text-nafdac-green transition-all"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-emerald-400 hover:text-nafdac-green transition-all"><Youtube className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-8">Quick Links</h4>
            <ul className="space-y-4 text-sm text-emerald-100/60">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Regulatory Services</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Product Search</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Industry Portal Login</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">GMP Verification</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Laboratory Network</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-8">Support Center</h4>
            <ul className="space-y-4 text-sm text-emerald-100/60">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Raise Support Ticket</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Technical FAQs</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Developer API Docs</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Dossier Templates</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Call Center Status</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-8">Contact NAFDAC</h4>
            <div className="space-y-6 text-sm text-emerald-100/60">
              <div className="flex gap-4">
                <MapPin className="w-5 h-5 text-emerald-400 shrink-0" />
                <p>Plot 2032, Olusegun Obasanjo Way, Wuse Zone 7, Abuja, Nigeria.</p>
              </div>
              <div className="flex gap-4">
                <Phone className="w-5 h-5 text-emerald-400 shrink-0" />
                <p>+234 1-4609750 (Main Line)<br/>0700-NAFDAC (Support)</p>
              </div>
              <div className="flex gap-4">
                <Mail className="w-5 h-5 text-emerald-400 shrink-0" />
                <p>nafdac@nafdac.gov.ng<br/>irims.support@nafdac.gov.ng</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] text-emerald-100/40 uppercase font-bold tracking-widest">
          <p>© 2024 NAFDAC iRIMS. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-emerald-400">Privacy Policy</a>
            <a href="#" className="hover:text-emerald-400">Terms of Use</a>
            <a href="#" className="hover:text-emerald-400">Accessibility Statement</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
