
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Assets } from './pages/Assets';
import { Diagnostic } from './pages/Diagnostic';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/assets" element={<Assets />} />
          <Route path="/diagnostic" element={<Diagnostic />} />
          <Route path="/work-orders" element={<Placeholder title="Work Orders" />} />
          <Route path="/service" element={<Placeholder title="Field Service" />} />
          <Route path="/inventory" element={<Placeholder title="Inventory" />} />
        </Routes>
      </Layout>
    </Router>
  );
};

const Placeholder: React.FC<{ title: string }> = ({ title }) => (
  <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
    <div className="w-16 h-16 border-2 border-[#2d333d] border-dashed rounded-full flex items-center justify-center opacity-50">
      <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg>
    </div>
    <div>
      <h2 className="text-xl font-heading font-bold text-gray-300">{title} Module</h2>
      <p className="text-gray-500 text-sm">This module is currently in the deployment queue.</p>
    </div>
  </div>
);

export default App;
