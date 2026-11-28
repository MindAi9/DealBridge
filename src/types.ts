export type UserRole = 'Admin' | 'Creator Access' | 'Brand Access' | 'Both Access';

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  username: string;
  avatarUrl: string;
  phone: string;
  role: UserRole;
  status: 'Active' | 'Suspended' | 'Pending Invitation';
  createdAt: string;
  createdBy: string;
}

export interface Creator {
  id: string;
  name: string;
  youtubeUrl: string;
  instagramUrl: string;
  otherUrl: string;
  niche: string;
  platform: 'YouTube' | 'Instagram' | 'TikTok' | 'Multi-Platform';
  subscribers: number;
  averageViews: number;
  email: string;
  phone: string;
  rate: number;
  outreachStatus: 'Not Contacted' | 'Contacted' | 'Interested' | 'Approved' | 'Rejected' | 'Follow-up Required';
  notes: string;
  channelAvatar?: string;
  createdBy: string;
  createdAt: string;
  lastUpdatedBy: string;
  lastUpdatedAt: string;
}

export interface Brand {
  id: string;
  name: string;
  websiteUrl: string;
  instagramUrl: string;
  industry: string;
  productService: string;
  contactPerson: string;
  email: string;
  phone: string;
  campaignBudget: number;
  paymentTerms: string;
  status: 'Active' | 'Prospect' | 'On Hold' | 'Archived';
  notes: string;
  faviconUrl?: string;
  createdBy: string;
  createdAt: string;
  lastUpdatedBy: string;
  lastUpdatedAt: string;
}

export interface Deal {
  id: string;
  dealId: string;
  brandId: string;
  brandName: string;
  creatorId: string;
  creatorName: string;
  dealDescription: string;
  deliverables: string;
  brandBudget: number;
  creatorAgreedPayment: number;
  brokerageCommission: number; // Brand Budget - Creator Agreed Payment
  deadline: string;
  dealStatus: 'Pending Approval' | 'Negotiating' | 'Contract Signed' | 'In Progress' | 'Completed' | 'Cancelled';
  paymentStatus: 'Pending' | 'Escrow Funded' | 'Paid' | 'Commission Collected';
  adminApproved: boolean;
  createdBy: string;
  createdAt: string;
  lastUpdatedBy: string;
  lastUpdatedAt: string;
}

export interface OutreachRecord {
  id: string;
  targetName: string; // Brand or Creator name
  targetType: 'Brand' | 'Creator';
  contactPerson: string;
  contactDate: string;
  contactMethod: 'Email' | 'Instagram DM' | 'Phone' | 'Meeting';
  outreachStatus: 'Not Contacted' | 'Contacted' | 'Interested' | 'Approved' | 'Rejected' | 'Follow-up Required';
  followUpDate: string;
  notes: string;
  archived: boolean;
  createdBy: string;
  createdAt: string;
  lastUpdatedBy: string;
  lastUpdatedAt: string;
}

export interface PermanentPartner {
  id: string;
  targetId: string;
  targetName: string;
  targetType: 'Brand' | 'Creator';
  agreementDate: string;
  confirmedByAdmin: boolean;
  notes: string;
  createdBy: string;
  createdAt: string;
}

export interface ActivityLogItem {
  id: string;
  action: string;
  userName: string;
  category: 'Brand' | 'Creator' | 'Deal' | 'Team' | 'Outreach' | 'System';
  timestamp: string;
}
