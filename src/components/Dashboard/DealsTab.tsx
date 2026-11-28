import React, { useState } from 'react';
import { useDealBridge } from '../../context/DealBridgeContext';
import { Deal } from '../../types';
import { Search, Plus, DollarSign, Edit, Trash2, X, ShieldCheck, CheckCircle2, FileText } from 'lucide-react';

export const DealsTab: React.FC = () => {
  const { deals, addDeal, updateDeal, approveDeal, deleteDeal, brands, creators, currentUser } = useDealBridge();
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form state
  const [dealId, setDealId] = useState(`DL-2026-00${deals.length + 1}`);
  const [brandName, setBrandName] = useState(brands[0]?.name || '');
  const [creatorName, setCreatorName] = useState(creators[0]?.name || '');
  const [dealDescription, setDealDescription] = useState('');
  const [deliverables, setDeliverables] = useState('');
  const [brandBudget, setBrandBudget] = useState(10000);
  const [creatorAgreedPayment, setCreatorAgreedPayment] = useState(7500);
  const [deadline, setDeadline] = useState('2026-05-30');
  const [dealStatus, setDealStatus] = useState<Deal['dealStatus']>('Pending Approval');
  const [paymentStatus, setPaymentStatus] = useState<Deal['paymentStatus']>('Pending');

  const calculatedCommission = Number(brandBudget) - Number(creatorAgreedPayment);

  const filteredDeals = deals.filter(
    (d) =>
      d.dealId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.brandName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.creatorName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenAdd = () => {
    setEditingId(null);
    setDealId(`DL-2026-00${deals.length + 1}`);
    setBrandName(brands[0]?.name || '');
    setCreatorName(creators[0]?.name || '');
    setDealDescription('');
    setDeliverables('');
    setBrandBudget(10000);
    setCreatorAgreedPayment(7500);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (d: Deal) => {
    setEditingId(d.id);
    setDealId(d.dealId);
    setBrandName(d.brandName);
    setCreatorName(d.creatorName);
    setDealDescription(d.dealDescription);
    setDeliverables(d.deliverables);
    setBrandBudget(d.brandBudget);
    setCreatorAgreedPayment(d.creatorAgreedPayment);
    setDeadline(d.deadline);
    setDealStatus(d.dealStatus);
    setPaymentStatus(d.paymentStatus);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dealId || !brandName || !creatorName) return;

    const brandObj = brands.find((b) => b.name === brandName);
    const creatorObj = creators.find((c) => c.name === creatorName);

    const data = {
      dealId,
      brandId: brandObj?.id || 'b-1',
      brandName,
      creatorId: creatorObj?.id || 'c-1',
      creatorName,
      dealDescription: dealDescription || 'Campaign partnership agreement',
      deliverables: deliverables || '1x YouTube Video',
      brandBudget: Number(brandBudget),
      creatorAgreedPayment: Number(creatorAgreedPayment),
      deadline,
      dealStatus,
      paymentStatus,
      adminApproved: currentUser?.role === 'Admin',
    };

    if (editingId) {
      updateDeal(editingId, data);
    } else {
      addDeal(data);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-6 shadow-xl">
        <div>
          <h1 className="text-2xl font-bold text-[#F5F7FF] font-['Manrope']">Deal Management & Brokerage</h1>
          <p className="text-xs text-[#C7C1FF]">
            Commission calculation: <span className="text-[#8B7CF6] font-semibold">Brand Budget - Creator Agreed Payment = Brokerage Commission</span>
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="py-3 px-5 bg-[#5046E5] hover:bg-[#5046E5]/90 text-white text-sm font-semibold rounded-xl shadow-lg flex items-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" /> Create Deal
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3.5 top-3 w-4 h-4 text-[#C7C1FF]/50" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search deals by ID, brand or creator..."
          className="w-full bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#F5F7FF] focus:outline-none focus:border-[#5046E5]"
        />
      </div>

      {/* Zero Records Empty State */}
      {deals.length === 0 ? (
        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-3xl p-12 text-center space-y-4">
          <div className="w-16 h-16 bg-[#5046E5]/20 rounded-full flex items-center justify-center mx-auto text-[#8B7CF6]">
            <FileText className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold font-['Manrope'] text-[#F5F7FF]">No deals available yet.</h3>
          <p className="text-xs text-[#C7C1FF] max-w-sm mx-auto">
            Create your first deal agreement between a brand and creator to track brokerage commissions.
          </p>
          <button
            onClick={handleOpenAdd}
            className="py-3 px-6 bg-[#5046E5] text-white text-xs font-semibold rounded-xl shadow-lg"
          >
            Create Deal
          </button>
        </div>
      ) : (
        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#8B7CF6]/20 bg-[#0B0F1A]/50 text-[#C7C1FF]">
                  <th className="p-4 font-semibold">Deal ID / Deliverables</th>
                  <th className="p-4 font-semibold">Brand & Creator</th>
                  <th className="p-4 font-semibold">Brand Budget</th>
                  <th className="p-4 font-semibold">Creator Payout</th>
                  <th className="p-4 font-semibold text-[#8B7CF6]">Brokerage Commission</th>
                  <th className="p-4 font-semibold">Status / Approval</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredDeals.map((d) => (
                  <tr key={d.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4">
                      <div className="font-mono font-bold text-[#8B7CF6]">{d.dealId}</div>
                      <div className="text-[#C7C1FF]/80 text-[11px]">{d.deliverables}</div>
                    </td>
                    <td className="p-4">
                      <div className="font-bold text-[#F5F7FF]">{d.brandName}</div>
                      <div className="text-[#C7C1FF] text-[11px]">&rarr; {d.creatorName}</div>
                    </td>
                    <td className="p-4 font-semibold text-[#F5F7FF]">${d.brandBudget.toLocaleString()}</td>
                    <td className="p-4 text-[#C7C1FF]">${d.creatorAgreedPayment.toLocaleString()}</td>
                    <td className="p-4 font-extrabold text-green-400 text-sm">
                      ${d.brokerageCommission.toLocaleString()}
                    </td>
                    <td className="p-4">
                      <div className="space-y-1">
                        <span className="px-2.5 py-0.5 rounded-full font-medium text-[10px] bg-[#5046E5]/20 text-[#8B7CF6] border border-[#8B7CF6]/30 inline-block">
                          {d.dealStatus}
                        </span>
                        {d.adminApproved ? (
                          <div className="flex items-center gap-1 text-[10px] text-green-400 font-semibold">
                            <ShieldCheck className="w-3 h-3" /> Admin Approved
                          </div>
                        ) : currentUser?.role === 'Admin' ? (
                          <button
                            onClick={() => approveDeal(d.id)}
                            className="text-[10px] text-yellow-400 font-semibold hover:underline block"
                          >
                            Click to Approve 👑
                          </button>
                        ) : (
                          <div className="text-[10px] text-yellow-400 font-semibold">Pending Admin Approval</div>
                        )}
                      </div>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleOpenEdit(d)}
                        className="p-2 bg-white/5 hover:bg-white/10 text-[#C7C1FF] hover:text-white rounded-lg transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteDeal(d.id)}
                        className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add / Edit Deal Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-[#1E1B4B] border border-[#8B7CF6]/40 rounded-2xl shadow-2xl p-6 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 text-[#C7C1FF] hover:text-white p-2 rounded-lg hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold font-['Manrope'] text-[#F5F7FF] mb-2">
              {editingId ? 'Edit Deal Agreement' : 'Create Campaign Deal'}
            </h2>
            <p className="text-xs text-[#C7C1FF] mb-4">
              Brokerage commission is calculated automatically as Brand Budget minus Creator Agreed Payment.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Deal ID</label>
                  <input
                    type="text"
                    required
                    value={dealId}
                    onChange={(e) => setDealId(e.target.value)}
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF] font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Deadline</label>
                  <input
                    type="date"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Brand Partner</label>
                  <select
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  >
                    {brands.map((b) => (
                      <option key={b.id} value={b.name}>{b.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Creator Talent</label>
                  <select
                    value={creatorName}
                    onChange={(e) => setCreatorName(e.target.value)}
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  >
                    {creators.map((c) => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Deliverables & Description</label>
                <input
                  type="text"
                  value={deliverables}
                  onChange={(e) => setDeliverables(e.target.value)}
                  placeholder="1x YouTube Dedicated Video + 2x IG Reels"
                  className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-[#0B0F1A] rounded-xl border border-[#8B7CF6]/30">
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Brand Budget ($)</label>
                  <input
                    type="number"
                    value={brandBudget}
                    onChange={(e) => setBrandBudget(Number(e.target.value))}
                    className="w-full bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-xl px-4 py-2 text-sm text-[#F5F7FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Creator Payout ($)</label>
                  <input
                    type="number"
                    value={creatorAgreedPayment}
                    onChange={(e) => setCreatorAgreedPayment(Number(e.target.value))}
                    className="w-full bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-xl px-4 py-2 text-sm text-[#F5F7FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#8B7CF6] uppercase mb-1">Commission Margin</label>
                  <div className="py-2 text-lg font-black text-green-400">
                    ${calculatedCommission > 0 ? calculatedCommission.toLocaleString() : 0}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Deal Status</label>
                  <select
                    value={dealStatus}
                    onChange={(e) => setDealStatus(e.target.value as Deal['dealStatus'])}
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  >
                    <option value="Pending Approval">Pending Approval</option>
                    <option value="Negotiating">Negotiating</option>
                    <option value="Contract Signed">Contract Signed</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Payment Status</label>
                  <select
                    value={paymentStatus}
                    onChange={(e) => setPaymentStatus(e.target.value as Deal['paymentStatus'])}
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Escrow Funded">Escrow Funded</option>
                    <option value="Paid">Paid</option>
                    <option value="Commission Collected">Commission Collected</option>
                  </select>
                </div>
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
                  {editingId ? 'Save Changes' : 'Create Deal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
