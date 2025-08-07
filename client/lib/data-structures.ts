// No Objection Certificate interface
export interface NoObjectionCertificate {
  id: string;
  certificateNumber: string;
  companyId: string;
  companyName: string;
  companyAddress: string;
  registrationNumber: string;
  contactPersonName: string;
  contactPersonEmail: string;
  contactPersonPhone: string;
  projectTitle: string;
  projectDescription: string;
  projectValue: string;
  currency: string;
  projectDuration: string;
  projectLocation: string;
  issuedBy: string;
  issuedByName: string;
  issuedByTitle: string;
  issuedByEmail: string;
  issuedDate: Date;
  validFrom: Date;
  validUntil: Date;
  status: 'Draft' | 'Issued' | 'Revoked' | 'Expired';
  purpose: string;
  conditions: string[];
  attachments: string[];
  digitalSignature?: string;
  qrCode?: string;
  letterheadUrl?: string;
  stampUrl?: string;
  createdAt: Date;
  updatedAt: Date;
  revokedAt?: Date;
  revokedBy?: string;
  revokedReason?: string;
}

// Payment Workflow interface
export interface PaymentRequest {
  id: string;
  requestNumber: string;
  contractorId: string;
  contractorName: string;
  contractorEmail: string;
  contractorPhone: string;
  contractorAddress: string;
  projectTitle: string;
  projectId?: string;
  milestoneId: string;
  milestoneName: string;
  requestedAmount: string;
  approvedAmount?: string;
  currency: string;
  status: 'Draft\' | \'Submitted\' | \'Technical_Review\' | \'Legal_Review\' | \'Audit_Review\' | \'Finance_Review\' | \'Final_Approval\' | \'Approved\' | \'Rejected\' | \'Paid\' | \'Partially Paid\' | \'Returned\';\'Returned\';urned\';rned\';ed\';y Paid\' | \'Returned';
  submittedAt?: Date;
  reviewedAt?: Date;
  approvedAt?: Date;
  paidAt?: Date;
  reviewedBy?: string;
  approvedBy?: string;
  rejectionReason?: string;
  paymentReference?: string;
  invoiceNumber?: string;
  supportingDocuments: PaymentDocument[];
  workProgress: {
    percentage: number;
    description: string;
    evidenceUrls: string[];
    milestoneDetails: string;
  };
  taxDeductions: {
    vat: string;
    withholdingTax: string;
    stampDuty: string;
    other: string;
    total: string;
  };
  bankDetails: {
    accountName: string;
    accountNumber: string;
    bankName: string;
    sortCode?: string;
    swiftCode?: string;
  };
  approvalLevels: ApprovalLevel[];
  createdAt: Date;
  updatedAt: Date;
}

export interface PaymentDocument {
  id: string;
  name: string;
  type: 'invoice' | 'receipt' | 'work_evidence' | 'milestone_certificate' | 'other';
  url: string;
  uploadedAt: Date;
  uploadedBy: string;
  size: string;
}

export interface ApprovalLevel {
  level: number;
  title: string;
  approver: string;
  approverName: string;
  approverEmail: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  approvedAt?: Date;
  comments?: string;
  requiredAmount?: string;
}

// Company interface for NOC system
export interface Company {
  id: string;
  companyName: string;
  registrationNumber: string;
  email: string;
  phone: string;
  address: string;
  contactPersonName: string;
  contactPersonEmail: string;
  contactPersonPhone: string;
  businessType: string;
  status: 'Active' | 'Suspended' | 'Blacklisted';
  registrationDate: Date;
  documents: {
    incorporation: boolean;
    taxClearance: boolean;
    companyProfile: boolean;
    cacForm: boolean;
  };
  verificationStatus: {
    cac: 'Pending' | 'Verified' | 'Failed';
    firs: 'Pending' | 'Verified' | 'Failed';
  };
}

// Contract/Project interface
export interface Project {
  id: string;
  title: string;
  description: string;
  contractorId: string;
  contractorName: string;
  value: string;
  currency: string;
  startDate: Date;
  endDate: Date;
  status: 'Active' | 'Completed' | 'Suspended' | 'Terminated';
  milestones: ProjectMilestone[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ProjectMilestone {
  id: string;
  title: string;
  description: string;
  expectedDate: Date;
  actualDate?: Date;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Delayed';
  percentage: number;
  value: string;
  requirements: string[];
}
