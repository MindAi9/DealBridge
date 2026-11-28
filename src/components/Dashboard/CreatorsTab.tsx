import React, { useState } from 'react';
import { useDealBridge } from '../../context/DealBridgeContext';
import { Creator } from '../../types';
import { Search, Plus, Youtube, Instagram, Mail, Phone, Edit, Trash2, X, CheckCircle2, Loader2 } from 'lucide-react';

export const CreatorsTab: React.FC = () => {
  const { creators, addCreator, updateCreator, deleteCreator, fetchYouTubePreview } = useDealBridge();
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form state
  const [name, setName] = useState('');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [instagramUrl, setInstagramUrl] = useState('');
  const [otherUrl, setOtherUrl] = useState('');
  const [niche, setNiche] = useState('');
  const [platform, setPlatform] = useState<Creator['platform']>('YouTube');
  const [subscribers, setSubscribers] = useState(100000);
  const [averageViews, setAverageViews] = useState(25000);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [rate, setRate] = useState(2500);
  const [outreachStatus, setOutreachStatus] = useState<Creator['outreachStatus']>('Not Contacted');
  const [notes, setNotes] = useState('');

  // YouTube preview state
  const [isValidatingYT, setIsValidatingYT] = useState(false);
  const [ytPreviewData, setYtPreviewData] = useState<{ channelName: string; avatarUrl: string } | null>(null);

  const filteredCreators = creators.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.niche.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenAdd = () => {
    setEditingId(null);
    setName('');
    setYoutubeUrl('');
    setInstagramUrl('');
    setOtherUrl('');
    setNiche('');
    setSubscribers(100000);
    setAverageViews(25000);
    setEmail('');
    setPhone('');
    setRate(2500);
    setOutreachStatus('Not Contacted');
    setNotes('');
    setYtPreviewData(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (c: Creator) => {
    setEditingId(c.id);
    setName(c.name);
    setYoutubeUrl(c.youtubeUrl);
    setInstagramUrl(c.instagramUrl);
    setOtherUrl(c.otherUrl);
    setNiche(c.niche);
    setPlatform(c.platform);
    setSubscribers(c.subscribers);
    setAverageViews(c.averageViews);
    setEmail(c.email);
    setPhone(c.phone);
    setRate(c.rate);
    setOutreachStatus(c.outreachStatus);
    setNotes(c.notes);
    setYtPreviewData({ channelName: c.name, avatarUrl: c.channelAvatar || '' });
    setIsModalOpen(true);
  };

  const handleYoutubeUrlBlur = async () => {
    if (!youtubeUrl || !youtubeUrl.includes('youtube.com')) return;
    setIsValidatingYT(true);
    const result = await fetchYouTubePreview(youtubeUrl);
    setYtPreviewData(result);
    if (!name && result.channelName) {
      setName(result.channelName);
    }
    setIsValidatingYT(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    const data = {
      name,
      youtubeUrl: youtubeUrl || 'https://youtube.com',
      instagramUrl: instagramUrl || '',
      otherUrl: otherUrl || '',
      niche: niche || 'General Content',
      platform,
      subscribers: Number(subscribers),
      averageViews: Number(averageViews),
      email,
      phone: phone || '',
      rate: Number(rate),
      outreachStatus,
      notes,
      channelAvatar: ytPreviewData?.avatarUrl,
    };

    if (editingId) {
      updateCreator(editingId, data);
    } else {
      addCreator(data);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-6 shadow-xl">
        <div>
          <h1 className="text-2xl font-bold text-[#F5F7FF] font-['Manrope']">Creator Management</h1>
          <p className="text-xs text-[#C7C1FF]">Manage creator channels, subscriber counts, verified rates, and outreach statuses.</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="py-3 px-5 bg-[#5046E5] hover:bg-[#5046E5]/90 text-white text-sm font-semibold rounded-xl shadow-lg flex items-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" /> Add Creator
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3.5 top-3 w-4 h-4 text-[#C7C1FF]/50" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search creators by name or niche..."
          className="w-full bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#F5F7FF] focus:outline-none focus:border-[#5046E5]"
        />
      </div>

      {/* Zero Records Empty State */}
      {creators.length === 0 ? (
        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-3xl p-12 text-center space-y-4">
          <div className="w-16 h-16 bg-[#5046E5]/20 rounded-full flex items-center justify-center mx-auto text-[#8B7CF6]">
            <Youtube className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold font-['Manrope'] text-[#F5F7FF]">No creators added yet.</h3>
          <p className="text-xs text-[#C7C1FF] max-w-sm mx-auto">
            Click the button below to add your first creator channel with automatic YouTube link preview validation.
          </p>
          <button
            onClick={handleOpenAdd}
            className="py-3 px-6 bg-[#5046E5] text-white text-xs font-semibold rounded-xl shadow-lg"
          >
            Add Creator Channel
          </button>
        </div>
      ) : (
        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#8B7CF6]/20 bg-[#0B0F1A]/50 text-[#C7C1FF]">
                  <th className="p-4 font-semibold">Creator & Channel</th>
                  <th className="p-4 font-semibold">Niche & Platform</th>
                  <th className="p-4 font-semibold">Subscribers / Views</th>
                  <th className="p-4 font-semibold">Rate</th>
                  <th className="p-4 font-semibold">Outreach Status</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredCreators.map((c) => (
                  <tr key={c.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden bg-white/10 shrink-0 border border-[#8B7CF6]/30 flex items-center justify-center">
                        {c.channelAvatar ? (
                          <img src={c.channelAvatar} alt={c.name} className="w-full h-full object-cover" />
                        ) : (
                          <span className="font-bold text-xs">{c.name[0]}</span>
                        )}
                      </div>
                      <div>
                        <div className="font-bold text-[#F5F7FF] text-sm">{c.name}</div>
                        <div className="text-[#C7C1FF]/70 text-[11px]">{c.email}</div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-[#F5F7FF]">{c.platform}</div>
                      <div className="text-[#8B7CF6] text-[11px]">{c.niche}</div>
                    </td>
                    <td className="p-4">
                      <div className="font-bold text-[#F5F7FF]">{(c.subscribers / 1000).toFixed(0)}K subs</div>
                      <div className="text-[#C7C1FF]/70 text-[11px]">{(c.averageViews / 1000).toFixed(0)}K avg views</div>
                    </td>
                    <td className="p-4 font-bold text-[#8B7CF6]">${c.rate.toLocaleString()}</td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-full font-medium text-[10px] bg-[#5046E5]/20 text-[#8B7CF6] border border-[#8B7CF6]/30">
                        {c.outreachStatus}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleOpenEdit(c)}
                        className="p-2 bg-white/5 hover:bg-white/10 text-[#C7C1FF] hover:text-white rounded-lg transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteCreator(c.id)}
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

      {/* Add / Edit Modal with YouTube Preview */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-[#1E1B4B] border border-[#8B7CF6]/40 rounded-2xl shadow-2xl p-6 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 text-[#C7C1FF] hover:text-white p-2 rounded-lg hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold font-['Manrope'] text-[#F5F7FF] mb-4">
              {editingId ? 'Edit Creator Profile' : 'Add Creator Profile with YouTube Preview'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">YouTube Channel URL *</label>
                <div className="relative">
                  <Youtube className="absolute left-3.5 top-3 w-4 h-4 text-red-400" />
                  <input
                    type="url"
                    required
                    value={youtubeUrl}
                    onChange={(e) => setYoutubeUrl(e.target.value)}
                    onBlur={handleYoutubeUrlBlur}
                    placeholder="https://youtube.com/@channelname"
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#F5F7FF] focus:outline-none focus:border-[#5046E5]"
                  />
                </div>
                {isValidatingYT && (
                  <div className="flex items-center gap-2 text-xs text-[#8B7CF6] mt-1.5">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" /> Retrieving channel identity & metadata...
                  </div>
                )}
              </div>

              {/* YouTube Preview Card */}
              {ytPreviewData && (
                <div className="p-4 bg-[#0B0F1A] border border-[#8B7CF6]/40 rounded-xl flex items-center gap-3 animate-fadeIn">
                  <img src={ytPreviewData.avatarUrl} alt="Channel" className="w-12 h-12 rounded-full object-cover border border-[#8B7CF6]" />
                  <div>
                    <div className="text-xs font-semibold text-[#8B7CF6] flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> YouTube Channel Preview Verified
                    </div>
                    <div className="font-bold text-sm text-[#F5F7FF]">{ytPreviewData.channelName}</div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Creator Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Contact Email *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="creator@example.com"
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Platform</label>
                  <select
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value as Creator['platform'])}
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  >
                    <option value="YouTube">YouTube</option>
                    <option value="Instagram">Instagram</option>
                    <option value="TikTok">TikTok</option>
                    <option value="Multi-Platform">Multi-Platform</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Niche</label>
                  <input
                    type="text"
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    placeholder="Tech & Gadgets"
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Phone</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555)..."
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Subscribers</label>
                  <input
                    type="number"
                    value={subscribers}
                    onChange={(e) => setSubscribers(Number(e.target.value))}
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Average Views</label>
                  <input
                    type="number"
                    value={averageViews}
                    onChange={(e) => setAverageViews(Number(e.target.value))}
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Rate ($)</label>
                  <input
                    type="number"
                    value={rate}
                    onChange={(e) => setRate(Number(e.target.value))}
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Outreach Status</label>
                <select
                  value={outreachStatus}
                  onChange={(e) => setOutreachStatus(e.target.value as Creator['outreachStatus'])}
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
                <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Notes</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Additional creator context..."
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
                  {editingId ? 'Save Changes' : 'Save Creator Profile'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
