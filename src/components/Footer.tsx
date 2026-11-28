import React from 'react';
import { useDealBridge } from '../context/DealBridgeContext';
import { Shield } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCurrentView } = useDealBridge();

  return (
    <footer className="bg-[#05070D] border-t border-[#8B7CF6]/20 text-[#C7C1FF] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-2">
            <div
              onClick={() => setCurrentView('landing')}
              className="flex items-center gap-3 cursor-pointer group w-fit"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-[#5046E5] to-[#8B7CF6] rounded-xl flex items-center justify-center shadow-lg shadow-[#5046E5]/30">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight text-[#F5F7FF] font-['Manrope']">
                  Deal<span className="text-[#8B7CF6]">Bridge</span>
                </span>
                <span className="block text-[10px] uppercase tracking-widest text-[#C7C1FF]/70 font-semibold">
                  Connect. Collaborate. Grow.
                </span>
              </div>
            </div>
            <p className="text-xs text-[#C7C1FF]/80 leading-relaxed max-w-md">
              DealBridge helps brands discover creators, manage collaborations and build meaningful partnerships through one streamlined platform.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-sm font-semibold text-[#F5F7FF] uppercase tracking-wider mb-4 font-['Manrope']">Platform</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => setCurrentView('landing')} className="hover:text-[#F5F7FF] transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('request-demo')} className="hover:text-[#F5F7FF] transition-colors">
                  Request Demo
                </button>
              </li>
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-sm font-semibold text-[#F5F7FF] uppercase tracking-wider mb-4 font-['Manrope']">Contact</h4>
            <ul className="space-y-2 text-xs">
              <li className="text-[#F5F7FF]">promotragib@proton.me</li>
              <li className="text-[#C7C1FF]/70">Silicon Valley, CA</li>
              <li className="text-[#C7C1FF]/70">Secure Cloud Infrastructure</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-[#C7C1FF]/60 gap-4">
          <p>© {new Date().getFullYear()} DealBridge. All rights reserved. Creator & Brand Management Platform.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
