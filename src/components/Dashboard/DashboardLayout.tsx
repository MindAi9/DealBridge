import React, { useState } from 'react';
import { useDealBridge } from '../../context/DealBridgeContext';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  FileText,
  UserCheck,
  TrendingUp,
  Award,
  DollarSign,
  Clock,
  Settings,
  LogOut,
  Shield,
  Menu,
  X,
  Home,
  User,
} from 'lucide-react';
import { OverviewTab } from './OverviewTab';
import { CreatorsTab } from './CreatorsTab';
import { BrandsTab } from './BrandsTab';
import { DealsTab } from './DealsTab';
import { TeamTab } from './TeamTab';
import { OutreachTrackerTab } from './OutreachTrackerTab';
import { PermanentPartnersTab } from './PermanentPartnersTab';
import { CommissionEarningsTab } from './CommissionEarningsTab';
import { ActivityLogTab } from './ActivityLogTab';
import { SettingsTab } from './SettingsTab';
import { ProfileSettingsModal } from '../ProfileSettingsModal';

export const DashboardLayout: React.FC = () => {
  const { currentUser, logoutUser, setCurrentView } = useDealBridge();
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'creators', label: 'Creators', icon: Users },
    { id: 'brands', label: 'Brands', icon: Briefcase },
    { id: 'deals', label: 'Deals', icon: FileText },
    { id: 'team', label: 'Team Members', icon: UserCheck },
    { id: 'outreach', label: 'Outreach Tracker', icon: TrendingUp },
    { id: 'partners', label: 'Permanent Partners', icon: Award },
    { id: 'commission', label: 'Commission & Earnings', icon: DollarSign },
    { id: 'activity', label: 'Activity Log', icon: Clock },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#0B0F1A] text-[#F5F7FF] flex flex-col md:flex-row">
      {/* Mobile Header Toggle */}
      <div className="md:hidden bg-[#1E1B4B] border-b border-[#8B7CF6]/20 p-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#5046E5] rounded-lg flex items-center justify-center text-white font-bold">D</div>
          <span className="font-extrabold text-lg text-[#F5F7FF] font-['Manrope']">DealBridge</span>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-[#C7C1FF] hover:text-white p-2 rounded-lg bg-white/5"
        >
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-40 w-72 bg-[#1E1B4B] border-r border-[#8B7CF6]/20 flex flex-col transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Brand */}
        <div className="p-6 border-b border-[#8B7CF6]/25 flex items-center justify-between">
          <div
            onClick={() => setCurrentView('landing')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-[#5046E5] to-[#8B7CF6] rounded-xl flex items-center justify-center shadow-lg">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-[#F5F7FF] font-['Manrope']">
                Deal<span className="text-[#8B7CF6]">Bridge</span>
              </span>
              <span className="block text-[10px] uppercase tracking-widest text-[#C7C1FF]/70 font-semibold">
                Dashboard
              </span>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden text-[#C7C1FF] hover:text-white p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Profile Card */}
        <div
          onClick={() => setProfileModalOpen(true)}
          className="p-4 mx-4 my-3 bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl flex items-center gap-3 cursor-pointer hover:border-[#5046E5] transition-all"
        >
          <img src={currentUser?.avatarUrl} alt={currentUser?.name} className="w-10 h-10 rounded-full object-cover border border-[#8B7CF6]" />
          <div className="overflow-hidden flex-1">
            <div className="font-bold text-xs text-[#F5F7FF] truncate">{currentUser?.name}</div>
            <div className="text-[10px] text-[#8B7CF6] font-semibold">{currentUser?.role}</div>
          </div>
          <User className="w-4 h-4 text-[#C7C1FF]/50" />
        </div>

        {/* Nav Items */}
        <div className="flex-1 overflow-y-auto px-4 py-2 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-[#5046E5] text-white shadow-lg shadow-[#5046E5]/30'
                    : 'text-[#C7C1FF] hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-[#8B7CF6]/25 space-y-2">
          <button
            onClick={() => setCurrentView('landing')}
            className="w-full py-2.5 px-4 bg-white/5 hover:bg-white/10 text-[#C7C1FF] hover:text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <Home className="w-4 h-4" /> Return to Homepage
          </button>
          <button
            onClick={logoutUser}
            className="w-full py-2.5 px-4 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 sm:p-10 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {activeTab === 'overview' && <OverviewTab onNavigate={(tab) => setActiveTab(tab)} />}
          {activeTab === 'creators' && <CreatorsTab />}
          {activeTab === 'brands' && <BrandsTab />}
          {activeTab === 'deals' && <DealsTab />}
          {activeTab === 'team' && <TeamTab />}
          {activeTab === 'outreach' && <OutreachTrackerTab />}
          {activeTab === 'partners' && <PermanentPartnersTab />}
          {activeTab === 'commission' && <CommissionEarningsTab />}
          {activeTab === 'activity' && <ActivityLogTab />}
          {activeTab === 'settings' && <SettingsTab />}
        </div>
      </main>

      <ProfileSettingsModal isOpen={profileModalOpen} onClose={() => setProfileModalOpen(false)} />
    </div>
  );
};
