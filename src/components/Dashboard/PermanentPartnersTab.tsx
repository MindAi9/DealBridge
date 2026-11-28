import React, { useState } from 'react';
import { useDealBridge } from '../../context/DealBridgeContext';
import { Award, Plus, Trash2, ShieldCheck, X } from 'lucide-react';

export const PermanentPartnersTab: React.FC = () => {
  const { permanentPartners, addPermanentPartner, removePermanentPartner, brands, creators, currentUser } = useDealBridge();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [targetName, setTargetName] = useState(brands[0]?.name || '');
  const [targetType, setTargetType] = useState<'Brand' | 'Creator'>('Brand');
  const [notes, setNotes] = useState('');

  const isAdmin = currentUser?.role === 'Admin';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetName) return;

    addPermanentPartner('target-1', targetName, targetType, notes);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-6 shadow-xl">
        <div>
          <h1 className="text-2xl font-bold text-[#F5F7FF] font-['Manrope']">Permanent Partners</h1>
          <p className="text-xs text-[#C7C1FF]">
            Exclusive long-term partnerships marked only after mutual agreement and Admin confirmation.
          </p>
        </div>
        {isAdmin && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="py-3 px-5 bg-[#5046E5] hover:bg-[#5046E5]/90 text-white text-sm font-semibold rounded-xl shadow-lg flex items-center gap-2 transition-all"
          >
            <Plus className="w-4 h-4" /> Confirm Permanent Partner
          </button>
        )}
      </div>

      {permanentPartners.length === 0 ? (
        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-3xl p-12 text-center space-y-4">
          <div className="w-16 h-16 bg-[#5046E5]/20 rounded-full flex items-center justify-center mx-auto text-[#8B7CF6]">
            <Award className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold font-['Manrope'] text-[#F5F7FF]">No permanent partners confirmed yet.</h3>
          <p className="text-xs text-[#C7C1FF] max-w-sm mx-auto">
            Permanent partners represent verified exclusive relationships confirmed by Admin.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {permanentPartners.map((pp) => (
            <div key={pp.id} className="bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-2xl p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 bg-[#5046E5]/20 text-[#8B7CF6] text-xs font-semibold rounded-full border border-[#8B7CF6]/30">
                  {pp.targetType} • Exclusive
                </span>
                <span className="text-xs text-green-400 font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Confirmed
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold font-['Manrope'] text-[#F5F7FF]">{pp.targetName}</h3>
                <p className="text-xs text-[#C7C1FF]/70 mt-1">Agreement Date: {pp.agreementDate}</p>
              </div>
              {pp.notes && <p className="text-xs text-[#C7C1FF] bg-[#0B0F1A] p-3 rounded-xl">{pp.notes}</p>}
              {isAdmin && (
                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => removePermanentPartner(pp.id)}
                    className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-md bg-[#1E1B4B] border border-[#8B7CF6]/40 rounded-2xl shadow-2xl p-6">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 text-[#C7C1FF] hover:text-white p-2 rounded-lg hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-bold font-['Manrope'] text-[#F5F7FF] mb-4">Confirm Permanent Partner</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Partner Type</label>
                <select
                  value={targetType}
                  onChange={(e) => setTargetType(e.target.value as 'Brand' | 'Creator')}
                  className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                >
                  <option value="Brand">Brand</option>
                  <option value="Creator">Creator</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Partner Name *</label>
                <input
                  type="text"
                  required
                  value={targetName}
                  onChange={(e) => setTargetName(e.target.value)}
                  placeholder="Partner Name"
                  className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Agreement Notes</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Exclusivity terms..."
                  className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                />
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
                  Confirm Partner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
