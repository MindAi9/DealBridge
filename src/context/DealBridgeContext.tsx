import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserProfile,
  Creator,
  Brand,
  Deal,
  OutreachRecord,
  PermanentPartner,
  ActivityLogItem,
  UserRole,
} from '../types';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface DealBridgeContextType {
  currentView: 'landing' | 'request-demo' | 'dashboard';
  setCurrentView: (view: 'landing' | 'request-demo' | 'dashboard') => void;
  currentUser: UserProfile | null;
  users: UserProfile[];
  loginUser: (email: string, password: string) => boolean;
  logoutUser: () => void;
  updateCurrentUserProfile: (profile: Partial<UserProfile>) => boolean;
  inviteTeamMember: (name: string, email: string, role: UserRole) => void;
  toggleUserSuspension: (userId: string) => void;
  updateUserRole: (userId: string, role: UserRole) => void;

  creators: Creator[];
  addCreator: (creator: Omit<Creator, 'id' | 'createdBy' | 'createdAt' | 'lastUpdatedBy' | 'lastUpdatedAt'>) => void;
  updateCreator: (id: string, creator: Partial<Creator>) => void;
  deleteCreator: (id: string) => void;

  brands: Brand[];
  addBrand: (brand: Omit<Brand, 'id' | 'createdBy' | 'createdAt' | 'lastUpdatedBy' | 'lastUpdatedAt'>) => void;
  updateBrand: (id: string, brand: Partial<Brand>) => void;
  deleteBrand: (id: string) => void;

  deals: Deal[];
  addDeal: (deal: Omit<Deal, 'id' | 'brokerageCommission' | 'createdBy' | 'createdAt' | 'lastUpdatedBy' | 'lastUpdatedAt'>) => void;
  updateDeal: (id: string, deal: Partial<Deal>) => void;
  approveDeal: (dealId: string) => void;
  deleteDeal: (id: string) => void;

  outreachRecords: OutreachRecord[];
  addOutreach: (record: Omit<OutreachRecord, 'id' | 'createdBy' | 'createdAt' | 'lastUpdatedBy' | 'lastUpdatedAt'>) => void;
  updateOutreach: (id: string, record: Partial<OutreachRecord>) => void;
  toggleArchiveOutreach: (id: string) => void;

  permanentPartners: PermanentPartner[];
  addPermanentPartner: (targetId: string, targetName: string, targetType: 'Brand' | 'Creator', notes: string) => void;
  removePermanentPartner: (id: string) => void;

  activityLogs: ActivityLogItem[];
  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  removeToast: (id: string) => void;

  // URL helpers
  fetchWebsitePreview: (url: string) => Promise<{ faviconUrl: string; domain: string }>;
  fetchYouTubePreview: (url: string) => Promise<{ channelName: string; avatarUrl: string; subscribers: number }>;
}

const DealBridgeContext = createContext<DealBridgeContextType | undefined>(undefined);

const INITIAL_USERS: UserProfile[] = [
  {
    id: 'usr-admin',
    email: 'mindgpt1@gmail.com',
    name: 'Admin Director',
    username: 'admin',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    phone: '+1 (555) 019-2834',
    role: 'Admin',
    status: 'Active',
    createdAt: new Date().toISOString(),
    createdBy: 'System',
  },
  {
    id: 'usr-brand',
    email: 'brand@dealbridge.io',
    name: 'Brand Manager',
    username: 'brandmgr',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    phone: '+1 (555) 019-5821',
    role: 'Brand Access',
    status: 'Active',
    createdAt: new Date().toISOString(),
    createdBy: 'Admin Director',
  },
  {
    id: 'usr-creator',
    email: 'creator@dealbridge.io',
    name: 'Talent Specialist',
    username: 'talentspec',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    phone: '+1 (555) 019-9942',
    role: 'Creator Access',
    status: 'Active',
    createdAt: new Date().toISOString(),
    createdBy: 'Admin Director',
  },
];

export const DealBridgeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentView, setCurrentView] = useState<'landing' | 'request-demo' | 'dashboard'>('landing');

  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('dealbridge_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [users, setUsers] = useState<UserProfile[]>(() => {
    const saved = localStorage.getItem('dealbridge_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  // Zero records initially as requested ("Start every section with ZERO records")
  const [creators, setCreators] = useState<Creator[]>(() => {
    const saved = localStorage.getItem('dealbridge_creators');
    return saved ? JSON.parse(saved) : [];
  });

  const [brands, setBrands] = useState<Brand[]>(() => {
    const saved = localStorage.getItem('dealbridge_brands');
    return saved ? JSON.parse(saved) : [];
  });

  const [deals, setDeals] = useState<Deal[]>(() => {
    const saved = localStorage.getItem('dealbridge_deals');
    return saved ? JSON.parse(saved) : [];
  });

  const [outreachRecords, setOutreachRecords] = useState<OutreachRecord[]>(() => {
    const saved = localStorage.getItem('dealbridge_outreach');
    return saved ? JSON.parse(saved) : [];
  });

  const [permanentPartners, setPermanentPartners] = useState<PermanentPartner[]>(() => {
    const saved = localStorage.getItem('dealbridge_partners');
    return saved ? JSON.parse(saved) : [];
  });

  const [activityLogs, setActivityLogs] = useState<ActivityLogItem[]>(() => {
    const saved = localStorage.getItem('dealbridge_activity');
    return saved ? JSON.parse(saved) : [];
  });

  const [toasts, setToasts] = useState<Toast[]>([]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('dealbridge_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('dealbridge_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('dealbridge_creators', JSON.stringify(creators));
  }, [creators]);

  useEffect(() => {
    localStorage.setItem('dealbridge_brands', JSON.stringify(brands));
  }, [brands]);

  useEffect(() => {
    localStorage.setItem('dealbridge_deals', JSON.stringify(deals));
  }, [deals]);

  useEffect(() => {
    localStorage.setItem('dealbridge_outreach', JSON.stringify(outreachRecords));
  }, [outreachRecords]);

  useEffect(() => {
    localStorage.setItem('dealbridge_partners', JSON.stringify(permanentPartners));
  }, [permanentPartners]);

  useEffect(() => {
    localStorage.setItem('dealbridge_activity', JSON.stringify(activityLogs));
  }, [activityLogs]);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const logActivity = (action: string, category: ActivityLogItem['category']) => {
    const newLog: ActivityLogItem = {
      id: 'act-' + Date.now(),
      action,
      userName: currentUser?.name || 'System User',
      category,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
    };
    setActivityLogs((prev) => [newLog, ...prev]);
  };

  const loginUser = (email: string, password: string) => {
    if (email.toLowerCase() === 'mindgpt1@gmail.com' && password !== 'Ragib@8226') {
      showToast('Incorrect password for admin account.', 'error');
      return false;
    }
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!found) {
      showToast('Email address not found or not approved by Admin.', 'error');
      return false;
    }
    if (found.status === 'Suspended') {
      showToast('This account has been suspended by Admin.', 'error');
      return false;
    }
    setCurrentUser(found);
    setCurrentView('dashboard');
    showToast(`Welcome back, ${found.name}!`, 'success');
    logActivity(`User logged in: ${found.email}`, 'System');
    return true;
  };

  const logoutUser = () => {
    setCurrentUser(null);
    setCurrentView('landing');
    showToast('Logged out successfully', 'info');
  };

  const updateCurrentUserProfile = (profileData: Partial<UserProfile>) => {
    if (!currentUser) return false;

    // Check username uniqueness if changing
    if (profileData.username && profileData.username !== currentUser.username) {
      const exists = users.some((u) => u.username.toLowerCase() === profileData.username?.toLowerCase() && u.id !== currentUser.id);
      if (exists) {
        showToast('Username is already taken. Please choose another.', 'error');
        return false;
      }
    }

    const updatedUser = { ...currentUser, ...profileData };
    setCurrentUser(updatedUser);
    setUsers((prev) => prev.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
    showToast('Profile updated successfully', 'success');
    logActivity(`Updated personal profile information`, 'System');
    return true;
  };

  const inviteTeamMember = (name: string, email: string, role: UserRole) => {
    if (currentUser?.role !== 'Admin') {
      showToast('Only Admin can invite team members.', 'error');
      return;
    }

    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      showToast('User with this email already exists.', 'error');
      return;
    }

    const newUser: UserProfile = {
      id: 'usr-' + Date.now(),
      email,
      name,
      username: email.split('@')[0].toLowerCase(),
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      phone: '+1 (555) 000-0000',
      role,
      status: 'Active', // Approved upon invite by admin
      createdAt: new Date().toISOString().substring(0, 10),
      createdBy: currentUser.name,
    };

    setUsers((prev) => [...prev, newUser]);
    showToast(`Team invitation sent & approved for ${name} (${role})`, 'success');
    logActivity(`Invited team member ${name} (${email}) with ${role}`, 'Team');
  };

  const toggleUserSuspension = (userId: string) => {
    if (currentUser?.role !== 'Admin') return;
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === userId && u.id !== currentUser.id) {
          const newStatus = u.status === 'Active' ? 'Suspended' : 'Active';
          showToast(`User ${u.name} status changed to ${newStatus}`, 'info');
          logActivity(`Changed user status for ${u.name} to ${newStatus}`, 'Team');
          return { ...u, status: newStatus };
        }
        return u;
      })
    );
  };

  const updateUserRole = (userId: string, role: UserRole) => {
    if (currentUser?.role !== 'Admin') return;
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === userId && u.role !== 'Admin') {
          showToast(`Updated role for ${u.name} to ${role}`, 'success');
          logActivity(`Changed role for ${u.name} to ${role}`, 'Team');
          return { ...u, role };
        }
        return u;
      })
    );
  };

  // Creator Actions
  const addCreator = (creatorData: Omit<Creator, 'id' | 'createdBy' | 'createdAt' | 'lastUpdatedBy' | 'lastUpdatedAt'>) => {
    const newCreator: Creator = {
      ...creatorData,
      id: 'cr-' + Date.now(),
      createdBy: currentUser?.name || 'Admin',
      createdAt: new Date().toISOString().substring(0, 10),
      lastUpdatedBy: currentUser?.name || 'Admin',
      lastUpdatedAt: new Date().toISOString().substring(0, 10),
    };
    setCreators((prev) => [newCreator, ...prev]);
    showToast(`Creator ${newCreator.name} added successfully!`, 'success');
    logActivity(`Added creator ${newCreator.name}`, 'Creator');
  };

  const updateCreator = (id: string, creatorData: Partial<Creator>) => {
    setCreators((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              ...creatorData,
              lastUpdatedBy: currentUser?.name || 'Admin',
              lastUpdatedAt: new Date().toISOString().substring(0, 10),
            }
          : c
      )
    );
    showToast('Creator record updated', 'success');
    logActivity(`Updated creator record ID ${id}`, 'Creator');
  };

  const deleteCreator = (id: string) => {
    setCreators((prev) => prev.filter((c) => c.id !== id));
    showToast('Creator removed', 'info');
    logActivity(`Deleted creator record`, 'Creator');
  };

  // Brand Actions with website preview helper
  const fetchWebsitePreview = async (url: string): Promise<{ faviconUrl: string; domain: string }> => {
    try {
      let domain = url.replace(/^https?:\/\//, '').replace(/\/.*$/, '');
      if (!domain) domain = 'example.com';
      const faviconUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
      return { faviconUrl, domain };
    } catch {
      return { faviconUrl: '', domain: url };
    }
  };

  const addBrand = (brandData: Omit<Brand, 'id' | 'createdBy' | 'createdAt' | 'lastUpdatedBy' | 'lastUpdatedAt'>) => {
    const newBrand: Brand = {
      ...brandData,
      id: 'br-' + Date.now(),
      createdBy: currentUser?.name || 'Admin',
      createdAt: new Date().toISOString().substring(0, 10),
      lastUpdatedBy: currentUser?.name || 'Admin',
      lastUpdatedAt: new Date().toISOString().substring(0, 10),
    };
    setBrands((prev) => [newBrand, ...prev]);
    showToast(`Brand ${newBrand.name} added successfully!`, 'success');
    logActivity(`Added brand partner ${newBrand.name}`, 'Brand');
  };

  const updateBrand = (id: string, brandData: Partial<Brand>) => {
    setBrands((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              ...brandData,
              lastUpdatedBy: currentUser?.name || 'Admin',
              lastUpdatedAt: new Date().toISOString().substring(0, 10),
            }
          : b
      )
    );
    showToast('Brand record updated', 'success');
    logActivity(`Updated brand record ID ${id}`, 'Brand');
  };

  const deleteBrand = (id: string) => {
    setBrands((prev) => prev.filter((b) => b.id !== id));
    showToast('Brand removed', 'info');
    logActivity(`Deleted brand record`, 'Brand');
  };

  // YouTube preview helper
  const fetchYouTubePreview = async (url: string): Promise<{ channelName: string; avatarUrl: string; subscribers: number }> => {
    // Simulated realistic resolver based on channel slug or handle
    const handle = url.split('@')[1] || url.split('/').pop() || 'channel';
    const cleanName = handle.charAt(0).toUpperCase() + handle.slice(1).replace(/[-_]/g, ' ');
    return {
      channelName: cleanName.length > 2 ? cleanName : 'Creator Channel',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      subscribers: 250000,
    };
  };

  // Deal Actions with Brokerage Commission Calculation
  const addDeal = (dealData: Omit<Deal, 'id' | 'brokerageCommission' | 'createdBy' | 'createdAt' | 'lastUpdatedBy' | 'lastUpdatedAt'>) => {
    const brokerageCommission = Number(dealData.brandBudget) - Number(dealData.creatorAgreedPayment);
    const newDeal: Deal = {
      ...dealData,
      id: 'dl-' + Date.now(),
      brokerageCommission: brokerageCommission > 0 ? brokerageCommission : 0,
      adminApproved: currentUser?.role === 'Admin',
      createdBy: currentUser?.name || 'Admin',
      createdAt: new Date().toISOString().substring(0, 10),
      lastUpdatedBy: currentUser?.name || 'Admin',
      lastUpdatedAt: new Date().toISOString().substring(0, 10),
    };
    setDeals((prev) => [newDeal, ...prev]);
    showToast(`Deal ${newDeal.dealId} created. Commission: $${newDeal.brokerageCommission.toLocaleString()}`, 'success');
    logActivity(`Created deal ${newDeal.dealId} (${newDeal.brandName} & ${newDeal.creatorName})`, 'Deal');
  };

  const updateDeal = (id: string, dealData: Partial<Deal>) => {
    setDeals((prev) =>
      prev.map((d) => {
        if (d.id === id) {
          const updated = { ...d, ...dealData };
          if (dealData.brandBudget !== undefined || dealData.creatorAgreedPayment !== undefined) {
            updated.brokerageCommission = Number(updated.brandBudget) - Number(updated.creatorAgreedPayment);
          }
          updated.lastUpdatedBy = currentUser?.name || 'Admin';
          updated.lastUpdatedAt = new Date().toISOString().substring(0, 10);
          return updated;
        }
        return d;
      })
    );
    showToast('Deal updated successfully', 'success');
    logActivity(`Updated deal ID ${id}`, 'Deal');
  };

  const approveDeal = (dealId: string) => {
    if (currentUser?.role !== 'Admin') {
      showToast('Only Admin can approve final deals.', 'error');
      return;
    }
    setDeals((prev) =>
      prev.map((d) => (d.id === dealId ? { ...d, adminApproved: true, dealStatus: 'Contract Signed' as const } : d))
    );
    showToast('Deal approved by Admin', 'success');
    logActivity(`Admin approved deal ID ${dealId}`, 'Deal');
  };

  const deleteDeal = (id: string) => {
    setDeals((prev) => prev.filter((d) => d.id !== id));
    showToast('Deal removed', 'info');
    logActivity(`Deleted deal record`, 'Deal');
  };

  // Outreach Actions
  const addOutreach = (recordData: Omit<OutreachRecord, 'id' | 'createdBy' | 'createdAt' | 'lastUpdatedBy' | 'lastUpdatedAt'>) => {
    const newRecord: OutreachRecord = {
      ...recordData,
      id: 'out-' + Date.now(),
      archived: false,
      createdBy: currentUser?.name || 'Admin',
      createdAt: new Date().toISOString().substring(0, 10),
      lastUpdatedBy: currentUser?.name || 'Admin',
      lastUpdatedAt: new Date().toISOString().substring(0, 10),
    };
    setOutreachRecords((prev) => [newRecord, ...prev]);
    showToast('Outreach entry added', 'success');
    logActivity(`Added outreach for ${newRecord.targetName}`, 'Outreach');
  };

  const updateOutreach = (id: string, recordData: Partial<OutreachRecord>) => {
    setOutreachRecords((prev) =>
      prev.map((o) =>
        o.id === id
          ? {
              ...o,
              ...recordData,
              lastUpdatedBy: currentUser?.name || 'Admin',
              lastUpdatedAt: new Date().toISOString().substring(0, 10),
            }
          : o
      )
    );
    showToast('Outreach record updated', 'success');
    logActivity(`Updated outreach status`, 'Outreach');
  };

  const toggleArchiveOutreach = (id: string) => {
    setOutreachRecords((prev) =>
      prev.map((o) => (o.id === id ? { ...o, archived: !o.archived } : o))
    );
    showToast('Outreach archive status updated', 'info');
  };

  // Permanent Partners
  const addPermanentPartner = (targetId: string, targetName: string, targetType: 'Brand' | 'Creator', notes: string) => {
    if (currentUser?.role !== 'Admin') {
      showToast('Only Admin can confirm permanent partnerships.', 'error');
      return;
    }
    const newPartner: PermanentPartner = {
      id: 'pp-' + Date.now(),
      targetId,
      targetName,
      targetType,
      agreementDate: new Date().toISOString().substring(0, 10),
      confirmedByAdmin: true,
      notes,
      createdBy: currentUser.name,
      createdAt: new Date().toISOString().substring(0, 10),
    };
    setPermanentPartners((prev) => [...prev, newPartner]);
    showToast(`Permanent partner confirmed: ${targetName}`, 'success');
    logActivity(`Confirmed permanent partner ${targetName} (${targetType})`, 'Brand');
  };

  const removePermanentPartner = (id: string) => {
    if (currentUser?.role !== 'Admin') return;
    setPermanentPartners((prev) => prev.filter((p) => p.id !== id));
    showToast('Permanent partner status removed', 'info');
    logActivity(`Removed permanent partner status`, 'Brand');
  };

  return (
    <DealBridgeContext.Provider
      value={{
        currentView,
        setCurrentView,
        currentUser,
        users,
        loginUser,
        logoutUser,
        updateCurrentUserProfile,
        inviteTeamMember,
        toggleUserSuspension,
        updateUserRole,
        creators,
        addCreator,
        updateCreator,
        deleteCreator,
        brands,
        addBrand,
        updateBrand,
        deleteBrand,
        deals,
        addDeal,
        updateDeal,
        approveDeal,
        deleteDeal,
        outreachRecords,
        addOutreach,
        updateOutreach,
        toggleArchiveOutreach,
        permanentPartners,
        addPermanentPartner,
        removePermanentPartner,
        activityLogs,
        toasts,
        showToast,
        removeToast,
        fetchWebsitePreview,
        fetchYouTubePreview,
      }}
    >
      {children}
    </DealBridgeContext.Provider>
  );
};

export const useDealBridge = () => {
  const context = useContext(DealBridgeContext);
  if (!context) throw new Error('useDealBridge must be used within a DealBridgeProvider');
  return context;
};
