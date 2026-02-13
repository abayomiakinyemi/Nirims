
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Tracking from './components/Tracking';
import Guidance from './components/Guidance';
import Integration from './components/Integration';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';
import AIHelper from './components/AIHelper';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-grow">
        {/* No padding-top here as the Header is sticky and takes up flow space, 
            but the Hero component now handles internal padding more robustly */}
        <Hero />
        <Services />
        <Tracking />
        <Guidance />
        <Integration />
        <Dashboard />
      </main>
      <Footer />
      <AIHelper />
    </div>
  );
};

export default App;
