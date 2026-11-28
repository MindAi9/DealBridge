import React, { useState } from 'react';
import { useDealBridge } from '../../context/DealBridgeContext';
import { OutreachRecord } from '../../types';
import { Search, Plus, TrendingUp, Mail, Phone, Edit, Archive, CheckCircle2, X } from 'lucide-react';

export const OutreachTrackerTab: React.FC = () => {
  const { outreachRecords, addOutreach, updateOutreach, toggleArchiveOutreach, currentUser } = useDealBridge();
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form state
  const [targetName, setTargetName] = useState('');
  const [targetType, setTargetType] = useState<'Brand' | 'Creator'>('Brand');
  const [contactPerson, setContactPerson] = useState('');
  const [contactDate, setContactDate] = useState(new Date().toISOString().substring(0, 10));
  const [contactMethod, setContactMethod] = useState<OutreachRecord['contactMethod']>('Email');
  const [outreachStatus, setOutreachStatus] = useState<OutreachRecord['outreachStatus']>('Not Contacted');
  const [followUpDate, setFollowUpDate] = useState(new Date(Date.now() + 7 * 86400000).toISOString().substring(0, 10));
  const [notes, setNotes] = useState('');

  // Calculations from actual saved records
  const totalContacted = outreachRecords.filter((o) => !o.archived).length;
  const interestedCount = outreachRecords.filter((o) => !o.archived && o.outreachStatus === 'Interested').length;
  const approvedCount = outreachRecords.filter((o) => !o.archived && o.outreachStatus === 'Approved').length;
  const rejectedCount = outreachRecords.filter((o) => !o.archived && o.outreachStatus === 'Rejected').length;

  const filteredRecords = outreachRecords.filter(
    (o) =>
      o.targetName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.contactPerson.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenAdd = () => {
    setEditingId(null);
    setTargetName('');
    setContactPerson('');
    setNotes('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (o: OutreachRecord) => {
    setEditingId(o.id);
    setTargetName(o.targetName);
    setTargetType(o.targetType);
    setContactPerson(o.contactPerson);
    setContactDate(o.contactDate);
    setContactMethod(o.contactMethod);
    setOutreachStatus(o.outreachStatus);
    setFollowUpDate(o.followUpDate);
    setNotes(o.notes);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetName || !contactPerson) return;

    const data = {
      targetName,
      targetType,
      contactPerson,
      contactDate,
      contactMethod,
      outreachStatus,
      followUpDate,
      notes,
      archived: false,
    };

    if (editingId) {
      updateOutreach(editingId, data);
    } else {
      addOutreach(data);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-6 shadow-xl">
        <div>
          <h1 className="text-2xl font-bold text-[#F5F7FF] font-['Manrope']">Outreach Pipeline Tracker</h1>
          <p className="text-xs text-[#C7C1FF]">Track communications and calculate outreach performance metrics based on actual records.</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="py-3 px-5 bg-[#5046E5] hover:bg-[#5046E5]/90 text-white text-sm font-semibold rounded-xl shadow-lg flex items-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" /> Add Outreach Entry
        </button>
      </div>

      {/* Calculated Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-4">
          <div className="text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Total Contacted</div>
          <div className="text-2xl font-extrabold text-[#F5F7FF] font-['Manrope']">{totalContacted}</div>
        </div>
        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-4">
          <div className="text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Interested</div>
          <div className="text-2xl font-extrabold text-[#8B7CF6] font-['Manrope']">{interestedCount}</div>
        </div>
        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-4">
          <div className="text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Approved</div>
          <div className="text-2xl font-extrabold text-green-400 font-['Manrope']">{approvedCount}</div>
        </div>
        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-4">
          <div className="text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Rejected</div>
          <div className="text-2xl font-extrabold text-red-400 font-['Manrope']">{rejectedCount}</div>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3.5 top-3 w-4 h-4 text-[#C7C1FF]/50" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search outreach records..."
          className="w-full bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#F5F7FF] focus:outline-none focus:border-[#5046E5]"
        />
      </div>

      {outreachRecords.length === 0 ? (
        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-3xl p-12 text-center space-y-4">
          <div className="w-16 h-16 bg-[#5046E5]/20 rounded-full flex items-center justify-center mx-auto text-[#8B7CF6]">
            <TrendingUp className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold font-['Manrope'] text-[#F5F7FF]">No outreach records yet.</h3>
          <p className="text-xs text-[#C7C1FF] max-w-sm mx-auto">
            Add outreach entries to track brand and creator communications.
          </p>
          <button
            onClick={handleOpenAdd}
            className="py-3 px-6 bg-[#5046E5] text-white text-xs font-semibold rounded-xl shadow-lg"
          >
            Add Outreach Entry
          </button>
        </div>
      ) : (
        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#8B7CF6]/20 bg-[#0B0F1A]/50 text-[#C7C1FF]">
                  <th className="p-4 font-semibold">Target & Type</th>
                  <th className="p-4 font-semibold">Contact Person</th>
                  <th className="p-4 font-semibold">Date & Method</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold">Follow-up</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredRecords.map((o) => (
                  <tr key={o.id} className={`hover:bg-white/5 transition-colors ${o.archived ? 'opacity-50' : ''}`}>
                    <td className="p-4">
                      <div className="font-bold text-[#F5F7FF] text-sm">{o.targetName}</div>
                      <span className="px-2 py-0.5 rounded text-[10px] bg-[#5046E5]/20 text-[#8B7CF6] font-medium">
                        {o.targetType}
                      </span>
                    </td>
                    <td className="p-4 font-medium text-[#F5F7FF]">{o.contactPerson}</td>
                    <td className="p-4">
                      <div>{o.contactDate}</div>
                      <div className="text-[#C7C1FF]/70 text-[11px]">{o.contactMethod}</div>
                    </td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-full font-medium text-[10px] bg-white/10 text-[#F5F7FF]">
                        {o.outreachStatus}
                      </span>
                    </td>
                    <td className="p-4 text-[#C7C1FF]/80">{o.followUpDate}</td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleOpenEdit(o)}
                        className="p-2 bg-white/5 hover:bg-white/10 text-[#C7C1FF] hover:text-white rounded-lg transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => toggleArchiveOutreach(o.id)}
                        className="p-2 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-400 rounded-lg transition-colors"
                        title={o.archived ? 'Unarchive' : 'Archive'}
                      >
                        <Archive className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-lg bg-[#1E1B4B] border border-[#8B7CF6]/40 rounded-2xl shadow-2xl p-6">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 text-[#C7C1FF] hover:text-white p-2 rounded-lg hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-bold font-['Manrope'] text-[#F5F7FF] mb-4">
              {editingId ? 'Edit Outreach Record' : 'Add Outreach Entry'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Target Name *</label>
                  <input
                    type="text"
                    required
                    value={targetName}
                    onChange={(e) => setTargetName(e.target.value)}
                    placeholder="Brand or Creator Name"
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Target Type</label>
                  <select
                    value={targetType}
                    onChange={(e) => setTargetType(e.target.value as 'Brand' | 'Creator')}
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  >
                    <option value="Brand">Brand</option>
                    <option value="Creator">Creator</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Contact Person *</label>
                  <input
                    type="text"
                    required
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                    placeholder="Contact Name"
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Contact Method</label>
                  <select
                    value={contactMethod}
                    onChange={(e) => setContactMethod(e.target.value as OutreachRecord['contactMethod'])}
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  >
                    <option value="Email">Email</option>
                    <option value="Instagram DM">Instagram DM</option>
                    <option value="Phone">Phone</option>
                    <option value="Meeting">Meeting</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Contact Date</label>
                  <input
                    type="date"
                    value={contactDate}
                    onChange={(e) => setContactDate(e.target.value)}
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Outreach Status</label>
                  <select
                    value={outreachStatus}
                    onChange={(e) => setOutreachStatus(e.target.value as OutreachRecord['outreachStatus'])}
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  >
                    <option value="Not Contacted">Not Contacted</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Interested">Interested</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Follow-up Required">Follow-up Required</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Follow-up Date</label>
                  <input
                    type="date"
                    value={followUpDate}
                    onChange={(e) => setFollowUpDate(e.target.value)}
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Notes</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Conversation notes..."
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
                  {editingId ? 'Save Changes' : 'Save Outreach'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
