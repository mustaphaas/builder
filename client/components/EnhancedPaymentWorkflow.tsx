import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Clock, 
  CheckCircle, 
  XCircle, 
  Eye, 
  AlertCircle, 
  Users, 
  Shield, 
  FileText,
  Edit,
  Save,
  Upload,
  Download,
  Search,
  Filter,
  Calendar,
  User,
  Building2,
  DollarSign,
  Plus,
  Send,
  Paperclip,
  Phone,
  Mail,
  MapPin,
  CreditCard,
  Hash,
  Percent,
  Calculator,
  History,
  Bell,
  MessageSquare,
  Archive,
  MoreHorizontal,
  Activity,
  Lock,
  Unlock,
  AlertTriangle,
  CheckCircle2,
  Timer,
  Target,
  TrendingUp,
  BarChart3
} from 'lucide-react';

interface AuditTrailEntry {
  id: string;
  timestamp: Date;
  action: string;
  actionType: 'Review' | 'Update' | 'Status Change' | 'Document' | 'Retention' | 'Payment' | 'System';
  performedBy: string;
  performedByRole: string;
  performedByEmail: string;
  targetEntity: string;
  oldValue?: string;
  newValue?: string;
  comments?: string;
  ipAddress?: string;
  sessionId?: string;
  attachments?: string[];
  impactLevel: 'Low' | 'Medium' | 'High' | 'Critical';
}

interface RetentionInfo {
  isApplicable: boolean;
  holdbackAmount: number;
  holdbackPercentage: number;
  totalRetained: number;
  releaseConditions: string[];
  releaseDate?: Date;
  releaseApprover?: string;
  releaseStatus: 'Pending' | 'Scheduled' | 'Released' | 'Disputed';
  releaseHistory: {
    id: string;
    amount: number;
    releasedAt: Date;
    releasedBy: string;
    reason: string;
    remainingBalance: number;
  }[];
  warranties: {
    type: string;
    amount: number;
    startDate: Date;
    endDate: Date;
    status: 'Active' | 'Expired' | 'Claimed';
  }[];
}

interface PaymentStatusTracker {
  currentStage: string;
  stages: {
    name: string;
    status: 'Completed' | 'In Progress' | 'Pending' | 'Failed';
    startDate?: Date;
    completedDate?: Date;
    estimatedDate?: Date;
    assignedTo?: string;
    notes?: string;
  }[];
  overallProgress: number;
  nextAction: string;
  estimatedCompletion: Date;
  contractors: {
    contractorId: string;
    lastViewedAt: Date;
    notificationsEnabled: boolean;
    preferredUpdates: 'Email' | 'SMS' | 'Portal' | 'All';
  }[];
}

interface PaymentUpdate {
  id: string;
  updatedBy: string;
  updatedByRole: string;
  timestamp: Date;
  field: string;
  oldValue: string;
  newValue: string;
  comments: string;
  notificationSent: boolean;
}

interface PaymentApproval {
  level: number;
  title: string;
  approverName: string;
  approverRole: string;
  approverEmail: string;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Returned' | 'In Review';
  approvedAt?: Date;
  comments?: string;
  priority: 'Normal' | 'High' | 'Urgent';
  requiredDocuments: string[];
  department: string;
  assignedTo?: string;
  reviewNotes?: string;
  attachments?: string[];
  timeSpent?: number;
  slaDeadline?: Date;
}

interface ContractorInfo {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  registrationNumber: string;
  taxIdNumber: string;
  bankName: string;
  accountNumber: string;
  accountName: string;
  contactPersonName: string;
  contactPersonEmail: string;
  contactPersonPhone: string;
}

interface PaymentRequestWithApprovals {
  id: string;
  requestNumber: string;
  submissionSource: 'Portal' | 'Email' | 'Manual' | 'API';
  contractorInfo: ContractorInfo;
  projectTitle: string;
  projectId: string;
  contractNumber: string;
  milestoneId: string;
  milestoneName: string;
  requestedAmount: string;
  currency: string;
  status: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  currentApprovalLevel: string | null;
  submittedAt: Date;
  expectedCompletionDate?: Date;
  actualCompletionDate?: Date;
  approvals: PaymentApproval[];
  milestoneDescription: string;
  workCompletionPercentage: number;
  qualityScore?: number;
  invoiceNumber?: string;
  poNumber?: string;
  supportingDocuments: {
    id: string;
    name: string;
    type: string;
    size: string;
    uploadedAt: Date;
    category: 'Invoice' | 'Progress Report' | 'Quality Report' | 'Photos' | 'Certificates' | 'Other';
  }[];
  taxDeductions: {
    vat: number;
    vatPercentage: number;
    withholdingTax: number;
    whtPercentage: number;
    stampDuty: number;
    otherDeductions: number;
    totalDeductions: number;
    netPayable: number;
  };
  bankDetails: {
    accountName: string;
    accountNumber: string;
    bankName: string;
    routingNumber?: string;
    swiftCode?: string;
  };
  paymentTerms: string;
  penalties?: {
    delayPenalty: number;
    qualityPenalty: number;
    totalPenalties: number;
  };
  updates: PaymentUpdate[];
  notifications: {
    id: string;
    type: 'Email' | 'SMS' | 'System';
    recipient: string;
    message: string;
    sentAt: Date;
    status: 'Sent' | 'Failed' | 'Pending';
  }[];
  slaMetrics: {
    submissionToFirstReview: number;
    totalProcessingTime: number;
    averageReviewTime: number;
    slaCompliance: boolean;
  };
  auditTrail: AuditTrailEntry[];
  retentionInfo: RetentionInfo;
  statusTracker: PaymentStatusTracker;
  contractorDashboard: {
    lastAccessed: Date;
    viewCount: number;
    documentsDownloaded: number;
    messagesExchanged: number;
  };
}

interface NewPaymentRequest {
  contractorId: string;
  projectId: string;
  contractNumber: string;
  milestoneId: string;
  milestoneName: string;
  requestedAmount: string;
  currency: string;
  milestoneDescription: string;
  workCompletionPercentage: number;
  invoiceNumber: string;
  poNumber: string;
  supportingDocuments: File[];
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  paymentTerms: string;
  expectedCompletionDate: string;
}

export const EnhancedPaymentWorkflow: React.FC = () => {
  const [payments, setPayments] = useState<PaymentRequestWithApprovals[]>([]);
  const [contractors, setContractors] = useState<ContractorInfo[]>([]);
  const [selectedPayment, setSelectedPayment] = useState<PaymentRequestWithApprovals | null>(null);
  const [loading, setLoading] = useState(true);
  const [showReviewDialog, setShowReviewDialog] = useState(false);
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);
  const [showNewRequestDialog, setShowNewRequestDialog] = useState(false);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [showAuditTrailDialog, setShowAuditTrailDialog] = useState(false);
  const [showRetentionDialog, setShowRetentionDialog] = useState(false);
  const [showContractorDashboard, setShowContractorDashboard] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [contractorFilter, setContractorFilter] = useState<string>('all');
  const [activeTab, setActiveTab] = useState('workflow');
  
  // Form states
  const [reviewForm, setReviewForm] = useState({
    action: '',
    approvedAmount: '',
    comments: '',
    assignee: '',
    priority: 'Normal',
    dueDate: '',
    timeSpent: '',
    attachments: [] as string[]
  });

  const [updateForm, setUpdateForm] = useState({
    field: '',
    newValue: '',
    comments: '',
    notifyStakeholders: true
  });

  const [retentionForm, setRetentionForm] = useState({
    holdbackAmount: '',
    holdbackPercentage: '',
    releaseConditions: [''],
    releaseDate: '',
    releaseApprover: '',
    warrantyType: '',
    warrantyAmount: '',
    warrantyPeriod: ''
  });

  const [newRequestForm, setNewRequestForm] = useState<NewPaymentRequest>({
    contractorId: '',
    projectId: '',
    contractNumber: '',
    milestoneId: '',
    milestoneName: '',
    requestedAmount: '',
    currency: 'NGN',
    milestoneDescription: '',
    workCompletionPercentage: 0,
    invoiceNumber: '',
    poNumber: '',
    supportingDocuments: [],
    priority: 'Medium',
    paymentTerms: 'Net 30',
    expectedCompletionDate: ''
  });

  // Add audit trail entry
  const addAuditTrailEntry = (
    paymentId: string, 
    action: string, 
    actionType: AuditTrailEntry['actionType'],
    oldValue?: string,
    newValue?: string,
    comments?: string
  ) => {
    const auditEntry: AuditTrailEntry = {
      id: `AUDIT-${Date.now()}`,
      timestamp: new Date(),
      action,
      actionType,
      performedBy: 'Current User', // In real app, get from auth context
      performedByRole: 'Super User',
      performedByEmail: 'superuser@kanoproc.gov.ng',
      targetEntity: paymentId,
      oldValue,
      newValue,
      comments,
      ipAddress: '192.168.1.100',
      sessionId: `SESSION-${Date.now()}`,
      impactLevel: actionType === 'Status Change' ? 'High' : actionType === 'Payment' ? 'Critical' : 'Medium'
    };

    setPayments(prev => prev.map(payment => 
      payment.id === paymentId 
        ? { ...payment, auditTrail: [...payment.auditTrail, auditEntry] }
        : payment
    ));
  };

  // Update status tracker
  const updateStatusTracker = (paymentId: string, newStage: string) => {
    setPayments(prev => prev.map(payment => {
      if (payment.id === paymentId) {
        const updatedStages = payment.statusTracker.stages.map(stage => {
          if (stage.name === newStage) {
            return {
              ...stage,
              status: 'In Progress' as const,
              startDate: new Date()
            };
          } else if (stage.status === 'In Progress') {
            return {
              ...stage,
              status: 'Completed' as const,
              completedDate: new Date()
            };
          }
          return stage;
        });

        const completedStages = updatedStages.filter(s => s.status === 'Completed').length;
        const overallProgress = Math.round((completedStages / updatedStages.length) * 100);

        return {
          ...payment,
          statusTracker: {
            ...payment.statusTracker,
            currentStage: newStage,
            stages: updatedStages,
            overallProgress
          }
        };
      }
      return payment;
    }));
  };

  useEffect(() => {
    // Enhanced mock data with audit trail, retention, and status tracking
    const mockContractors: ContractorInfo[] = [
      {
        id: 'CNT-001',
        name: 'Northern Construction Ltd',
        email: 'info@northernconstruction.com',
        phone: '+234-803-123-4567',
        address: '123 Construction Avenue, Kano, Nigeria',
        registrationNumber: 'RC-123456',
        taxIdNumber: 'TIN-789012345',
        bankName: 'First Bank Nigeria',
        accountNumber: '1234567890',
        accountName: 'Northern Construction Ltd',
        contactPersonName: 'Engr. Muhammad Sani',
        contactPersonEmail: 'msani@northernconstruction.com',
        contactPersonPhone: '+234-803-123-4568'
      },
      {
        id: 'CNT-002',
        name: 'TechSolutions Nigeria',
        email: 'contact@techsolutions.ng',
        phone: '+234-807-987-6543',
        address: '456 Technology Boulevard, Abuja, Nigeria',
        registrationNumber: 'RC-654321',
        taxIdNumber: 'TIN-345678901',
        bankName: 'Access Bank',
        accountNumber: '0987654321',
        accountName: 'TechSolutions Nigeria Ltd',
        contactPersonName: 'Dr. Amina Hassan',
        contactPersonEmail: 'ahassan@techsolutions.ng',
        contactPersonPhone: '+234-807-987-6544'
      }
    ];

    const mockPayments: PaymentRequestWithApprovals[] = [
      {
        id: 'PAY-2024-001',
        requestNumber: 'PR-2024-001',
        submissionSource: 'Portal',
        contractorInfo: mockContractors[0],
        projectTitle: 'Smart City Infrastructure Development Phase 1',
        projectId: 'PRJ-2024-001',
        contractNumber: 'CNT-2024-001',
        milestoneId: 'MS-001',
        milestoneName: 'Foundation and Structural Work',
        requestedAmount: '2500000',
        currency: 'NGN',
        status: 'Technical_Review',
        priority: 'High',
        currentApprovalLevel: 'Technical Review',
        submittedAt: new Date('2024-01-15T10:30:00'),
        expectedCompletionDate: new Date('2024-01-22T17:00:00'),
        milestoneDescription: 'Completion of foundation work and structural framework for buildings A, B, and C',
        workCompletionPercentage: 85,
        qualityScore: 92,
        invoiceNumber: 'INV-2024-001',
        poNumber: 'PO-2024-001',
        paymentTerms: 'Net 30 days',
        supportingDocuments: [
          {
            id: 'DOC-001',
            name: 'Progress Report - January 2024.pdf',
            type: 'application/pdf',
            size: '2.5 MB',
            uploadedAt: new Date('2024-01-14'),
            category: 'Progress Report'
          },
          {
            id: 'DOC-002',
            name: 'Quality Assessment Report.pdf',
            type: 'application/pdf',
            size: '1.8 MB',
            uploadedAt: new Date('2024-01-14'),
            category: 'Quality Report'
          }
        ],
        taxDeductions: {
          vat: 187500,
          vatPercentage: 7.5,
          withholdingTax: 125000,
          whtPercentage: 5.0,
          stampDuty: 25000,
          otherDeductions: 0,
          totalDeductions: 337500,
          netPayable: 2162500
        },
        bankDetails: {
          accountName: 'Northern Construction Ltd',
          accountNumber: '1234567890',
          bankName: 'First Bank Nigeria',
          routingNumber: '011152303',
          swiftCode: 'FBNGNGLA'
        },
        penalties: {
          delayPenalty: 0,
          qualityPenalty: 0,
          totalPenalties: 0
        },
        updates: [
          {
            id: '1',
            updatedBy: 'Site Engineer',
            updatedByRole: 'Project Manager',
            timestamp: new Date('2024-01-14T14:30:00'),
            field: 'Work Completion Percentage',
            oldValue: '80%',
            newValue: '85%',
            comments: 'Updated based on latest site inspection and milestone completion',
            notificationSent: true
          }
        ],
        notifications: [
          {
            id: 'NOTIF-001',
            type: 'Email',
            recipient: 'ahmed.kano@kanoproc.gov.ng',
            message: 'New payment request PR-2024-001 assigned for technical review',
            sentAt: new Date('2024-01-15T10:35:00'),
            status: 'Sent'
          }
        ],
        slaMetrics: {
          submissionToFirstReview: 2.5,
          totalProcessingTime: 18.0,
          averageReviewTime: 3.6,
          slaCompliance: true
        },
        approvals: [
          {
            level: 1,
            title: 'Technical Review',
            approverName: 'Eng. Ahmed Kano',
            approverRole: 'Chief Technical Officer',
            approverEmail: 'ahmed.kano@kanoproc.gov.ng',
            status: 'In Review',
            priority: 'High',
            requiredDocuments: ['Technical Assessment', 'Progress Report', 'Quality Assurance'],
            department: 'Engineering Department',
            assignedTo: 'ahmed.kano@kanoproc.gov.ng',
            reviewNotes: 'Reviewing technical specifications and quality standards compliance',
            timeSpent: 2.5,
            slaDeadline: new Date('2024-01-17T17:00:00')
          },
          {
            level: 2,
            title: 'Legal Review',
            approverName: 'Bar. Fatima Ibrahim',
            approverRole: 'General Counsel',
            approverEmail: 'fatima.ibrahim@kanoproc.gov.ng',
            status: 'Pending',
            priority: 'Normal',
            requiredDocuments: ['Contract Compliance Check', 'Legal Opinion'],
            department: 'Legal Affairs Department',
            slaDeadline: new Date('2024-01-19T17:00:00')
          },
          {
            level: 3,
            title: 'Audit Review',
            approverName: 'Mal. Sani Abdullahi',
            approverRole: 'Chief Internal Auditor',
            approverEmail: 'sani.abdullahi@kanoproc.gov.ng',
            status: 'Pending',
            priority: 'Normal',
            requiredDocuments: ['Financial Records Verification', 'Audit Trail', 'Compliance Check'],
            department: 'Internal Audit Department',
            slaDeadline: new Date('2024-01-21T17:00:00')
          },
          {
            level: 4,
            title: 'Finance Review',
            approverName: 'Dr. Aisha Mahmoud',
            approverRole: 'Chief Financial Officer',
            approverEmail: 'aisha.mahmoud@kanoproc.gov.ng',
            status: 'Pending',
            priority: 'High',
            requiredDocuments: ['Budget Allocation Verification', 'Cash Flow Analysis'],
            department: 'Finance Department',
            slaDeadline: new Date('2024-01-22T17:00:00')
          },
          {
            level: 5,
            title: 'Final Approval',
            approverName: 'Alhaji Musa Dankwano',
            approverRole: 'Permanent Secretary',
            approverEmail: 'musa.dankwano@kanoproc.gov.ng',
            status: 'Pending',
            priority: 'Urgent',
            requiredDocuments: ['Executive Summary', 'Final Recommendation'],
            department: 'Executive Office',
            slaDeadline: new Date('2024-01-23T17:00:00')
          }
        ],
        auditTrail: [
          {
            id: 'AUDIT-001',
            timestamp: new Date('2024-01-15T10:30:00'),
            action: 'Payment request submitted',
            actionType: 'Status Change',
            performedBy: 'Muhammad Sani',
            performedByRole: 'Contractor Representative',
            performedByEmail: 'msani@northernconstruction.com',
            targetEntity: 'PAY-2024-001',
            newValue: 'Submitted',
            comments: 'Initial payment request submission for milestone completion',
            ipAddress: '192.168.1.50',
            sessionId: 'SESSION-12345',
            impactLevel: 'High'
          },
          {
            id: 'AUDIT-002',
            timestamp: new Date('2024-01-15T10:35:00'),
            action: 'Assigned for technical review',
            actionType: 'Review',
            performedBy: 'System',
            performedByRole: 'Automated Workflow',
            performedByEmail: 'system@kanoproc.gov.ng',
            targetEntity: 'PAY-2024-001',
            newValue: 'Technical_Review',
            comments: 'Automatically assigned to technical reviewer based on project category',
            ipAddress: '127.0.0.1',
            sessionId: 'SYSTEM-AUTO',
            impactLevel: 'Medium'
          },
          {
            id: 'AUDIT-003',
            timestamp: new Date('2024-01-15T11:00:00'),
            action: 'Review started',
            actionType: 'Review',
            performedBy: 'Ahmed Kano',
            performedByRole: 'Chief Technical Officer',
            performedByEmail: 'ahmed.kano@kanoproc.gov.ng',
            targetEntity: 'PAY-2024-001',
            comments: 'Started technical review process',
            ipAddress: '192.168.1.25',
            sessionId: 'SESSION-TECH-001',
            impactLevel: 'Medium'
          }
        ],
        retentionInfo: {
          isApplicable: true,
          holdbackAmount: 250000,
          holdbackPercentage: 10,
          totalRetained: 250000,
          releaseConditions: [
            'Project completion certificate',
            'Final quality inspection',
            '12-month warranty period completion',
            'All defects rectified'
          ],
          releaseDate: new Date('2025-01-15'),
          releaseApprover: 'Dr. Aisha Mahmoud',
          releaseStatus: 'Pending',
          releaseHistory: [],
          warranties: [
            {
              type: 'Structural Warranty',
              amount: 125000,
              startDate: new Date('2024-01-15'),
              endDate: new Date('2025-01-15'),
              status: 'Active'
            },
            {
              type: 'Workmanship Warranty',
              amount: 125000,
              startDate: new Date('2024-01-15'),
              endDate: new Date('2024-07-15'),
              status: 'Active'
            }
          ]
        },
        statusTracker: {
          currentStage: 'Technical Review',
          stages: [
            {
              name: 'Submitted',
              status: 'Completed',
              startDate: new Date('2024-01-15T10:30:00'),
              completedDate: new Date('2024-01-15T10:30:00'),
              notes: 'Payment request submitted by contractor'
            },
            {
              name: 'Technical Review',
              status: 'In Progress',
              startDate: new Date('2024-01-15T11:00:00'),
              assignedTo: 'Eng. Ahmed Kano',
              notes: 'Under technical evaluation'
            },
            {
              name: 'Legal Review',
              status: 'Pending',
              estimatedDate: new Date('2024-01-17T17:00:00'),
              assignedTo: 'Bar. Fatima Ibrahim'
            },
            {
              name: 'Audit Review',
              status: 'Pending',
              estimatedDate: new Date('2024-01-19T17:00:00'),
              assignedTo: 'Mal. Sani Abdullahi'
            },
            {
              name: 'Finance Review',
              status: 'Pending',
              estimatedDate: new Date('2024-01-21T17:00:00'),
              assignedTo: 'Dr. Aisha Mahmoud'
            },
            {
              name: 'Final Approval',
              status: 'Pending',
              estimatedDate: new Date('2024-01-22T17:00:00'),
              assignedTo: 'Alhaji Musa Dankwano'
            },
            {
              name: 'Payment Processing',
              status: 'Pending',
              estimatedDate: new Date('2024-01-24T17:00:00')
            },
            {
              name: 'Paid',
              status: 'Pending',
              estimatedDate: new Date('2024-01-25T17:00:00')
            }
          ],
          overallProgress: 25,
          nextAction: 'Complete Technical Review',
          estimatedCompletion: new Date('2024-01-25T17:00:00'),
          contractors: [
            {
              contractorId: 'CNT-001',
              lastViewedAt: new Date('2024-01-15T12:00:00'),
              notificationsEnabled: true,
              preferredUpdates: 'Email'
            }
          ]
        },
        contractorDashboard: {
          lastAccessed: new Date('2024-01-15T12:00:00'),
          viewCount: 5,
          documentsDownloaded: 2,
          messagesExchanged: 3
        }
      }
    ];

    setContractors(mockContractors);
    setPayments(mockPayments);
    setLoading(false);
  }, []);

  const handleReview = (action: string) => {
    if (!selectedPayment) return;

    const updatedPayments = payments.map(payment => {
      if (payment.id === selectedPayment.id) {
        const currentApprovalIndex = payment.approvals.findIndex(a => a.status === 'Pending' || a.status === 'In Review');
        if (currentApprovalIndex !== -1) {
          const updatedApprovals = [...payment.approvals];
          updatedApprovals[currentApprovalIndex] = {
            ...updatedApprovals[currentApprovalIndex],
            status: action === 'approve' ? 'Approved' : action === 'reject' ? 'Rejected' : 'Returned',
            approvedAt: action === 'approve' ? new Date() : undefined,
            comments: reviewForm.comments,
            assignedTo: reviewForm.assignee,
            timeSpent: parseFloat(reviewForm.timeSpent) || 0
          };

          let newStatus = payment.status;
          let newCurrentLevel = payment.currentApprovalLevel;

          if (action === 'approve' && currentApprovalIndex < payment.approvals.length - 1) {
            newCurrentLevel = updatedApprovals[currentApprovalIndex + 1].title;
            newStatus = newCurrentLevel.replace(' ', '_');
            updateStatusTracker(payment.id, newCurrentLevel);
          } else if (action === 'approve' && currentApprovalIndex === payment.approvals.length - 1) {
            newStatus = 'Approved';
            newCurrentLevel = null;
            updateStatusTracker(payment.id, 'Payment Processing');
          } else if (action === 'reject') {
            newStatus = 'Rejected';
          }

          // Add audit trail
          addAuditTrailEntry(
            payment.id,
            `${action === 'approve' ? 'Approved' : action === 'reject' ? 'Rejected' : 'Returned'} at ${updatedApprovals[currentApprovalIndex].title}`,
            'Review',
            payment.status,
            newStatus,
            reviewForm.comments
          );

          return {
            ...payment,
            approvals: updatedApprovals,
            status: newStatus,
            currentApprovalLevel: newCurrentLevel
          };
        }
      }
      return payment;
    });

    setPayments(updatedPayments);
    setShowReviewDialog(false);
    setReviewForm({
      action: '',
      approvedAmount: '',
      comments: '',
      assignee: '',
      priority: 'Normal',
      dueDate: '',
      timeSpent: '',
      attachments: []
    });
  };

  const handleUpdate = () => {
    if (!selectedPayment) return;

    const newUpdate: PaymentUpdate = {
      id: Date.now().toString(),
      updatedBy: 'Current User',
      updatedByRole: 'System Administrator',
      timestamp: new Date(),
      field: updateForm.field,
      oldValue: 'Previous Value',
      newValue: updateForm.newValue,
      comments: updateForm.comments,
      notificationSent: updateForm.notifyStakeholders
    };

    // Add audit trail for update
    addAuditTrailEntry(
      selectedPayment.id,
      `Updated ${updateForm.field}`,
      'Update',
      'Previous Value',
      updateForm.newValue,
      updateForm.comments
    );

    const updatedPayments = payments.map(payment => {
      if (payment.id === selectedPayment.id) {
        return {
          ...payment,
          updates: [...payment.updates, newUpdate]
        };
      }
      return payment;
    });

    setPayments(updatedPayments);
    setShowUpdateDialog(false);
    setUpdateForm({
      field: '',
      newValue: '',
      comments: '',
      notifyStakeholders: true
    });
  };

  const handleRetentionUpdate = () => {
    if (!selectedPayment) return;

    const holdbackAmount = parseFloat(retentionForm.holdbackAmount);
    const holdbackPercentage = parseFloat(retentionForm.holdbackPercentage);

    // Add audit trail for retention update
    addAuditTrailEntry(
      selectedPayment.id,
      'Updated retention/holdback details',
      'Retention',
      `Previous holdback: ₦${selectedPayment.retentionInfo.holdbackAmount.toLocaleString()}`,
      `New holdback: ₦${holdbackAmount.toLocaleString()}`,
      `Retention conditions updated. Release date set to ${retentionForm.releaseDate}`
    );

    const updatedPayments = payments.map(payment => {
      if (payment.id === selectedPayment.id) {
        return {
          ...payment,
          retentionInfo: {
            ...payment.retentionInfo,
            holdbackAmount: holdbackAmount,
            holdbackPercentage: holdbackPercentage,
            totalRetained: holdbackAmount,
            releaseConditions: retentionForm.releaseConditions.filter(c => c.trim() !== ''),
            releaseDate: retentionForm.releaseDate ? new Date(retentionForm.releaseDate) : payment.retentionInfo.releaseDate,
            releaseApprover: retentionForm.releaseApprover || payment.retentionInfo.releaseApprover
          }
        };
      }
      return payment;
    });

    setPayments(updatedPayments);
    setShowRetentionDialog(false);
  };

  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string } = {
      'Technical_Review': 'bg-blue-100 text-blue-800 border-blue-200',
      'Legal_Review': 'bg-purple-100 text-purple-800 border-purple-200',
      'Audit_Review': 'bg-orange-100 text-orange-800 border-orange-200',
      'Finance_Review': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'Final_Approval': 'bg-red-100 text-red-800 border-red-200',
      'Approved': 'bg-green-100 text-green-800 border-green-200',
      'Rejected': 'bg-red-100 text-red-800 border-red-200',
      'Returned': 'bg-gray-100 text-gray-800 border-gray-200',
      'Payment_Processing': 'bg-indigo-100 text-indigo-800 border-indigo-200',
      'Paid': 'bg-green-100 text-green-800 border-green-200',
    };
    return colors[status] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getPriorityColor = (priority: string) => {
    const colors: { [key: string]: string } = {
      'Critical': 'bg-red-100 text-red-800 border-red-300',
      'High': 'bg-orange-100 text-orange-800 border-orange-300',
      'Medium': 'bg-yellow-100 text-yellow-800 border-yellow-300',
      'Low': 'bg-green-100 text-green-800 border-green-300',
    };
    return colors[priority] || 'bg-gray-100 text-gray-800 border-gray-300';
  };

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.contractorInfo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.requestNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.projectTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.contractNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.invoiceNumber?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || payment.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || payment.priority === priorityFilter;
    const matchesContractor = contractorFilter === 'all' || payment.contractorInfo.id === contractorFilter;
    return matchesSearch && matchesStatus && matchesPriority && matchesContractor;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6 bg-gray-50 min-h-screen">
      {/* Enhanced Header */}
      <div className="bg-white border rounded-lg p-6 shadow-sm">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Workflow Management System</h1>
            <p className="text-gray-600">Comprehensive payment lifecycle with status updates, audit trail & retention management</p>
          </div>
          <div className="flex gap-3">
            <Button 
              onClick={() => setShowNewRequestDialog(true)}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
            >
              <Plus className="w-4 h-4" />
              New Payment Request
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Bulk Import
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Enhanced Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 text-center">
          <div className="bg-blue-50 p-3 rounded border">
            <div className="text-lg font-bold text-blue-600">{payments.length}</div>
            <div className="text-xs text-blue-700">Total Requests</div>
          </div>
          <div className="bg-yellow-50 p-3 rounded border">
            <div className="text-lg font-bold text-yellow-600">{payments.filter(p => p.status.includes('Review')).length}</div>
            <div className="text-xs text-yellow-700">In Review</div>
          </div>
          <div className="bg-green-50 p-3 rounded border">
            <div className="text-lg font-bold text-green-600">{payments.filter(p => p.status === 'Approved').length}</div>
            <div className="text-xs text-green-700">Approved</div>
          </div>
          <div className="bg-red-50 p-3 rounded border">
            <div className="text-lg font-bold text-red-600">{payments.filter(p => p.status === 'Rejected').length}</div>
            <div className="text-xs text-red-700">Rejected</div>
          </div>
          <div className="bg-purple-50 p-3 rounded border">
            <div className="text-lg font-bold text-purple-600">
              ₦{payments.reduce((sum, p) => sum + parseFloat(p.requestedAmount), 0).toLocaleString()}
            </div>
            <div className="text-xs text-purple-700">Total Value</div>
          </div>
          <div className="bg-indigo-50 p-3 rounded border">
            <div className="text-lg font-bold text-indigo-600">
              ₦{payments.reduce((sum, p) => sum + (p.retentionInfo?.totalRetained || 0), 0).toLocaleString()}
            </div>
            <div className="text-xs text-indigo-700">Total Retained</div>
          </div>
          <div className="bg-orange-50 p-3 rounded border">
            <div className="text-lg font-bold text-orange-600">
              {payments.filter(p => p.slaMetrics.slaCompliance).length}
            </div>
            <div className="text-xs text-orange-700">SLA Compliant</div>
          </div>
          <div className="bg-gray-50 p-3 rounded border">
            <div className="text-lg font-bold text-gray-600">
              {payments.reduce((sum, p) => sum + p.auditTrail.length, 0)}
            </div>
            <div className="text-xs text-gray-700">Audit Entries</div>
          </div>
        </div>
      </div>

      {/* Enhanced Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="workflow">Workflow Management</TabsTrigger>
          <TabsTrigger value="contractor-view">Contractor Dashboard</TabsTrigger>
          <TabsTrigger value="audit-trail">Audit Trail</TabsTrigger>
          <TabsTrigger value="retention">Retention Management</TabsTrigger>
          <TabsTrigger value="analytics">Analytics & Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="workflow" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search requests, contractors, projects..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="Technical_Review">Technical Review</SelectItem>
                    <SelectItem value="Legal_Review">Legal Review</SelectItem>
                    <SelectItem value="Audit_Review">Audit Review</SelectItem>
                    <SelectItem value="Finance_Review">Finance Review</SelectItem>
                    <SelectItem value="Final_Approval">Final Approval</SelectItem>
                    <SelectItem value="Approved">Approved</SelectItem>
                    <SelectItem value="Rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priorities</SelectItem>
                    <SelectItem value="Critical">Critical</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Low">Low</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={contractorFilter} onValueChange={setContractorFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Contractor" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Contractors</SelectItem>
                    {contractors.map(contractor => (
                      <SelectItem key={contractor.id} value={contractor.id}>
                        {contractor.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button variant="outline" className="flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  Advanced Filters
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Enhanced Payment Requests */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Payment Requests ({filteredPayments.length})</span>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => setShowAuditTrailDialog(true)}>
                    <History className="w-4 h-4 mr-1" />
                    View Audit Trail
                  </Button>
                  <Button variant="outline" size="sm">
                    <Bell className="w-4 h-4 mr-1" />
                    Bulk Notify
                  </Button>
                </div>
              </CardTitle>
              <CardDescription>Comprehensive payment request management with status tracking and audit trail</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredPayments.map((payment) => (
                  <div key={payment.id} className="border rounded-lg p-4 bg-white hover:bg-gray-50 transition-colors">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <h3 className="font-semibold text-lg">{payment.requestNumber}</h3>
                          <Badge className={`${getStatusColor(payment.status)} border`}>
                            {payment.currentApprovalLevel || 'Completed'}
                          </Badge>
                          <Badge className={`${getPriorityColor(payment.priority)} border`}>
                            {payment.priority}
                          </Badge>
                          <span className="text-sm text-gray-500">
                            Progress: {payment.statusTracker.overallProgress}%
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                          <div className="flex items-center gap-2 text-sm">
                            <Building2 className="w-4 h-4 text-gray-500" />
                            <span><strong>Contractor:</strong> {payment.contractorInfo.name}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <FileText className="w-4 h-4 text-gray-500" />
                            <span><strong>Project:</strong> {payment.projectTitle}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <DollarSign className="w-4 h-4 text-gray-500" />
                            <span><strong>Amount:</strong> ₦{parseInt(payment.requestedAmount).toLocaleString()}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Lock className="w-4 h-4 text-gray-500" />
                            <span><strong>Retained:</strong> ₦{payment.retentionInfo.totalRetained.toLocaleString()}</span>
                          </div>
                        </div>

                        {/* Status Progress Bar */}
                        <div className="mb-3">
                          <div className="flex justify-between text-xs text-gray-600 mb-2">
                            <span>Workflow Progress</span>
                            <span>{payment.statusTracker.overallProgress}% Complete</span>
                          </div>
                          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full transition-all duration-500 ease-out"
                              style={{ width: `${payment.statusTracker.overallProgress}%` }}
                            />
                          </div>
                        </div>

                        {/* Current Stage Info */}
                        {payment.currentApprovalLevel && (
                          <div className="bg-blue-50 border border-blue-200 rounded p-3 mb-3">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <User className="w-4 h-4 text-blue-600" />
                                <span className="text-sm font-medium text-blue-900">
                                  Current: {payment.statusTracker.currentStage}
                                </span>
                              </div>
                              <div className="text-xs text-blue-700">
                                Assigned to: {payment.approvals.find(a => a.title === payment.currentApprovalLevel)?.approverName}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Audit Trail Summary */}
                        <div className="text-xs text-gray-500 mb-3">
                          <div className="flex items-center gap-4">
                            <span>Audit entries: {payment.auditTrail.length}</span>
                            <span>Last action: {payment.auditTrail[payment.auditTrail.length - 1]?.action}</span>
                            <span>Retention applicable: {payment.retentionInfo.isApplicable ? 'Yes' : 'No'}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-2 ml-4">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedPayment(payment);
                            setShowContractorDashboard(true);
                          }}
                        >
                          <Activity className="w-4 h-4 mr-1" />
                          Status View
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedPayment(payment);
                            setShowReviewDialog(true);
                          }}
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          Review
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedPayment(payment);
                            setShowRetentionDialog(true);
                          }}
                        >
                          <Lock className="w-4 h-4 mr-1" />
                          Retention
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contractor-view" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Contractor Dashboard View</CardTitle>
              <CardDescription>
                This shows what contractors see when they check their payment status: Pending → Approved → Paid
              </CardDescription>
            </CardHeader>
            <CardContent>
              {selectedPayment && (
                <div className="space-y-6">
                  {/* Status Timeline for Contractor */}
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg border">
                    <h3 className="text-lg font-semibold mb-4">Payment Status: {selectedPayment.requestNumber}</h3>
                    
                    {/* Progress Indicator */}
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Overall Progress</span>
                        <span className="text-sm font-medium">{selectedPayment.statusTracker.overallProgress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className="bg-gradient-to-r from-blue-600 to-green-600 h-3 rounded-full transition-all duration-500"
                          style={{ width: `${selectedPayment.statusTracker.overallProgress}%` }}
                        />
                      </div>
                    </div>

                    {/* Status Timeline */}
                    <div className="space-y-4">
                      {selectedPayment.statusTracker.stages.map((stage, index) => (
                        <div key={index} className="flex items-start gap-4">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                            stage.status === 'Completed' 
                              ? 'bg-green-500 text-white' 
                              : stage.status === 'In Progress'
                                ? 'bg-blue-500 text-white animate-pulse'
                                : 'bg-gray-300 text-gray-600'
                          }`}>
                            {stage.status === 'Completed' ? (
                              <CheckCircle className="w-4 h-4" />
                            ) : stage.status === 'In Progress' ? (
                              <Clock className="w-4 h-4" />
                            ) : (
                              index + 1
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h4 className="font-medium">{stage.name}</h4>
                              <Badge className={`text-xs ${
                                stage.status === 'Completed' ? 'bg-green-100 text-green-800' :
                                stage.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {stage.status}
                              </Badge>
                            </div>
                            <div className="text-sm text-gray-600 mt-1">
                              {stage.status === 'Completed' && stage.completedDate && (
                                <span>Completed: {stage.completedDate.toLocaleDateString()}</span>
                              )}
                              {stage.status === 'In Progress' && stage.startDate && (
                                <span>Started: {stage.startDate.toLocaleDateString()}</span>
                              )}
                              {stage.status === 'Pending' && stage.estimatedDate && (
                                <span>Expected: {stage.estimatedDate.toLocaleDateString()}</span>
                              )}
                              {stage.assignedTo && (
                                <span> • Assigned to: {stage.assignedTo}</span>
                              )}
                            </div>
                            {stage.notes && (
                              <div className="text-sm text-gray-500 mt-1">{stage.notes}</div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Next Steps */}
                    <div className="mt-6 p-4 bg-white rounded border">
                      <h4 className="font-medium mb-2">Next Steps</h4>
                      <p className="text-sm text-gray-600">{selectedPayment.statusTracker.nextAction}</p>
                      <p className="text-sm text-gray-500 mt-1">
                        Estimated completion: {selectedPayment.statusTracker.estimatedCompletion.toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {/* Payment Details for Contractor */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white border rounded-lg p-4">
                      <h4 className="font-semibold mb-3">Payment Information</h4>
                      <div className="space-y-2 text-sm">
                        <div><strong>Requested Amount:</strong> ₦{parseInt(selectedPayment.requestedAmount).toLocaleString()}</div>
                        <div><strong>VAT (7.5%):</strong> ₦{selectedPayment.taxDeductions.vat.toLocaleString()}</div>
                        <div><strong>Withholding Tax (5%):</strong> ₦{selectedPayment.taxDeductions.withholdingTax.toLocaleString()}</div>
                        <div><strong>Net Payable:</strong> ₦{selectedPayment.taxDeductions.netPayable.toLocaleString()}</div>
                        {selectedPayment.retentionInfo.isApplicable && (
                          <div className="pt-2 border-t">
                            <div><strong>Retention ({selectedPayment.retentionInfo.holdbackPercentage}%):</strong> ₦{selectedPayment.retentionInfo.holdbackAmount.toLocaleString()}</div>
                            <div><strong>Net After Retention:</strong> ₦{(selectedPayment.taxDeductions.netPayable - selectedPayment.retentionInfo.holdbackAmount).toLocaleString()}</div>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="bg-white border rounded-lg p-4">
                      <h4 className="font-semibold mb-3">Retention Details</h4>
                      {selectedPayment.retentionInfo.isApplicable ? (
                        <div className="space-y-2 text-sm">
                          <div><strong>Amount Retained:</strong> ₦{selectedPayment.retentionInfo.totalRetained.toLocaleString()}</div>
                          <div><strong>Release Date:</strong> {selectedPayment.retentionInfo.releaseDate?.toLocaleDateString()}</div>
                          <div><strong>Release Status:</strong> 
                            <Badge className="ml-2 text-xs">
                              {selectedPayment.retentionInfo.releaseStatus}
                            </Badge>
                          </div>
                          <div className="pt-2">
                            <strong>Release Conditions:</strong>
                            <ul className="list-disc list-inside mt-1 text-xs">
                              {selectedPayment.retentionInfo.releaseConditions.map((condition, idx) => (
                                <li key={idx}>{condition}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm text-gray-600">No retention applicable for this payment</p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audit-trail" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Comprehensive Audit Trail</CardTitle>
              <CardDescription>
                All actions logged with who reviewed, when, what decision - Complete transparency and accountability
              </CardDescription>
            </CardHeader>
            <CardContent>
              {selectedPayment && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-blue-50 p-3 rounded border text-center">
                      <div className="text-lg font-bold text-blue-600">{selectedPayment.auditTrail.length}</div>
                      <div className="text-xs text-blue-700">Total Entries</div>
                    </div>
                    <div className="bg-green-50 p-3 rounded border text-center">
                      <div className="text-lg font-bold text-green-600">
                        {selectedPayment.auditTrail.filter(a => a.actionType === 'Review').length}
                      </div>
                      <div className="text-xs text-green-700">Reviews</div>
                    </div>
                    <div className="bg-orange-50 p-3 rounded border text-center">
                      <div className="text-lg font-bold text-orange-600">
                        {selectedPayment.auditTrail.filter(a => a.actionType === 'Update').length}
                      </div>
                      <div className="text-xs text-orange-700">Updates</div>
                    </div>
                    <div className="bg-purple-50 p-3 rounded border text-center">
                      <div className="text-lg font-bold text-purple-600">
                        {selectedPayment.auditTrail.filter(a => a.actionType === 'Status Change').length}
                      </div>
                      <div className="text-xs text-purple-700">Status Changes</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {selectedPayment.auditTrail.map((entry) => (
                      <div key={entry.id} className="border rounded-lg p-4 hover:bg-gray-50">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <Badge className={`text-xs ${
                                entry.actionType === 'Review' ? 'bg-blue-100 text-blue-800' :
                                entry.actionType === 'Update' ? 'bg-orange-100 text-orange-800' :
                                entry.actionType === 'Status Change' ? 'bg-green-100 text-green-800' :
                                entry.actionType === 'Payment' ? 'bg-purple-100 text-purple-800' :
                                entry.actionType === 'Retention' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {entry.actionType}
                              </Badge>
                              <Badge className={`text-xs ${
                                entry.impactLevel === 'Critical' ? 'bg-red-100 text-red-800' :
                                entry.impactLevel === 'High' ? 'bg-orange-100 text-orange-800' :
                                entry.impactLevel === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-green-100 text-green-800'
                              }`}>
                                {entry.impactLevel} Impact
                              </Badge>
                              <span className="text-sm text-gray-500">
                                {entry.timestamp.toLocaleDateString()} {entry.timestamp.toLocaleTimeString()}
                              </span>
                            </div>
                            
                            <h4 className="font-medium text-gray-900 mb-2">{entry.action}</h4>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                              <div>
                                <strong>Performed by:</strong> {entry.performedBy}
                                <div className="text-xs text-gray-500">{entry.performedByRole}</div>
                                <div className="text-xs text-gray-500">{entry.performedByEmail}</div>
                              </div>
                              {entry.oldValue && entry.newValue && (
                                <div>
                                  <strong>Change:</strong>
                                  <div className="text-xs text-gray-500">From: {entry.oldValue}</div>
                                  <div className="text-xs text-gray-500">To: {entry.newValue}</div>
                                </div>
                              )}
                              <div>
                                <strong>Session:</strong> {entry.sessionId}
                                <div className="text-xs text-gray-500">IP: {entry.ipAddress}</div>
                              </div>
                            </div>
                            
                            {entry.comments && (
                              <div className="mt-3 p-2 bg-gray-50 rounded text-sm">
                                <strong>Comments:</strong> {entry.comments}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="retention" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Retention Management</CardTitle>
              <CardDescription>
                Manage holdback amounts, set future release dates and conditions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Retention Overview */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-yellow-50 p-4 rounded border">
                    <div className="text-lg font-bold text-yellow-600">
                      ₦{payments.reduce((sum, p) => sum + (p.retentionInfo?.totalRetained || 0), 0).toLocaleString()}
                    </div>
                    <div className="text-xs text-yellow-700">Total Retained</div>
                  </div>
                  <div className="bg-green-50 p-4 rounded border">
                    <div className="text-lg font-bold text-green-600">
                      {payments.filter(p => p.retentionInfo?.releaseStatus === 'Released').length}
                    </div>
                    <div className="text-xs text-green-700">Released</div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded border">
                    <div className="text-lg font-bold text-blue-600">
                      {payments.filter(p => p.retentionInfo?.releaseStatus === 'Scheduled').length}
                    </div>
                    <div className="text-xs text-blue-700">Scheduled</div>
                  </div>
                  <div className="bg-orange-50 p-4 rounded border">
                    <div className="text-lg font-bold text-orange-600">
                      {payments.filter(p => p.retentionInfo?.releaseStatus === 'Pending').length}
                    </div>
                    <div className="text-xs text-orange-700">Pending</div>
                  </div>
                </div>

                {/* Retention Details */}
                {filteredPayments.map((payment) => (
                  <div key={payment.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="font-semibold">{payment.requestNumber} - {payment.contractorInfo.name}</h4>
                        <p className="text-sm text-gray-600">{payment.projectTitle}</p>
                      </div>
                      <Badge className={`${
                        payment.retentionInfo.releaseStatus === 'Released' ? 'bg-green-100 text-green-800' :
                        payment.retentionInfo.releaseStatus === 'Scheduled' ? 'bg-blue-100 text-blue-800' :
                        payment.retentionInfo.releaseStatus === 'Disputed' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {payment.retentionInfo.releaseStatus}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <h5 className="font-medium mb-2">Retention Details</h5>
                        <div className="text-sm space-y-1">
                          <div><strong>Amount:</strong> ₦{payment.retentionInfo.holdbackAmount.toLocaleString()}</div>
                          <div><strong>Percentage:</strong> {payment.retentionInfo.holdbackPercentage}%</div>
                          <div><strong>Release Date:</strong> {payment.retentionInfo.releaseDate?.toLocaleDateString()}</div>
                          <div><strong>Approver:</strong> {payment.retentionInfo.releaseApprover}</div>
                        </div>
                      </div>
                      
                      <div>
                        <h5 className="font-medium mb-2">Release Conditions</h5>
                        <ul className="text-sm list-disc list-inside space-y-1">
                          {payment.retentionInfo.releaseConditions.map((condition, idx) => (
                            <li key={idx}>{condition}</li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h5 className="font-medium mb-2">Warranties</h5>
                        <div className="space-y-2">
                          {payment.retentionInfo.warranties.map((warranty, idx) => (
                            <div key={idx} className="text-sm p-2 bg-gray-50 rounded">
                              <div><strong>{warranty.type}</strong></div>
                              <div>₦{warranty.amount.toLocaleString()}</div>
                              <div className="text-xs text-gray-500">
                                {warranty.startDate.toLocaleDateString()} - {warranty.endDate.toLocaleDateString()}
                              </div>
                              <Badge className={`text-xs ${warranty.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                {warranty.status}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSelectedPayment(payment);
                          setRetentionForm({
                            holdbackAmount: payment.retentionInfo.holdbackAmount.toString(),
                            holdbackPercentage: payment.retentionInfo.holdbackPercentage.toString(),
                            releaseConditions: payment.retentionInfo.releaseConditions,
                            releaseDate: payment.retentionInfo.releaseDate?.toISOString().split('T')[0] || '',
                            releaseApprover: payment.retentionInfo.releaseApprover || '',
                            warrantyType: '',
                            warrantyAmount: '',
                            warrantyPeriod: ''
                          });
                          setShowRetentionDialog(true);
                        }}
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        Edit Retention
                      </Button>
                      <Button variant="outline" size="sm">
                        <Unlock className="w-4 h-4 mr-1" />
                        Schedule Release
                      </Button>
                      <Button variant="outline" size="sm">
                        <History className="w-4 h-4 mr-1" />
                        Release History
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Status Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-xs">In Review</span>
                    <span className="text-xs font-medium">{payments.filter(p => p.status.includes('Review')).length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs">Approved</span>
                    <span className="text-xs font-medium text-green-600">{payments.filter(p => p.status === 'Approved').length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs">Retention Held</span>
                    <span className="text-xs font-medium">{payments.filter(p => p.retentionInfo?.isApplicable).length}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Audit Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-xs">Total Audit Entries</span>
                    <span className="text-xs font-medium">{payments.reduce((sum, p) => sum + p.auditTrail.length, 0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs">Critical Actions</span>
                    <span className="text-xs font-medium text-red-600">
                      {payments.reduce((sum, p) => sum + p.auditTrail.filter(a => a.impactLevel === 'Critical').length, 0)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs">Review Actions</span>
                    <span className="text-xs font-medium">
                      {payments.reduce((sum, p) => sum + p.auditTrail.filter(a => a.actionType === 'Review').length, 0)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Retention Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-xs">Total Retained</span>
                    <span className="text-xs font-medium">
                      ₦{payments.reduce((sum, p) => sum + (p.retentionInfo?.totalRetained || 0), 0).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs">Avg Retention %</span>
                    <span className="text-xs font-medium">
                      {Math.round(payments.reduce((sum, p) => sum + (p.retentionInfo?.holdbackPercentage || 0), 0) / payments.length)}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs">Active Warranties</span>
                    <span className="text-xs font-medium text-green-600">
                      {payments.reduce((sum, p) => sum + (p.retentionInfo?.warranties.filter(w => w.status === 'Active').length || 0), 0)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-xs">Avg Processing Time</span>
                    <span className="text-xs font-medium">
                      {Math.round(payments.reduce((sum, p) => sum + (p.slaMetrics?.totalProcessingTime || 0), 0) / payments.length)}h
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs">SLA Compliance</span>
                    <span className="text-xs font-medium text-green-600">
                      {Math.round((payments.filter(p => p.slaMetrics?.slaCompliance).length / payments.length) * 100)}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs">Avg Progress</span>
                    <span className="text-xs font-medium">
                      {Math.round(payments.reduce((sum, p) => sum + p.statusTracker.overallProgress, 0) / payments.length)}%
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Contractor Dashboard Dialog */}
      <Dialog open={showContractorDashboard} onOpenChange={setShowContractorDashboard}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Contractor Status Dashboard - {selectedPayment?.requestNumber}</DialogTitle>
            <DialogDescription>
              Real-time payment status view: Pending → Approved → Paid
            </DialogDescription>
          </DialogHeader>
          
          {selectedPayment && (
            <div className="space-y-6">
              {/* Status Progress */}
              <div className="bg-gradient-to-r from-blue-50 to-green-50 p-6 rounded-lg">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Payment Status</h3>
                  <Badge className={getStatusColor(selectedPayment.status)}>
                    {selectedPayment.status.replace('_', ' ')}
                  </Badge>
                </div>
                
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span>Progress</span>
                    <span>{selectedPayment.statusTracker.overallProgress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-blue-600 to-green-600 h-3 rounded-full transition-all duration-1000"
                      style={{ width: `${selectedPayment.statusTracker.overallProgress}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">Current Stage</h4>
                    <p className="text-sm text-gray-600">{selectedPayment.statusTracker.currentStage}</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Estimated Completion</h4>
                    <p className="text-sm text-gray-600">{selectedPayment.statusTracker.estimatedCompletion.toLocaleDateString()}</p>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div>
                <h4 className="font-semibold mb-4">Payment Processing Timeline</h4>
                <div className="space-y-4">
                  {selectedPayment.statusTracker.stages.map((stage, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        stage.status === 'Completed' 
                          ? 'bg-green-500 text-white' 
                          : stage.status === 'In Progress'
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-300 text-gray-600'
                      }`}>
                        {stage.status === 'Completed' ? (
                          <CheckCircle className="w-5 h-5" />
                        ) : stage.status === 'In Progress' ? (
                          <Clock className="w-5 h-5" />
                        ) : (
                          <span className="text-sm font-bold">{index + 1}</span>
                        )}
                      </div>
                      <div className="flex-1">
                        <h5 className="font-medium">{stage.name}</h5>
                        <p className="text-sm text-gray-600">
                          {stage.status === 'Completed' && stage.completedDate && `Completed: ${stage.completedDate.toLocaleDateString()}`}
                          {stage.status === 'In Progress' && `In progress since ${stage.startDate?.toLocaleDateString()}`}
                          {stage.status === 'Pending' && stage.estimatedDate && `Expected: ${stage.estimatedDate.toLocaleDateString()}`}
                        </p>
                      </div>
                      <Badge className={`${
                        stage.status === 'Completed' ? 'bg-green-100 text-green-800' :
                        stage.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {stage.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Retention Management Dialog */}
      <Dialog open={showRetentionDialog} onOpenChange={setShowRetentionDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Retention Management - {selectedPayment?.requestNumber}</DialogTitle>
            <DialogDescription>
              Configure holdback amount, set future release date and conditions
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="holdbackAmount">Holdback Amount (₦)</Label>
                <Input
                  id="holdbackAmount"
                  type="number"
                  value={retentionForm.holdbackAmount}
                  onChange={(e) => setRetentionForm({...retentionForm, holdbackAmount: e.target.value})}
                  placeholder="250000"
                />
              </div>
              <div>
                <Label htmlFor="holdbackPercentage">Holdback Percentage (%)</Label>
                <Input
                  id="holdbackPercentage"
                  type="number"
                  value={retentionForm.holdbackPercentage}
                  onChange={(e) => setRetentionForm({...retentionForm, holdbackPercentage: e.target.value})}
                  placeholder="10"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="releaseDate">Release Date</Label>
                <Input
                  id="releaseDate"
                  type="date"
                  value={retentionForm.releaseDate}
                  onChange={(e) => setRetentionForm({...retentionForm, releaseDate: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="releaseApprover">Release Approver</Label>
                <Input
                  id="releaseApprover"
                  value={retentionForm.releaseApprover}
                  onChange={(e) => setRetentionForm({...retentionForm, releaseApprover: e.target.value})}
                  placeholder="Dr. Aisha Mahmoud"
                />
              </div>
            </div>

            <div>
              <Label>Release Conditions</Label>
              <div className="space-y-2">
                {retentionForm.releaseConditions.map((condition, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={condition}
                      onChange={(e) => {
                        const newConditions = [...retentionForm.releaseConditions];
                        newConditions[index] = e.target.value;
                        setRetentionForm({...retentionForm, releaseConditions: newConditions});
                      }}
                      placeholder="Enter release condition"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const newConditions = retentionForm.releaseConditions.filter((_, i) => i !== index);
                        setRetentionForm({...retentionForm, releaseConditions: newConditions});
                      }}
                    >
                      <XCircle className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setRetentionForm({...retentionForm, releaseConditions: [...retentionForm.releaseConditions, '']})}
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Add Condition
                </Button>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setShowRetentionDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleRetentionUpdate} className="flex items-center gap-2">
                <Save className="w-4 h-4" />
                Update Retention
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Enhanced Review Dialog (keeping existing structure but adding audit trail) */}
      <Dialog open={showReviewDialog} onOpenChange={setShowReviewDialog}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Review Payment Request - {selectedPayment?.requestNumber}</DialogTitle>
            <DialogDescription>
              All actions are logged in the audit trail for complete transparency
            </DialogDescription>
          </DialogHeader>
          
          {selectedPayment && (
            <div className="space-y-6">
              {/* Review form content (keeping existing) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-semibold mb-3">Request Information</h4>
                  <div className="space-y-2 text-sm">
                    <div><strong>Request Number:</strong> {selectedPayment.requestNumber}</div>
                    <div><strong>Project:</strong> {selectedPayment.projectTitle}</div>
                    <div><strong>Contractor:</strong> {selectedPayment.contractorInfo.name}</div>
                    <div><strong>Amount:</strong> ₦{parseInt(selectedPayment.requestedAmount).toLocaleString()}</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Current Status</h4>
                  <div className="space-y-2 text-sm">
                    <div><strong>Stage:</strong> {selectedPayment.currentApprovalLevel}</div>
                    <div><strong>Progress:</strong> {selectedPayment.statusTracker.overallProgress}%</div>
                    <div><strong>Audit Entries:</strong> {selectedPayment.auditTrail.length}</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Retention Info</h4>
                  <div className="space-y-2 text-sm">
                    <div><strong>Applicable:</strong> {selectedPayment.retentionInfo.isApplicable ? 'Yes' : 'No'}</div>
                    <div><strong>Amount:</strong> ₦{selectedPayment.retentionInfo.holdbackAmount.toLocaleString()}</div>
                    <div><strong>Percentage:</strong> {selectedPayment.retentionInfo.holdbackPercentage}%</div>
                  </div>
                </div>
              </div>

              {/* Review Form */}
              {selectedPayment.currentApprovalLevel && (
                <div className="border-t pt-6">
                  <h4 className="font-semibold mb-4">Take Action - {selectedPayment.currentApprovalLevel}</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    <AlertTriangle className="w-4 h-4 inline mr-1" />
                    All actions will be logged in the audit trail with your details and timestamp
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <Label htmlFor="approvedAmount">Approved Amount</Label>
                      <Input
                        id="approvedAmount"
                        type="number"
                        value={reviewForm.approvedAmount}
                        onChange={(e) => setReviewForm({...reviewForm, approvedAmount: e.target.value})}
                        placeholder={selectedPayment.requestedAmount}
                      />
                    </div>
                    <div>
                      <Label htmlFor="timeSpent">Time Spent (hours)</Label>
                      <Input
                        id="timeSpent"
                        type="number"
                        step="0.5"
                        value={reviewForm.timeSpent}
                        onChange={(e) => setReviewForm({...reviewForm, timeSpent: e.target.value})}
                        placeholder="2.5"
                      />
                    </div>
                    <div>
                      <Label htmlFor="assignee">Assign to Next Reviewer</Label>
                      <Input
                        id="assignee"
                        value={reviewForm.assignee}
                        onChange={(e) => setReviewForm({...reviewForm, assignee: e.target.value})}
                        placeholder="email@domain.com"
                      />
                    </div>
                  </div>

                  <div className="mb-6">
                    <Label htmlFor="comments">Review Comments (Required for Audit Trail)</Label>
                    <Textarea
                      id="comments"
                      value={reviewForm.comments}
                      onChange={(e) => setReviewForm({...reviewForm, comments: e.target.value})}
                      rows={4}
                      placeholder="Provide detailed comments for the audit trail..."
                      required
                    />
                  </div>
                  
                  <div className="flex justify-end space-x-3">
                    <Button variant="outline" onClick={() => setShowReviewDialog(false)}>
                      Cancel
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => handleReview('return')}
                      className="border-yellow-300 text-yellow-700 hover:bg-yellow-50"
                    >
                      Return for Revision
                    </Button>
                    <Button 
                      variant="destructive"
                      onClick={() => handleReview('reject')}
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Reject Request
                    </Button>
                    <Button 
                      onClick={() => handleReview('approve')}
                      className="bg-green-600 hover:bg-green-700 text-white"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Approve & Forward
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
