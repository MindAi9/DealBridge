import React from 'react';
import { useDealBridge } from '../../context/DealBridgeContext';
import { Users, Briefcase, FileText, TrendingUp, Shield, ArrowUpRight } from 'lucide-react';

export const OverviewTab: React.FC<{ onNavigate: (tab: string) => void }> = ({ onNavigate }) => {
  const { creators, brands, deals, currentUser, outreachRecords } = useDealBridge();

  const totalBudget = deals.reduce((acc, d) => acc + Number(d.brandBudget), 0);
  const totalCommission = deals.reduce((acc, d) => acc + Number(d.brokerageCommission), 0);
  const activeDeals = deals.filter((d) => d.dealStatus !== 'Completed' && d.dealStatus !== 'Cancelled');

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#1E1B4B] to-[#0B0F1A] border border-[#8B7CF6]/30 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#5046E5]/20 text-[#8B7CF6] text-xs font-semibold rounded-full border border-[#8B7CF6]/30">
            <Shield className="w-3.5 h-3.5" /> {currentUser?.role} Mode
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F5F7FF] font-['Manrope']">
            Welcome, {currentUser?.name || 'Admin'}!
          </h1>
          <p className="text-xs sm:text-sm text-[#C7C1FF] max-w-xl leading-relaxed">
            DealBridge shared database overview. Start adding brands, creators, and campaign deals using the navigation menu.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => onNavigate('brands')}
            className="py-3 px-5 bg-[#5046E5] hover:bg-[#5046E5]/90 text-white text-sm font-semibold rounded-xl shadow-lg transition-all flex items-center gap-2"
          >
            Add Brand <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-[#C7C1FF] uppercase tracking-wider">Total Creators</span>
            <div className="p-2.5 bg-[#5046E5]/20 rounded-xl text-[#8B7CF6]">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-[#F5F7FF] font-['Manrope'] mb-1">{creators.length}</div>
          <p className="text-xs text-[#C7C1FF]/70">Registered talent profiles</p>
        </div>

        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-[#C7C1FF] uppercase tracking-wider">Total Brands</span>
            <div className="p-2.5 bg-[#5046E5]/20 rounded-xl text-[#8B7CF6]">
              <Briefcase className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-[#F5F7FF] font-['Manrope'] mb-1">{brands.length}</div>
          <p className="text-xs text-[#C7C1FF]/70">Advertiser accounts</p>
        </div>

        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-[#C7C1FF] uppercase tracking-wider">Active Deals</span>
            <div className="p-2.5 bg-[#5046E5]/20 rounded-xl text-[#8B7CF6]">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-[#F5F7FF] font-['Manrope'] mb-1">{activeDeals.length}</div>
          <p className="text-xs text-[#C7C1FF]/70">Campaign agreements</p>
        </div>

        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-[#C7C1FF] uppercase tracking-wider">Brokerage Commission</span>
            <div className="p-2.5 bg-[#5046E5]/20 rounded-xl text-[#8B7CF6]">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-green-400 font-['Manrope'] mb-1">${totalCommission.toLocaleString()}</div>
          <p className="text-xs text-[#C7C1FF]/70">From ${totalBudget.toLocaleString()} volume</p>
        </div>
      </div>

      {/* Zero Records Empty State Reminder */}
      {creators.length === 0 && brands.length === 0 && deals.length === 0 && (
        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-3xl p-8 text-center space-y-4">
          <h3 className="text-xl font-bold font-['Manrope']">Your Workspace is Ready</h3>
          <p className="text-xs text-[#C7C1FF] max-w-md mx-auto">
            DealBridge starts with zero records to keep things clean. Use the sidebar to add your first brand partner or creator channel with automatic link previews.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={() => onNavigate('brands')}
              className="py-2.5 px-5 bg-[#5046E5] text-white text-xs font-semibold rounded-xl shadow"
            >
              Add First Brand
            </button>
            <button
              onClick={() => onNavigate('creators')}
              className="py-2.5 px-5 bg-white/5 text-[#C7C1FF] hover:text-white border border-[#8B7CF6]/30 text-xs font-semibold rounded-xl"
            >
              Add First Creator
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
