import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Calendar } from '../components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover';
import { format } from 'date-fns';
import { CalendarIcon, FileText, Eye, Download, Plus, Search, Filter, AlertTriangle, Shield, CheckCircle, XCircle, Clock } from 'lucide-react';
import { NoObjectionCertificate, Company } from '../lib/data-structures';
import { nocService, companyService } from '../lib/mock-data-service';
import CertificateTemplate from '../components/CertificateTemplate';

export const NOCManagement: React.FC = () => {
  const [certificates, setCertificates] = useState<NoObjectionCertificate[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [selectedCertificate, setSelectedCertificate] = useState<NoObjectionCertificate | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showPreviewDialog, setShowPreviewDialog] = useState(false);

  // Form state for creating new NOC
  const [formData, setFormData] = useState({
    companyId: '',
    projectTitle: '',
    projectDescription: '',
    projectValue: '',
    currency: 'NGN',
    projectDuration: '',
    projectLocation: '',
    purpose: '',
    validFrom: new Date(),
    validUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year from now
    conditions: [''],
    issuedByName: 'Dr. Amina Hassan',
    issuedByTitle: 'Director, Public Procurement Bureau',
    issuedByEmail: 'director@kanoproc.gov.ng'
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [certsData, companiesData] = await Promise.all([
        nocService.getAll(),
        companyService.getAll()
      ]);
      setCertificates(certsData);
      setCompanies(companiesData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCertificates = certificates.filter(cert => {
    const matchesSearch = cert.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.certificateNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.projectTitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || cert.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleCreateCertificate = async () => {
    try {
      const selectedCompany = companies.find(c => c.id === formData.companyId);
      
      if (!selectedCompany) {
        alert('Please select a company');
        return;
      }

      const certificateData = {
        certificateNumber: nocService.generateCertificateNumber(),
        companyId: formData.companyId,
        companyName: selectedCompany.companyName,
        companyAddress: selectedCompany.address,
        registrationNumber: selectedCompany.registrationNumber,
        contactPersonName: selectedCompany.contactPersonName,
        contactPersonEmail: selectedCompany.contactPersonEmail,
        contactPersonPhone: selectedCompany.contactPersonPhone,
        projectTitle: formData.projectTitle,
        projectDescription: formData.projectDescription,
        projectValue: formData.projectValue,
        currency: formData.currency,
        projectDuration: formData.projectDuration,
        projectLocation: formData.projectLocation,
        issuedBy: 'current-user', // This would come from auth context
        issuedByName: formData.issuedByName,
        issuedByTitle: formData.issuedByTitle,
        issuedByEmail: formData.issuedByEmail,
        issuedDate: new Date(),
        validFrom: formData.validFrom,
        validUntil: formData.validUntil,
        status: 'Issued' as const,
        purpose: formData.purpose,
        conditions: formData.conditions.filter(c => c.trim() !== ''),
        attachments: []
      };

      await nocService.create(certificateData);
      await loadData();
      setShowCreateDialog(false);
      resetForm();
      alert('Certificate created successfully!');
    } catch (error) {
      console.error('Error creating certificate:', error);
      alert('Error creating certificate. Please try again.');
    }
  };

  const resetForm = () => {
    setFormData({
      companyId: '',
      projectTitle: '',
      projectDescription: '',
      projectValue: '',
      currency: 'NGN',
      projectDuration: '',
      projectLocation: '',
      purpose: '',
      validFrom: new Date(),
      validUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
      conditions: [''],
      issuedByName: 'Dr. Amina Hassan',
      issuedByTitle: 'Director, Public Procurement Bureau',
      issuedByEmail: 'director@kanoproc.gov.ng'
    });
  };

  const handleRevokeCertificate = async (certificateId: string) => {
    if (confirm('Are you sure you want to revoke this certificate?')) {
      try {
        const reason = prompt('Please provide a reason for revocation:');
        if (reason) {
          await nocService.revoke(certificateId, 'current-user', reason);
          await loadData();
          alert('Certificate revoked successfully!');
        }
      } catch (error) {
        console.error('Error revoking certificate:', error);
        alert('Error revoking certificate. Please try again.');
      }
    }
  };

  const getStatusBadge = (status: NoObjectionCertificate['status']) => {
    const variants = {
      Draft: { color: 'bg-gray-100 text-gray-800', icon: Clock },
      Issued: { color: 'bg-green-100 text-green-800', icon: CheckCircle },
      Revoked: { color: 'bg-red-100 text-red-800', icon: XCircle },
      Expired: { color: 'bg-red-100 text-red-800', icon: XCircle }
    };
    
    const variant = variants[status];
    const Icon = variant.icon;
    
    return (
      <Badge className={variant.color}>
        <Icon className="w-3 h-3 mr-1" />
        {status}
      </Badge>
    );
  };

  const addCondition = () => {
    setFormData(prev => ({
      ...prev,
      conditions: [...prev.conditions, '']
    }));
  };

  const updateCondition = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      conditions: prev.conditions.map((c, i) => i === index ? value : c)
    }));
  };

  const removeCondition = (index: number) => {
    setFormData(prev => ({
      ...prev,
      conditions: prev.conditions.filter((_, i) => i !== index)
    }));
  };

  const handleDownloadPDF = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">No Objection Certificates</h1>
          <p className="text-gray-600">Manage and issue no objection certificates for contractors</p>
        </div>
        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogTrigger asChild>
            <Button onClick={() => setShowCreateDialog(true)} className="bg-green-600 hover:bg-green-700">
              <Plus className="w-4 h-4 mr-2" />
              Issue New Certificate
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Issue New No Objection Certificate</DialogTitle>
              <DialogDescription>
                Create a new no objection certificate for a company
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="company">Company *</Label>
                  <Select value={formData.companyId} onValueChange={(value) => setFormData(prev => ({ ...prev, companyId: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a company" />
                    </SelectTrigger>
                    <SelectContent>
                      {companies.filter(c => c.status === 'Active').map((company) => (
                        <SelectItem key={company.id} value={company.id}>
                          {company.companyName} ({company.registrationNumber})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="projectTitle">Project Title *</Label>
                  <Input
                    id="projectTitle"
                    value={formData.projectTitle}
                    onChange={(e) => setFormData(prev => ({ ...prev, projectTitle: e.target.value }))}
                    placeholder="Enter project title"
                  />
                </div>

                <div>
                  <Label htmlFor="projectDescription">Project Description *</Label>
                  <Textarea
                    id="projectDescription"
                    value={formData.projectDescription}
                    onChange={(e) => setFormData(prev => ({ ...prev, projectDescription: e.target.value }))}
                    placeholder="Describe the project"
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label htmlFor="projectValue">Project Value *</Label>
                    <Input
                      id="projectValue"
                      value={formData.projectValue}
                      onChange={(e) => setFormData(prev => ({ ...prev, projectValue: e.target.value }))}
                      placeholder="0.00"
                      type="number"
                    />
                  </div>
                  <div>
                    <Label htmlFor="currency">Currency</Label>
                    <Select value={formData.currency} onValueChange={(value) => setFormData(prev => ({ ...prev, currency: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="NGN">NGN</SelectItem>
                        <SelectItem value="USD">USD</SelectItem>
                        <SelectItem value="EUR">EUR</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="projectDuration">Project Duration *</Label>
                  <Input
                    id="projectDuration"
                    value={formData.projectDuration}
                    onChange={(e) => setFormData(prev => ({ ...prev, projectDuration: e.target.value }))}
                    placeholder="e.g., 12 months"
                  />
                </div>

                <div>
                  <Label htmlFor="projectLocation">Project Location *</Label>
                  <Input
                    id="projectLocation"
                    value={formData.projectLocation}
                    onChange={(e) => setFormData(prev => ({ ...prev, projectLocation: e.target.value }))}
                    placeholder="Enter project location"
                  />
                </div>

                <div>
                  <Label htmlFor="purpose">Purpose *</Label>
                  <Input
                    id="purpose"
                    value={formData.purpose}
                    onChange={(e) => setFormData(prev => ({ ...prev, purpose: e.target.value }))}
                    placeholder="e.g., Bank guarantee, contract execution"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label>Valid From *</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-left font-normal">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {format(formData.validFrom, "PPP")}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={formData.validFrom}
                          onSelect={(date) => date && setFormData(prev => ({ ...prev, validFrom: date }))}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div>
                    <Label>Valid Until *</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-left font-normal">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {format(formData.validUntil, "PPP")}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={formData.validUntil}
                          onSelect={(date) => date && setFormData(prev => ({ ...prev, validUntil: date }))}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                <div>
                  <Label>Conditions</Label>
                  <div className="space-y-2">
                    {formData.conditions.map((condition, index) => (
                      <div key={index} className="flex gap-2">
                        <Input
                          value={condition}
                          onChange={(e) => updateCondition(index, e.target.value)}
                          placeholder={`Condition ${index + 1}`}
                        />
                        {formData.conditions.length > 1 && (
                          <Button 
                            type="button" 
                            variant="outline" 
                            size="sm"
                            onClick={() => removeCondition(index)}
                          >
                            Remove
                          </Button>
                        )}
                      </div>
                    ))}
                    <Button type="button" variant="outline" size="sm" onClick={addCondition}>
                      Add Condition
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <Label htmlFor="issuedByName">Issued By (Name) *</Label>
                    <Input
                      id="issuedByName"
                      value={formData.issuedByName}
                      onChange={(e) => setFormData(prev => ({ ...prev, issuedByName: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="issuedByTitle">Title *</Label>
                    <Input
                      id="issuedByTitle"
                      value={formData.issuedByTitle}
                      onChange={(e) => setFormData(prev => ({ ...prev, issuedByTitle: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="issuedByEmail">Email *</Label>
                    <Input
                      id="issuedByEmail"
                      value={formData.issuedByEmail}
                      onChange={(e) => setFormData(prev => ({ ...prev, issuedByEmail: e.target.value }))}
                      type="email"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-4">
              <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateCertificate} className="bg-green-600 hover:bg-green-700">
                Issue Certificate
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Certificates</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{certificates.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{certificates.filter(c => c.status === 'Issued').length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revoked</CardTitle>
            <XCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{certificates.filter(c => c.status === 'Revoked').length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <Clock className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {certificates.filter(c => {
                const thisMonth = new Date();
                thisMonth.setDate(1);
                return c.createdAt >= thisMonth;
              }).length}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="flex-1">
              <Label htmlFor="search">Search Certificates</Label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="search"
                  placeholder="Search by company, certificate number, or project..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="w-48">
              <Label htmlFor="status">Status</Label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="Draft">Draft</SelectItem>
                  <SelectItem value="Issued">Issued</SelectItem>
                  <SelectItem value="Revoked">Revoked</SelectItem>
                  <SelectItem value="Expired">Expired</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Certificates List */}
      <Card>
        <CardHeader>
          <CardTitle>Certificates ({filteredCertificates.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredCertificates.map((certificate) => (
              <div key={certificate.id} className="border rounded-lg p-4 hover:bg-gray-50">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold">{certificate.certificateNumber}</h3>
                      {getStatusBadge(certificate.status)}
                    </div>
                    <p className="text-sm text-gray-600 mb-1">
                      <strong>Company:</strong> {certificate.companyName}
                    </p>
                    <p className="text-sm text-gray-600 mb-1">
                      <strong>Project:</strong> {certificate.projectTitle}
                    </p>
                    <p className="text-sm text-gray-600 mb-1">
                      <strong>Value:</strong> {certificate.currency} {new Intl.NumberFormat().format(parseFloat(certificate.projectValue))}
                    </p>
                    <p className="text-sm text-gray-600">
                      <strong>Valid Until:</strong> {format(certificate.validUntil, "PPP")}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSelectedCertificate(certificate);
                        setShowPreviewDialog(true);
                      }}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      Preview
                    </Button>
                    {certificate.status === 'Issued' && (
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleRevokeCertificate(certificate.id)}
                      >
                        <AlertTriangle className="w-4 h-4 mr-1" />
                        Revoke
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {filteredCertificates.length === 0 && (
              <div className="text-center py-12">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No certificates found matching your criteria</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Preview Dialog */}
      <Dialog open={showPreviewDialog} onOpenChange={setShowPreviewDialog}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="no-print">
            <DialogTitle>Certificate Preview</DialogTitle>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setShowPreviewDialog(false)}>
                Close
              </Button>
              <Button onClick={handleDownloadPDF}>
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
            </div>
          </DialogHeader>
          {selectedCertificate && (
            <CertificateTemplate certificate={selectedCertificate} preview={true} />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default NOCManagement;
