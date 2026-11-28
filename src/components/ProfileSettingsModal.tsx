import React, { useState } from 'react';
import { useDealBridge } from '../context/DealBridgeContext';
import { User, X, Check, Shield, Camera } from 'lucide-react';

interface ProfileSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProfileSettingsModal: React.FC<ProfileSettingsModalProps> = ({ isOpen, onClose }) => {
  const { currentUser, updateCurrentUserProfile, users } = useDealBridge();

  if (!isOpen || !currentUser) return null;

  const [name, setName] = useState(currentUser.name);
  const [username, setUsername] = useState(currentUser.username);
  const [avatarUrl, setAvatarUrl] = useState(currentUser.avatarUrl);
  const [phone, setPhone] = useState(currentUser.phone);

  // Check username availability
  const isUsernameTaken =
    username.toLowerCase() !== currentUser.username.toLowerCase() &&
    users.some((u) => u.username.toLowerCase() === username.toLowerCase());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isUsernameTaken) return;

    const success = updateCurrentUserProfile({
      name,
      username: username.toLowerCase().trim(),
      avatarUrl,
      phone,
    });

    if (success) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#1E1B4B] border border-[#8B7CF6]/40 rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-[#C7C1FF] hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#8B7CF6]">
            <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#F5F7FF]">Personal Profile Settings</h2>
            <p className="text-xs text-[#8B7CF6] font-semibold">{currentUser.role} Permission</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Display Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF] focus:outline-none focus:border-[#5046E5]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Username</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className={`w-full bg-[#0B0F1A] border rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF] focus:outline-none ${
                  isUsernameTaken ? 'border-red-500' : 'border-[#8B7CF6]/30 focus:border-[#5046E5]'
                }`}
              />
              {isUsernameTaken ? (
                <p className="text-[10px] text-red-400 mt-1">Username is already taken.</p>
              ) : (
                <p className="text-[10px] text-green-400 mt-1">Username is available.</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Avatar Image URL</label>
            <div className="relative">
              <Camera className="absolute left-3.5 top-3 w-4 h-4 text-[#C7C1FF]/50" />
              <input
                type="url"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#F5F7FF] focus:outline-none focus:border-[#5046E5]"
              />
            </div>
            <p className="text-[11px] text-[#C7C1FF]/60 mt-1">
              Note: Changing your profile picture updates your attribution avatar across the platform without altering official DealBridge branding.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Email Address (Read-only)</label>
              <input
                type="email"
                disabled
                value={currentUser.email}
                className="w-full bg-[#0B0F1A]/50 border border-[#8B7CF6]/20 rounded-xl px-4 py-2.5 text-sm text-[#C7C1FF]/60 cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Phone Number</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF] focus:outline-none focus:border-[#5046E5]"
              />
            </div>
          </div>

          <div className="p-3 bg-[#0B0F1A] border border-[#8B7CF6]/20 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#8B7CF6]" />
              <span className="text-xs font-semibold text-[#C7C1FF]">Assigned Permission Level</span>
            </div>
            <span className="px-2.5 py-0.5 bg-[#5046E5]/20 text-[#8B7CF6] text-xs font-bold rounded-full">
              {currentUser.role}
            </span>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="py-2.5 px-5 bg-white/5 hover:bg-white/10 text-[#C7C1FF] rounded-xl text-sm font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isUsernameTaken}
              className="py-2.5 px-6 bg-[#5046E5] hover:bg-[#5046E5]/90 text-white rounded-xl text-sm font-semibold shadow-lg disabled:opacity-50"
            >
              Save Profile Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
