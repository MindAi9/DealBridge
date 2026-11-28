import React, { useState } from 'react';
import { useDealBridge } from '../../context/DealBridgeContext';
import { Shield, Save } from 'lucide-react';

export const SettingsTab: React.FC = () => {
  const { currentUser, showToast } = useDealBridge();
  const [platformName, setPlatformName] = useState('DealBridge Creator Platform');
  const [currency, setCurrency] = useState('USD ($)');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Platform settings saved successfully!', 'success');
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-4xl">
      <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-6 shadow-xl">
        <h1 className="text-2xl font-bold text-[#F5F7FF] font-['Manrope']">Platform Settings</h1>
        <p className="text-xs text-[#C7C1FF]">Configure platform preferences and official branding settings (Admin only).</p>
      </div>

      <form onSubmit={handleSave} className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-[#8B7CF6] uppercase tracking-wider font-['Manrope']">General Preferences</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Platform Name</label>
              <input
                type="text"
                value={platformName}
                onChange={(e) => setPlatformName(e.target.value)}
                className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Base Currency</label>
              <input
                type="text"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-white/10">
          <h3 className="text-sm font-semibold text-[#8B7CF6] uppercase tracking-wider font-['Manrope']">Current Session</h3>
          <div className="bg-[#0B0F1A] border border-[#8B7CF6]/20 rounded-xl p-4 flex items-center justify-between">
            <div>
              <div className="font-bold text-[#F5F7FF] text-sm">{currentUser?.name}</div>
              <div className="text-xs text-[#C7C1FF]">{currentUser?.email}</div>
            </div>
            <span className="px-3 py-1 bg-[#5046E5]/20 text-[#8B7CF6] text-xs font-semibold rounded-full border border-[#8B7CF6]/30">
              {currentUser?.role}
            </span>
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            className="py-3 px-6 bg-[#5046E5] hover:bg-[#5046E5]/90 text-white font-semibold rounded-xl shadow-lg flex items-center gap-2"
          >
            <Save className="w-4 h-4" /> Save Settings
          </button>
        </div>
      </form>
    </div>
  );
};
