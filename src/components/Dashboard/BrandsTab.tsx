import React, { useState } from 'react';
import { useDealBridge } from '../../context/DealBridgeContext';
import { Brand } from '../../types';
import { Search, Plus, Globe, Mail, Phone, Edit, Trash2, X, CheckCircle2, Loader2, Briefcase } from 'lucide-react';

export const BrandsTab: React.FC = () => {
  const { brands, addBrand, updateBrand, deleteBrand, fetchWebsitePreview } = useDealBridge();
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form state
  const [name, setName] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [instagramUrl, setInstagramUrl] = useState('');
  const [industry, setIndustry] = useState('');
  const [productService, setProductService] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [campaignBudget, setCampaignBudget] = useState(15000);
  const [paymentTerms, setPaymentTerms] = useState('Net 30');
  const [status, setStatus] = useState<Brand['status']>('Prospect');
  const [notes, setNotes] = useState('');

  // Website preview state
  const [isValidatingWeb, setIsValidatingWeb] = useState(false);
  const [webPreviewData, setWebPreviewData] = useState<{ faviconUrl: string; domain: string } | null>(null);

  const filteredBrands = brands.filter(
    (b) =>
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.industry.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenAdd = () => {
    setEditingId(null);
    setName('');
    setWebsiteUrl('');
    setInstagramUrl('');
    setIndustry('');
    setProductService('');
    setContactPerson('');
    setEmail('');
    setPhone('');
    setCampaignBudget(15000);
    setNotes('');
    setWebPreviewData(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (b: Brand) => {
    setEditingId(b.id);
    setName(b.name);
    setWebsiteUrl(b.websiteUrl);
    setInstagramUrl(b.instagramUrl);
    setIndustry(b.industry);
    setProductService(b.productService);
    setContactPerson(b.contactPerson);
    setEmail(b.email);
    setPhone(b.phone);
    setCampaignBudget(b.campaignBudget);
    setPaymentTerms(b.paymentTerms);
    setStatus(b.status);
    setNotes(b.notes);
    setWebPreviewData({ faviconUrl: b.faviconUrl || '', domain: b.websiteUrl.replace(/^https?:\/\//, '') });
    setIsModalOpen(true);
  };

  const handleWebsiteUrlBlur = async () => {
    if (!websiteUrl) return;
    setIsValidatingWeb(true);
    const result = await fetchWebsitePreview(websiteUrl);
    setWebPreviewData(result);
    if (!name && result.domain) {
      const suggested = result.domain.split('.')[0];
      setName(suggested.charAt(0).toUpperCase() + suggested.slice(1));
    }
    setIsValidatingWeb(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    const data = {
      name,
      websiteUrl: websiteUrl || 'https://example.com',
      instagramUrl: instagramUrl || '',
      industry: industry || 'DTC / E-Commerce',
      productService: productService || 'Curated Products',
      contactPerson: contactPerson || 'Contact Manager',
      email,
      phone: phone || '',
      campaignBudget: Number(campaignBudget),
      paymentTerms,
      status,
      notes,
      faviconUrl: webPreviewData?.faviconUrl,
    };

    if (editingId) {
      updateBrand(editingId, data);
    } else {
      addBrand(data);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-6 shadow-xl">
        <div>
          <h1 className="text-2xl font-bold text-[#F5F7FF] font-['Manrope']">Brand Management</h1>
          <p className="text-xs text-[#C7C1FF]">Manage advertiser accounts, campaign budgets, and automatic website previews.</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="py-3 px-5 bg-[#5046E5] hover:bg-[#5046E5]/90 text-white text-sm font-semibold rounded-xl shadow-lg flex items-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" /> Add Brand
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3.5 top-3 w-4 h-4 text-[#C7C1FF]/50" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search brands by name or industry..."
          className="w-full bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#F5F7FF] focus:outline-none focus:border-[#5046E5]"
        />
      </div>

      {/* Zero Records Empty State */}
      {brands.length === 0 ? (
        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-3xl p-12 text-center space-y-4">
          <div className="w-16 h-16 bg-[#5046E5]/20 rounded-full flex items-center justify-center mx-auto text-[#8B7CF6]">
            <Briefcase className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold font-['Manrope'] text-[#F5F7FF]">No brands added yet.</h3>
          <p className="text-xs text-[#C7C1FF] max-w-sm mx-auto">
            Click the button below to add your first brand partner with automatic website favicon preview.
          </p>
          <button
            onClick={handleOpenAdd}
            className="py-3 px-6 bg-[#5046E5] text-white text-xs font-semibold rounded-xl shadow-lg"
          >
            Add Brand Partner
          </button>
        </div>
      ) : (
        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#8B7CF6]/20 bg-[#0B0F1A]/50 text-[#C7C1FF]">
                  <th className="p-4 font-semibold">Brand / Website</th>
                  <th className="p-4 font-semibold">Industry & Product</th>
                  <th className="p-4 font-semibold">Contact Person</th>
                  <th className="p-4 font-semibold">Campaign Budget</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredBrands.map((b) => (
                  <tr key={b.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl overflow-hidden bg-white/10 shrink-0 border border-[#8B7CF6]/30 flex items-center justify-center">
                        {b.faviconUrl ? (
                          <img src={b.faviconUrl} alt={b.name} className="w-5 h-5 object-contain" />
                        ) : (
                          <span className="font-bold text-xs">{b.name[0]}</span>
                        )}
                      </div>
                      <div>
                        <div className="font-bold text-[#F5F7FF] text-sm">{b.name}</div>
                        <a href={b.websiteUrl} target="_blank" rel="noreferrer" className="text-[#8B7CF6] text-[11px] hover:underline">
                          {b.websiteUrl.replace(/^https?:\/\//, '')}
                        </a>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-[#F5F7FF]">{b.industry}</div>
                      <div className="text-[#C7C1FF]/70 text-[11px]">{b.productService}</div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-[#F5F7FF]">{b.contactPerson}</div>
                      <div className="text-[#C7C1FF]/70 text-[11px]">{b.email}</div>
                    </td>
                    <td className="p-4 font-bold text-[#8B7CF6]">${b.campaignBudget.toLocaleString()}</td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-full font-medium text-[10px] bg-green-500/20 text-green-300 border border-green-500/30">
                        {b.status}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleOpenEdit(b)}
                        className="p-2 bg-white/5 hover:bg-white/10 text-[#C7C1FF] hover:text-white rounded-lg transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteBrand(b.id)}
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

      {/* Add / Edit Modal with Website Preview */}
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
              {editingId ? 'Edit Brand Partner' : 'Add Brand with Website Preview'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Brand Website URL *</label>
                <div className="relative">
                  <Globe className="absolute left-3.5 top-3 w-4 h-4 text-[#8B7CF6]" />
                  <input
                    type="url"
                    required
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    onBlur={handleWebsiteUrlBlur}
                    placeholder="https://brandwebsite.com"
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#F5F7FF] focus:outline-none focus:border-[#5046E5]"
                  />
                </div>
                {isValidatingWeb && (
                  <div className="flex items-center gap-2 text-xs text-[#8B7CF6] mt-1.5">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" /> Retrieving website favicon and domain metadata...
                  </div>
                )}
              </div>

              {/* Website Identity Card Preview */}
              {webPreviewData && (
                <div className="p-4 bg-[#0B0F1A] border border-[#8B7CF6]/40 rounded-xl flex items-center gap-3 animate-fadeIn">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-[#8B7CF6]/30 flex items-center justify-center">
                    <img src={webPreviewData.faviconUrl} alt="Favicon" className="w-5 h-5 object-contain" onError={(e)=>{(e.target as HTMLElement).style.display = 'none';}} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#8B7CF6] flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Website Preview Identity Card
                    </div>
                    <div className="font-bold text-sm text-[#F5F7FF]">{webPreviewData.domain}</div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Brand Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aether Audio"
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Business Email *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="contact@brand.com"
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Industry</label>
                  <input
                    type="text"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    placeholder="Consumer Electronics"
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Product / Service</label>
                  <input
                    type="text"
                    value={productService}
                    onChange={(e) => setProductService(e.target.value)}
                    placeholder="Wireless Headphones"
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Contact Person</label>
                  <input
                    type="text"
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                    placeholder="Jessica Sterling"
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Campaign Budget ($)</label>
                  <input
                    type="number"
                    value={campaignBudget}
                    onChange={(e) => setCampaignBudget(Number(e.target.value))}
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Payment Terms</label>
                  <select
                    value={paymentTerms}
                    onChange={(e) => setPaymentTerms(e.target.value)}
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  >
                    <option value="Net 15">Net 15</option>
                    <option value="Net 30">Net 30</option>
                    <option value="Net 60">Net 60</option>
                    <option value="Upfront Escrow">Upfront Escrow</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as Brand['status'])}
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                  >
                    <option value="Prospect">Prospect</option>
                    <option value="Active">Active</option>
                    <option value="On Hold">On Hold</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Notes</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Campaign requirements..."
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
                  {editingId ? 'Save Changes' : 'Save Brand Record'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
