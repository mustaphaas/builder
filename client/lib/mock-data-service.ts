import { NoObjectionCertificate, PaymentRequest, Company, Project } from './data-structures';

// Mock data storage (in real app, this would be a database)
let nocData: NoObjectionCertificate[] = [];
let paymentData: PaymentRequest[] = [];
let companyData: Company[] = [
  {
    id: 'comp-1',
    companyName: 'Sunshine Construction Ltd',
    registrationNumber: 'RC-123456',
    email: 'info@sunshineconst.com',
    phone: '+234-803-123-4567',
    address: 'No. 45 Ahmadu Bello Way, Kano, Nigeria',
    contactPersonName: 'Engr. Ahmed Musa',
    contactPersonEmail: 'ahmed.musa@sunshineconst.com',
    contactPersonPhone: '+234-803-123-4567',
    businessType: 'Construction',
    status: 'Active',
    registrationDate: new Date('2020-01-15'),
    documents: {
      incorporation: true,
      taxClearance: true,
      companyProfile: true,
      cacForm: true
    },
    verificationStatus: {
      cac: 'Verified',
      firs: 'Verified'
    }
  },
  {
    id: 'comp-2',
    companyName: 'Northern Star Engineering',
    registrationNumber: 'RC-789012',
    email: 'contact@northernstar.ng',
    phone: '+234-805-987-6543',
    address: 'KM 8 Zaria Road, Kano, Nigeria',
    contactPersonName: 'Arc. Fatima Abdullahi',
    contactPersonEmail: 'fatima@northernstar.ng',
    contactPersonPhone: '+234-805-987-6543',
    businessType: 'Engineering Services',
    status: 'Active',
    registrationDate: new Date('2019-05-20'),
    documents: {
      incorporation: true,
      taxClearance: true,
      companyProfile: true,
      cacForm: true
    },
    verificationStatus: {
      cac: 'Verified',
      firs: 'Verified'
    }
  }
];

let projectData: Project[] = [
  {
    id: 'proj-1',
    title: 'Kano State University Library Construction',
    description: 'Construction of modern library facility at Kano State University',
    contractorId: 'comp-1',
    contractorName: 'Sunshine Construction Ltd',
    value: '850000000',
    currency: 'NGN',
    startDate: new Date('2024-01-15'),
    endDate: new Date('2024-12-15'),
    status: 'Active',
    milestones: [
      {
        id: 'mile-1',
        title: 'Site Preparation and Foundation',
        description: 'Land clearing, excavation, and foundation laying',
        expectedDate: new Date('2024-03-15'),
        status: 'Completed',
        percentage: 25,
        value: '212500000',
        requirements: ['Site survey completion', 'Foundation concrete test']
      },
      {
        id: 'mile-2',
        title: 'Structural Works',
        description: 'Building structure and roofing',
        expectedDate: new Date('2024-07-15'),
        status: 'In Progress',
        percentage: 50,
        value: '425000000',
        requirements: ['Structural integrity test', 'Roofing completion']
      }
    ],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-02-01')
  }
];

// NOC Service
export const nocService = {
  async getAll(): Promise<NoObjectionCertificate[]> {
    return [...nocData];
  },

  async getById(id: string): Promise<NoObjectionCertificate | null> {
    return nocData.find(noc => noc.id === id) || null;
  },

  async getByCompany(companyId: string): Promise<NoObjectionCertificate[]> {
    return nocData.filter(noc => noc.companyId === companyId);
  },

  async create(noc: Omit<NoObjectionCertificate, 'id' | 'createdAt' | 'updatedAt'>): Promise<NoObjectionCertificate> {
    const newNoc: NoObjectionCertificate = {
      ...noc,
      id: `noc-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    nocData.push(newNoc);
    return newNoc;
  },

  async update(id: string, updates: Partial<NoObjectionCertificate>): Promise<NoObjectionCertificate | null> {
    const index = nocData.findIndex(noc => noc.id === id);
    if (index === -1) return null;
    
    nocData[index] = { ...nocData[index], ...updates, updatedAt: new Date() };
    return nocData[index];
  },

  async revoke(id: string, revokedBy: string, reason: string): Promise<boolean> {
    const noc = await this.update(id, {
      status: 'Revoked',
      revokedAt: new Date(),
      revokedBy,
      revokedReason: reason
    });
    return !!noc;
  },

  generateCertificateNumber(): string {
    const year = new Date().getFullYear();
    const sequence = (nocData.length + 1).toString().padStart(4, '0');
    return `NOC-KS-${year}-${sequence}`;
  }
};

// Payment Service
export const paymentService = {
  async getAll(): Promise<PaymentRequest[]> {
    return [...paymentData];
  },

  async getById(id: string): Promise<PaymentRequest | null> {
    return paymentData.find(payment => payment.id === id) || null;
  },

  async getByContractor(contractorId: string): Promise<PaymentRequest[]> {
    return paymentData.filter(payment => payment.contractorId === contractorId);
  },

  async getPendingApprovals(): Promise<PaymentRequest[]> {
    return paymentData.filter(payment => 
      ['Submitted', 'Under Review'].includes(payment.status)
    );
  },

  async create(payment: Omit<PaymentRequest, 'id' | 'createdAt' | 'updatedAt'>): Promise<PaymentRequest> {
    const newPayment: PaymentRequest = {
      ...payment,
      id: `payment-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    paymentData.push(newPayment);
    return newPayment;
  },

  async update(id: string, updates: Partial<PaymentRequest>): Promise<PaymentRequest | null> {
    const index = paymentData.findIndex(payment => payment.id === id);
    if (index === -1) return null;
    
    paymentData[index] = { ...paymentData[index], ...updates, updatedAt: new Date() };
    return paymentData[index];
  },

  async approve(id: string, approvedBy: string, approvedAmount?: string): Promise<boolean> {
    const updates: Partial<PaymentRequest> = {
      status: 'Approved',
      approvedAt: new Date(),
      approvedBy
    };
    if (approvedAmount) {
      updates.approvedAmount = approvedAmount;
    }
    const payment = await this.update(id, updates);
    return !!payment;
  },

  async reject(id: string, rejectedBy: string, reason: string): Promise<boolean> {
    const payment = await this.update(id, {
      status: 'Rejected',
      reviewedAt: new Date(),
      reviewedBy: rejectedBy,
      rejectionReason: reason
    });
    return !!payment;
  },

  generateRequestNumber(): string {
    const year = new Date().getFullYear();
    const month = (new Date().getMonth() + 1).toString().padStart(2, '0');
    const sequence = (paymentData.length + 1).toString().padStart(4, '0');
    return `PAY-${year}${month}-${sequence}`;
  }
};

// Company Service
export const companyService = {
  async getAll(): Promise<Company[]> {
    return [...companyData];
  },

  async getById(id: string): Promise<Company | null> {
    return companyData.find(company => company.id === id) || null;
  },

  async getActive(): Promise<Company[]> {
    return companyData.filter(company => company.status === 'Active');
  }
};

// Project Service
export const projectService = {
  async getAll(): Promise<Project[]> {
    return [...projectData];
  },

  async getById(id: string): Promise<Project | null> {
    return projectData.find(project => project.id === id) || null;
  },

  async getByContractor(contractorId: string): Promise<Project[]> {
    return projectData.filter(project => project.contractorId === contractorId);
  }
};

// Initialize some sample NOC data
nocData.push({
  id: 'noc-1',
  certificateNumber: 'NOC-KS-2024-0001',
  companyId: 'comp-1',
  companyName: 'Sunshine Construction Ltd',
  companyAddress: 'No. 45 Ahmadu Bello Way, Kano, Nigeria',
  registrationNumber: 'RC-123456',
  contactPersonName: 'Engr. Ahmed Musa',
  contactPersonEmail: 'ahmed.musa@sunshineconst.com',
  contactPersonPhone: '+234-803-123-4567',
  projectTitle: 'Kano State University Library Construction',
  projectDescription: 'Construction of modern library facility at Kano State University with reading halls, administrative offices, and digital resource center',
  projectValue: '850000000',
  currency: 'NGN',
  projectDuration: '12 months',
  projectLocation: 'Kano State University, Wudil Campus',
  issuedBy: 'superuser-1',
  issuedByName: 'Dr. Amina Hassan',
  issuedByTitle: 'Director, Public Procurement Bureau',
  issuedByEmail: 'director@kanoproc.gov.ng',
  issuedDate: new Date('2024-02-15'),
  validFrom: new Date('2024-02-15'),
  validUntil: new Date('2025-02-15'),
  status: 'Issued',
  purpose: 'Bank guarantee and project financing',
  conditions: [
    'Certificate is valid only for the specified project',
    'Any changes to project scope require new NOC',
    'Company must maintain valid registration and tax clearance',
    'Progress reports must be submitted monthly'
  ],
  attachments: [],
  createdAt: new Date('2024-02-15'),
  updatedAt: new Date('2024-02-15')
});

// Initialize sample payment request
paymentData.push({
  id: 'payment-1',
  requestNumber: 'PAY-202402-0001',
  contractorId: 'comp-1',
  contractorName: 'Sunshine Construction Ltd',
  contractorEmail: 'info@sunshineconst.com',
  contractorPhone: '+234-803-123-4567',
  contractorAddress: 'No. 45 Ahmadu Bello Way, Kano, Nigeria',
  projectTitle: 'Kano State University Library Construction',
  projectId: 'proj-1',
  milestoneId: 'mile-1',
  milestoneName: 'Site Preparation and Foundation',
  requestedAmount: '212500000',
  currency: 'NGN',
  status: 'Submitted',
  submittedAt: new Date('2024-02-20'),
  supportingDocuments: [
    {
      id: 'doc-1',
      name: 'Foundation Completion Certificate',
      type: 'milestone_certificate',
      url: '/documents/foundation-cert.pdf',
      uploadedAt: new Date('2024-02-20'),
      uploadedBy: 'comp-1',
      size: '2.5MB'
    }
  ],
  workProgress: {
    percentage: 25,
    description: 'Foundation work completed successfully. All concrete tests passed.',
    evidenceUrls: ['/images/foundation-1.jpg', '/images/foundation-2.jpg'],
    milestoneDetails: 'Site clearing, excavation, and foundation concrete work completed as per specifications'
  },
  taxDeductions: {
    vat: '15937500',
    withholdingTax: '10625000',
    stampDuty: '637500',
    other: '0',
    total: '27200000'
  },
  bankDetails: {
    accountName: 'Sunshine Construction Limited',
    accountNumber: '0123456789',
    bankName: 'First Bank of Nigeria',
    sortCode: '011151003'
  },
  approvalLevels: [
    {
      level: 1,
      title: 'Project Manager Review',
      approver: 'pm-1',
      approverName: 'Engr. Bala Mohammed',
      approverEmail: 'bala.mohammed@kanoproc.gov.ng',
      status: 'Pending'
    },
    {
      level: 2,
      title: 'Finance Director Approval',
      approver: 'fd-1',
      approverName: 'Mrs. Khadija Usman',
      approverEmail: 'khadija.usman@kanoproc.gov.ng',
      status: 'Pending',
      requiredAmount: '100000000'
    }
  ],
  createdAt: new Date('2024-02-20'),
  updatedAt: new Date('2024-02-20')
});
