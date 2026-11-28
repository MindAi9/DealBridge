import React, { useState } from 'react';
import { useDealBridge } from '../../context/DealBridgeContext';
import { UserRole } from '../../types';
import { Users, Plus, Shield, UserCheck, Lock, X, Mail } from 'lucide-react';

export const TeamTab: React.FC = () => {
  const { users, currentUser, inviteTeamMember, toggleUserSuspension, updateUserRole } = useDealBridge();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('Brand Access');

  const isAdmin = currentUser?.role === 'Admin';

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    inviteTeamMember(name, email, role);
    setName('');
    setEmail('');
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-6 shadow-xl">
        <div>
          <h1 className="text-2xl font-bold text-[#F5F7FF] font-['Manrope']">Team Member Management</h1>
          <p className="text-xs text-[#C7C1FF]">
            Invite members and assign permissions: <strong className="text-[#F5F7FF]">Creator Access</strong>, <strong className="text-[#F5F7FF]">Brand Access</strong>, or <strong className="text-[#F5F7FF]">Both Access</strong>.
          </p>
        </div>
        {isAdmin && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="py-3 px-5 bg-[#5046E5] hover:bg-[#5046E5]/90 text-white text-sm font-semibold rounded-xl shadow-lg flex items-center gap-2 transition-all"
          >
            <Plus className="w-4 h-4" /> Invite Team Member
          </button>
        )}
      </div>

      {users.length === 0 ? (
        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-3xl p-12 text-center space-y-4">
          <div className="w-16 h-16 bg-[#5046E5]/20 rounded-full flex items-center justify-center mx-auto text-[#8B7CF6]">
            <Users className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold font-['Manrope'] text-[#F5F7FF]">No team members added yet.</h3>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {users.map((member) => (
            <div key={member.id} className="bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-2xl p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <img src={member.avatarUrl} alt={member.name} className="w-14 h-14 rounded-full object-cover border-2 border-[#8B7CF6]" />
                <span
                  className={`px-3 py-1 text-xs font-semibold rounded-full border ${
                    member.status === 'Active'
                      ? 'bg-green-500/20 text-green-300 border-green-500/30'
                      : 'bg-red-500/20 text-red-300 border-red-500/30'
                  }`}
                >
                  {member.status}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold font-['Manrope'] text-[#F5F7FF]">{member.name}</h3>
                <p className="text-xs text-[#C7C1FF] flex items-center gap-1 mt-0.5">
                  <Mail className="w-3.5 h-3.5" /> {member.email}
                </p>
              </div>

              <div className="pt-2 border-t border-white/5 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[#C7C1FF]">Role / Permission:</span>
                  {isAdmin && member.role !== 'Admin' ? (
                    <select
                      value={member.role}
                      onChange={(e) => updateUserRole(member.id, e.target.value as UserRole)}
                      className="bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-lg px-2 py-1 text-xs text-[#F5F7FF]"
                    >
                      <option value="Creator Access">Creator Access</option>
                      <option value="Brand Access">Brand Access</option>
                      <option value="Both Access">Both Access</option>
                    </select>
                  ) : (
                    <span className="font-bold text-[#8B7CF6]">{member.role}</span>
                  )}
                </div>
                <div className="flex items-center justify-between text-[11px] text-[#C7C1FF]/70">
                  <span>Created By:</span>
                  <span>{member.createdBy}</span>
                </div>
              </div>

              {isAdmin && member.id !== currentUser?.id && (
                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => toggleUserSuspension(member.id)}
                    className={`py-1.5 px-3 rounded-lg text-xs font-semibold transition-colors ${
                      member.status === 'Active'
                        ? 'bg-red-500/10 hover:bg-red-500/20 text-red-400'
                        : 'bg-green-500/10 hover:bg-green-500/20 text-green-400'
                    }`}
                  >
                    {member.status === 'Active' ? 'Suspend Account' : 'Reactivate Account'}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Invite Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-md bg-[#1E1B4B] border border-[#8B7CF6]/40 rounded-2xl shadow-2xl p-6">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 text-[#C7C1FF] hover:text-white p-2 rounded-lg hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-bold font-['Manrope'] text-[#F5F7FF] mb-4">Invite Team Member</h2>

            <form onSubmit={handleInvite} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Sarah Jenkins"
                  className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="member@dealbridge.io"
                  className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Permission Level</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                >
                  <option value="Creator Access">Creator Access</option>
                  <option value="Brand Access">Brand Access</option>
                  <option value="Both Access">Both Access (Hybrid)</option>
                </select>
                <p className="text-[11px] text-[#C7C1FF]/60 mt-1">
                  Team members can never grant themselves Admin access.
                </p>
              </div>
              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="py-2.5 px-5 bg-white/5 text-[#C7C1FF] rounded-xl text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-2.5 px-6 bg-[#5046E5] text-white rounded-xl text-sm font-semibold shadow-lg"
                >
                  Send Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
