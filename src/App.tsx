/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { DealBridgeProvider, useDealBridge } from './context/DealBridgeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingPage } from './components/LandingPage';
import { RequestDemoView } from './components/RequestDemoView';
import { DashboardLayout } from './components/Dashboard/DashboardLayout';
import { ToastContainer } from './components/ToastContainer';

const DealBridgeApp: React.FC = () => {
  const { currentView } = useDealBridge();

  return (
    <div className="min-h-screen bg-[#0B0F1A] text-[#F5F7FF] flex flex-col font-['Inter',sans-serif] selection:bg-[#5046E5] selection:text-white">
      {currentView === 'dashboard' ? (
        <DashboardLayout />
      ) : (
        <>
          <Navbar />
          <main className="flex-1">
            {currentView === 'request-demo' ? <RequestDemoView /> : <LandingPage />}
          </main>
          <Footer />
        </>
      )}
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <DealBridgeProvider>
      <DealBridgeApp />
    </DealBridgeProvider>
  );
}
