import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Clock, 
  CheckCircle, 
  XCircle, 
  Eye, 
  AlertCircle, 
  Users, 
  FileText,
  Edit,
  Search,
  Building2,
  DollarSign,
  User
} from 'lucide-react';

interface PaymentApproval {
  level: number;
  title: string;
  approverName: string;
  status: 'Pending' | 'Approved' | 'Rejected' | 'In Review';
  approvedAt?: Date;
  comments?: string;
}

interface PaymentRequest {
  id: string;
  requestNumber: string;
  contractorName: string;
  contractorEmail: string;
  projectTitle: string;
  contractNumber: string;
  requestedAmount: string;
  status: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  currentApprovalLevel: string | null;
  submittedAt: Date;
  approvals: PaymentApproval[];
  milestoneDescription: string;
  workCompletionPercentage: number;
  invoiceNumber?: string;
}

export const SimplePaymentWorkflow: React.FC = () => {
  const [payments, setPayments] = useState<PaymentRequest[]>([]);
  const [selectedPayment, setSelectedPayment] = useState<PaymentRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [showReviewDialog, setShowReviewDialog] = useState(false);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  
  // Review form state
  const [reviewForm, setReviewForm] = useState({
    action: '',
    comments: '',
    approvedAmount: ''
  });

  useEffect(() => {
    // Simple mock data
    const mockPayments: PaymentRequest[] = [
      {
        id: 'PAY-001',
        requestNumber: 'PR-2024-001',
        contractorName: 'Northern Construction Ltd',
        contractorEmail: 'info@northernconstruction.com',
        projectTitle: 'Road Construction Project - Phase 1',
        contractNumber: 'CNT-2024-001',
        requestedAmount: '2500000',
        status: 'Technical_Review',
        priority: 'High',
        currentApprovalLevel: 'Technical Review',
        submittedAt: new Date('2024-01-15'),
        milestoneDescription: 'Completion of foundation work and road base',
        workCompletionPercentage: 85,
        invoiceNumber: 'INV-2024-001',
        approvals: [
          {
            level: 1,
            title: 'Technical Review',
            approverName: 'Eng. Ahmed Kano',
            status: 'In Review'
          },
          {
            level: 2,
            title: 'Legal Review',
            approverName: 'Bar. Fatima Ibrahim',
            status: 'Pending'
          },
          {
            level: 3,
            title: 'Finance Approval',
            approverName: 'Dr. Aisha Mahmoud',
            status: 'Pending'
          }
        ]
      },
      {
        id: 'PAY-002',
        requestNumber: 'PR-2024-002',
        contractorName: 'TechSolutions Nigeria',
        contractorEmail: 'contact@techsolutions.ng',
        projectTitle: 'E-Procurement System Development',
        contractNumber: 'CNT-2024-002',
        requestedAmount: '1800000',
        status: 'Legal_Review',
        priority: 'Medium',
        currentApprovalLevel: 'Legal Review',
        submittedAt: new Date('2024-01-10'),
        milestoneDescription: 'Backend development and database setup',
        workCompletionPercentage: 60,
        invoiceNumber: 'INV-2024-002',
        approvals: [
          {
            level: 1,
            title: 'Technical Review',
            approverName: 'Eng. Ahmed Kano',
            status: 'Approved',
            approvedAt: new Date('2024-01-12'),
            comments: 'Technical specifications meet requirements'
          },
          {
            level: 2,
            title: 'Legal Review',
            approverName: 'Bar. Fatima Ibrahim',
            status: 'In Review'
          },
          {
            level: 3,
            title: 'Finance Approval',
            approverName: 'Dr. Aisha Mahmoud',
            status: 'Pending'
          }
        ]
      },
      {
        id: 'PAY-003',
        requestNumber: 'PR-2024-003',
        contractorName: 'Alpha Engineering Ltd',
        contractorEmail: 'projects@alphaeng.com',
        projectTitle: 'Water Supply Infrastructure',
        contractNumber: 'CNT-2024-003',
        requestedAmount: '3200000',
        status: 'Approved',
        priority: 'Critical',
        currentApprovalLevel: null,
        submittedAt: new Date('2024-01-05'),
        milestoneDescription: 'Pipeline installation and testing',
        workCompletionPercentage: 100,
        invoiceNumber: 'INV-2024-003',
        approvals: [
          {
            level: 1,
            title: 'Technical Review',
            approverName: 'Eng. Ahmed Kano',
            status: 'Approved',
            approvedAt: new Date('2024-01-07'),
            comments: 'All technical requirements satisfied'
          },
          {
            level: 2,
            title: 'Legal Review',
            approverName: 'Bar. Fatima Ibrahim',
            status: 'Approved',
            approvedAt: new Date('2024-01-09'),
            comments: 'Contract terms compliance verified'
          },
          {
            level: 3,
            title: 'Finance Approval',
            approverName: 'Dr. Aisha Mahmoud',
            status: 'Approved',
            approvedAt: new Date('2024-01-11'),
            comments: 'Budget allocation confirmed'
          }
        ]
      }
    ];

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
            status: action === 'approve' ? 'Approved' : 'Rejected',
            approvedAt: action === 'approve' ? new Date() : undefined,
            comments: reviewForm.comments
          };

          let newStatus = payment.status;
          let newCurrentLevel = payment.currentApprovalLevel;

          if (action === 'approve' && currentApprovalIndex < payment.approvals.length - 1) {
            newCurrentLevel = updatedApprovals[currentApprovalIndex + 1].title;
            newStatus = newCurrentLevel.replace(' ', '_');
          } else if (action === 'approve' && currentApprovalIndex === payment.approvals.length - 1) {
            newStatus = 'Approved';
            newCurrentLevel = null;
          } else if (action === 'reject') {
            newStatus = 'Rejected';
          }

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
    setReviewForm({ action: '', comments: '', approvedAmount: '' });
  };

  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string } = {
      'Technical_Review': 'bg-blue-100 text-blue-800',
      'Legal_Review': 'bg-purple-100 text-purple-800',
      'Finance_Approval': 'bg-yellow-100 text-yellow-800',
      'Approved': 'bg-green-100 text-green-800',
      'Rejected': 'bg-red-100 text-red-800',
      'Paid': 'bg-green-100 text-green-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getPriorityColor = (priority: string) => {
    const colors: { [key: string]: string } = {
      'Critical': 'bg-red-100 text-red-800',
      'High': 'bg-orange-100 text-orange-800',
      'Medium': 'bg-yellow-100 text-yellow-800',
      'Low': 'bg-green-100 text-green-800',
    };
    return colors[priority] || 'bg-gray-100 text-gray-800';
  };

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.contractorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.requestNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.projectTitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || payment.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border rounded-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Payment Workflow Management</h1>
            <p className="text-gray-600">Manage contractor payment requests and approvals</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 p-4 rounded border text-center">
            <div className="text-2xl font-bold text-blue-600">{payments.length}</div>
            <div className="text-sm text-blue-700">Total Requests</div>
          </div>
          <div className="bg-yellow-50 p-4 rounded border text-center">
            <div className="text-2xl font-bold text-yellow-600">
              {payments.filter(p => p.status.includes('Review')).length}
            </div>
            <div className="text-sm text-yellow-700">In Review</div>
          </div>
          <div className="bg-green-50 p-4 rounded border text-center">
            <div className="text-2xl font-bold text-green-600">
              {payments.filter(p => p.status === 'Approved').length}
            </div>
            <div className="text-sm text-green-700">Approved</div>
          </div>
          <div className="bg-purple-50 p-4 rounded border text-center">
            <div className="text-2xl font-bold text-purple-600">
              ₦{payments.reduce((sum, p) => sum + parseFloat(p.requestedAmount), 0).toLocaleString()}
            </div>
            <div className="text-sm text-purple-700">Total Value</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="Technical_Review">Technical Review</SelectItem>
                <SelectItem value="Legal_Review">Legal Review</SelectItem>
                <SelectItem value="Finance_Approval">Finance Approval</SelectItem>
                <SelectItem value="Approved">Approved</SelectItem>
                <SelectItem value="Rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
            <div className="text-sm text-gray-600 flex items-center">
              <span>Showing {filteredPayments.length} of {payments.length} requests</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Requests */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Requests</CardTitle>
          <CardDescription>Review and approve contractor payment requests</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredPayments.map((payment) => (
              <div key={payment.id} className="border rounded-lg p-4 hover:bg-gray-50">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold">{payment.requestNumber}</h3>
                      <Badge className={getStatusColor(payment.status)}>
                        {payment.currentApprovalLevel || 'Completed'}
                      </Badge>
                      <Badge className={getPriorityColor(payment.priority)}>
                        {payment.priority}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                      <div className="flex items-center gap-2 text-sm">
                        <Building2 className="w-4 h-4 text-gray-500" />
                        <span><strong>Contractor:</strong> {payment.contractorName}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <FileText className="w-4 h-4 text-gray-500" />
                        <span><strong>Project:</strong> {payment.projectTitle}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <DollarSign className="w-4 h-4 text-gray-500" />
                        <span><strong>Amount:</strong> ₦{parseInt(payment.requestedAmount).toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="text-sm text-gray-600">
                      <span>Milestone: {payment.milestoneDescription}</span>
                      <span className="ml-4">Completion: {payment.workCompletionPercentage}%</span>
                      <span className="ml-4">Submitted: {payment.submittedAt.toLocaleDateString()}</span>
                    </div>

                    {/* Approval Status */}
                    <div className="mt-3 flex gap-2">
                      {payment.approvals.map((approval, index) => (
                        <div key={index} className="flex items-center gap-1 text-xs">
                          {approval.status === 'Approved' ? (
                            <CheckCircle className="w-3 h-3 text-green-600" />
                          ) : approval.status === 'In Review' ? (
                            <Clock className="w-3 h-3 text-blue-600" />
                          ) : approval.status === 'Rejected' ? (
                            <XCircle className="w-3 h-3 text-red-600" />
                          ) : (
                            <AlertCircle className="w-3 h-3 text-gray-400" />
                          )}
                          <span className={`${
                            approval.status === 'Approved' ? 'text-green-600' :
                            approval.status === 'In Review' ? 'text-blue-600' :
                            approval.status === 'Rejected' ? 'text-red-600' :
                            'text-gray-500'
                          }`}>
                            {approval.title}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2 ml-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSelectedPayment(payment);
                        setShowDetailsDialog(true);
                      }}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      View Details
                    </Button>
                    {payment.currentApprovalLevel && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSelectedPayment(payment);
                          setShowReviewDialog(true);
                        }}
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        Review
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Review Dialog */}
      <Dialog open={showReviewDialog} onOpenChange={setShowReviewDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Review Payment Request</DialogTitle>
            <DialogDescription>
              Review and approve or reject the payment request: {selectedPayment?.requestNumber}
            </DialogDescription>
          </DialogHeader>
          
          {selectedPayment && (
            <div className="space-y-4">
              {/* Payment Details */}
              <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded">
                <div>
                  <h4 className="font-semibold mb-2">Request Details</h4>
                  <div className="space-y-1 text-sm">
                    <div><strong>Contractor:</strong> {selectedPayment.contractorName}</div>
                    <div><strong>Project:</strong> {selectedPayment.projectTitle}</div>
                    <div><strong>Amount:</strong> ₦{parseInt(selectedPayment.requestedAmount).toLocaleString()}</div>
                    <div><strong>Completion:</strong> {selectedPayment.workCompletionPercentage}%</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Current Stage</h4>
                  <div className="space-y-1 text-sm">
                    <div><strong>Level:</strong> {selectedPayment.currentApprovalLevel}</div>
                    <div><strong>Status:</strong> {selectedPayment.status.replace('_', ' ')}</div>
                    <div><strong>Invoice:</strong> {selectedPayment.invoiceNumber}</div>
                  </div>
                </div>
              </div>

              {/* Review Form */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="approvedAmount">Approved Amount (₦)</Label>
                  <Input
                    id="approvedAmount"
                    type="number"
                    value={reviewForm.approvedAmount}
                    onChange={(e) => setReviewForm({...reviewForm, approvedAmount: e.target.value})}
                    placeholder={selectedPayment.requestedAmount}
                  />
                </div>
                
                <div>
                  <Label htmlFor="comments">Review Comments</Label>
                  <Textarea
                    id="comments"
                    value={reviewForm.comments}
                    onChange={(e) => setReviewForm({...reviewForm, comments: e.target.value})}
                    placeholder="Enter your review comments..."
                    rows={3}
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button 
                  variant="outline" 
                  onClick={() => handleReview('reject')}
                  className="text-red-600 border-red-600 hover:bg-red-50"
                >
                  <XCircle className="w-4 h-4 mr-1" />
                  Reject
                </Button>
                <Button 
                  onClick={() => handleReview('approve')}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <CheckCircle className="w-4 h-4 mr-1" />
                  Approve
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Details Dialog */}
      <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Payment Request Details</DialogTitle>
            <DialogDescription>
              Complete information for {selectedPayment?.requestNumber}
            </DialogDescription>
          </DialogHeader>
          
          {selectedPayment && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Basic Information</h4>
                  <div className="space-y-2 text-sm">
                    <div><strong>Request Number:</strong> {selectedPayment.requestNumber}</div>
                    <div><strong>Contractor:</strong> {selectedPayment.contractorName}</div>
                    <div><strong>Email:</strong> {selectedPayment.contractorEmail}</div>
                    <div><strong>Project:</strong> {selectedPayment.projectTitle}</div>
                    <div><strong>Contract:</strong> {selectedPayment.contractNumber}</div>
                    <div><strong>Invoice:</strong> {selectedPayment.invoiceNumber}</div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-3">Financial Information</h4>
                  <div className="space-y-2 text-sm">
                    <div><strong>Requested Amount:</strong> ₦{parseInt(selectedPayment.requestedAmount).toLocaleString()}</div>
                    <div><strong>Priority:</strong> 
                      <Badge className={`ml-2 ${getPriorityColor(selectedPayment.priority)}`}>
                        {selectedPayment.priority}
                      </Badge>
                    </div>
                    <div><strong>Status:</strong> 
                      <Badge className={`ml-2 ${getStatusColor(selectedPayment.status)}`}>
                        {selectedPayment.status.replace('_', ' ')}
                      </Badge>
                    </div>
                    <div><strong>Completion:</strong> {selectedPayment.workCompletionPercentage}%</div>
                    <div><strong>Submitted:</strong> {selectedPayment.submittedAt.toLocaleDateString()}</div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Milestone Description</h4>
                <p className="text-sm text-gray-700 p-3 bg-gray-50 rounded">
                  {selectedPayment.milestoneDescription}
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Approval Progress</h4>
                <div className="space-y-3">
                  {selectedPayment.approvals.map((approval, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded">
                      <div className="flex items-center gap-3">
                        {approval.status === 'Approved' ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : approval.status === 'In Review' ? (
                          <Clock className="w-5 h-5 text-blue-600" />
                        ) : approval.status === 'Rejected' ? (
                          <XCircle className="w-5 h-5 text-red-600" />
                        ) : (
                          <AlertCircle className="w-5 h-5 text-gray-400" />
                        )}
                        <div>
                          <div className="font-medium">{approval.title}</div>
                          <div className="text-sm text-gray-600">{approval.approverName}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={`${
                          approval.status === 'Approved' ? 'bg-green-100 text-green-800' :
                          approval.status === 'In Review' ? 'bg-blue-100 text-blue-800' :
                          approval.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {approval.status}
                        </Badge>
                        {approval.approvedAt && (
                          <div className="text-xs text-gray-500 mt-1">
                            {approval.approvedAt.toLocaleDateString()}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
