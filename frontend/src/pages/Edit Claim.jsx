import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const FormSection = ({ title, children }) => (
  <div className="glass-card rounded-2xl border border-white/10 shadow-lg p-6 mb-6">
    <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>
    {children}
  </div>
);

const StatusBadge = ({ status }) => {
  const statusConfig = {
    pending: { color: 'bg-yellow-500/20 text-yellow-400', icon: 'Clock' },
    approved: { color: 'bg-green-500/20 text-green-400', icon: 'CheckCircle' },
    rejected: { color: 'bg-red-500/20 text-red-400', icon: 'XCircle' },
    under_review: { color: 'bg-blue-500/20 text-blue-400', icon: 'AlertCircle' }
  };
  
  const config = statusConfig[status] || statusConfig.pending;
  
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${config.color}`}>
      <Icon name={config.icon} className="w-4 h-4 mr-2" />
      {status.replace('_', ' ')}
    </span>
  );
};

const ChangeHistoryItem = ({ change, isLatest }) => (
  <div className={`relative pl-8 pb-6 ${!isLatest ? 'border-l border-white/20' : ''}`}>
    <div className="absolute -left-2 top-1 w-4 h-4 bg-indigo-600 rounded-full" />
    <div className="glass-card rounded-xl border border-white/10 p-4">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          <img
            src={`https://images.unsplash.com/photo-${change.avatarId}?w=32&h=32&fit=crop&auto=format`}
            alt={change.user}
            className="w-6 h-6 rounded-full object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/32x32/1a1a2e/eaeaea?text=U';
            }}
          />
          <span className="text-sm font-medium text-white">{change.user}</span>
        </div>
        <span className="text-xs text-slate-400">{change.timestamp}</span>
      </div>
      <p className="text-sm text-slate-300 mb-2">{change.description}</p>
      {change.details && (
        <div className="text-xs text-slate-400 bg-white/5 p-2 rounded">
          {change.details}
        </div>
      )}
    </div>
  </div>
);

const DocumentCard = ({ doc, onRemove, onDownload }) => (
  <div className="glass-card rounded-xl border border-white/10 p-4">
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-indigo-600/20 rounded-lg">
          <Icon name="FileText" className="w-5 h-5 text-indigo-400" />
        </div>
        <div>
          <p className="text-sm font-medium text-white">{doc.name}</p>
          <p className="text-xs text-slate-400">{doc.type} • {doc.size} • {doc.uploadDate}</p>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <button
          onClick={() => onDownload(doc)}
          className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
        >
          <Icon name="Download" className="w-4 h-4" />
        </button>
        <button
          onClick={() => onRemove(doc.id)}
          className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
        >
          <Icon name="Trash2" className="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>
);

const FileUploadArea = ({ onFileAdd }) => (
  <label className="block">
    <div className="glass-card rounded-xl border-2 border-dashed border-white/20 hover:border-indigo-500/50 transition-colors p-6 text-center cursor-pointer">
      <Icon name="UploadCloud" className="w-8 h-8 text-slate-400 mx-auto mb-2" />
      <p className="text-white font-medium mb-1">Add new documents</p>
      <p className="text-slate-400 text-xs">Click to upload or drag & drop</p>
      <input
        type="file"
        multiple
        onChange={(e) => {
          if (e.target.files) {
            Array.from(e.target.files).forEach(file => onFileAdd(file));
          }
        }}
        className="hidden"
        accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.zip"
      />
    </div>
  </label>
);

export default function EditClaim() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [claim, setClaim] = useState(null);
  const [formData, setFormData] = useState({});
  const [originalData, setOriginalData] = useState({});
  const [documents, setDocuments] = useState([]);
  const [changeHistory, setChangeHistory] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [activeTab, setActiveTab] = useState('edit');
  const [statusComment, setStatusComment] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  const mockClaim = {
    id: id || 'CLM-2024-001',
    supplier: 'Acme Corporation',
    status: 'under_review',
    incidentDate: '2024-01-15',
    discoveryDate: '2024-01-18',
    location: 'New York, NY - Warehouse District',
    description: 'Water damage to inventory due to burst pipe in main storage facility during overnight hours. Approximately 2,500 units affected.',
    claimAmount: 45000,
    spentAmount: 42000,
    deductible: 5000,
    coverage: 'Property Damage - Comprehensive',
    policyNumber: 'POL-2024-ACME-001',
    adjuster: 'Sarah Johnson',
    contact: 'sarah.johnson@insurance.com',
    supplierId: 'SUP-001',
    contractId: 'CNT-2024-001',
    cause: 'equipment_failure',
    claimType: 'property_damage',
    coverageType: 'comprehensive',
    currency: 'USD',
    emergencyContact: '+1 (555) 123-4567',
    witnesses: 'John Smith, Emily Davis',
    additionalNotes: 'Urgent repair needed to prevent further damage'
  };

  const mockSuppliers = [
    {
      id: 'SUP-001',
      name: 'Acme Corporation',
      location: 'New York, NY',
      contact: '+1 (555) 123-4567',
      email: 'contact@acme.com',
      contractId: 'CNT-2024-001'
    },
    {
      id: 'SUP-002',
      name: 'Global Industries',
      location: 'Los Angeles, CA',
      contact: '+1 (555) 987-6543',
      email: 'info@globalind.com',
      contractId: 'CNT-2024-002'
    },
    {
      id: 'SUP-003',
      name: 'Tech Solutions Ltd',
      location: 'Chicago, IL',
      contact: '+1 (555) 456-7890',
      email: 'support@techsol.com',
      contractId: 'CNT-2024-003'
    }
  ];

  const mockDocuments = [
    {
      id: 'doc-1',
      name: 'Incident Report.pdf',
      type: 'PDF',
      size: '2.3 MB',
      uploadDate: '2024-01-18'
    },
    {
      id: 'doc-2',
      name: 'Damage Assessment.xlsx',
      type: 'Excel',
      size: '1.1 MB',
      uploadDate: '2024-01-19'
    },
    {
      id: 'doc-3',
      name: 'Photos - Warehouse Damage.zip',
      type: 'ZIP',
      size: '15.7 MB',
      uploadDate: '2024-01-20'
    }
  ];

  const mockChangeHistory = [
    {
      id: '1',
      user: 'Sarah Johnson',
      avatarId: '1494790108377-be9c29b29330',
      timestamp: '2 hours ago',
      description: 'Updated claim amount from $42,000 to $45,000',
      details: 'Reason: Additional damage discovered during inspection'
    },
    {
      id: '2',
      user: 'Mike Chen',
      avatarId: '1507003211169-0a1dd7228f2d',
      timestamp: '1 day ago',
      description: 'Added new document: Repair Estimates.pdf',
      details: 'File size: 856 KB'
    },
    {
      id: '3',
      user: 'Emily Davis',
      avatarId: '1438761681033-6461ffad8d80',
      timestamp: '3 days ago',
      description: 'Changed status from "pending" to "under_review"',
      details: 'Comment: Initial review completed, moving to detailed assessment'
    }
  ];

  useEffect(() => {
    // TODO: connect API endpoint /api/claims/:id
    // TODO: connect API endpoint /api/suppliers
    setClaim(mockClaim);
    setFormData(mockClaim);
    setOriginalData(mockClaim);
    setDocuments(mockDocuments);
    setChangeHistory(mockChangeHistory);
    setSuppliers(mockSuppliers);
  }, [id]);

  useEffect(() => {
    const changed = JSON.stringify(formData) !== JSON.stringify(originalData);
    setHasChanges(changed);
  }, [formData, originalData]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    // TODO: connect API endpoint /api/claims/:id
    console.log('Saving changes:', formData);
    
    // Simulate API call
    setTimeout(() => {
      setOriginalData(formData);
      setIsSaving(false);
      
      // Add to change history
      const newChange = {
        id: Date.now().toString(),
        user: 'Current User',
        avatarId: '1494790108377-be9c29b29330',
        timestamp: 'Just now',
        description: 'Updated claim information',
        details: 'Multiple fields modified'
      };
      setChangeHistory(prev => [newChange, ...prev]);
    }, 1500);
  };

  const handleStatusUpdate = (newStatus) => {
    if (!statusComment.trim()) {
      alert('Please add a comment for the status change');
      return;
    }
    
    // TODO: connect API endpoint /api/claims/:id
    setFormData(prev => ({ ...prev, status: newStatus }));
    
    const newChange = {
      id: Date.now().toString(),
      user: 'Current User',
      avatarId: '1494790108377-be9c29b29330',
      timestamp: 'Just now',
      description: `Changed status from "${claim.status}" to "${newStatus}"`,
      details: `Comment: ${statusComment}`
    };
    setChangeHistory(prev => [newChange, ...prev]);
    setStatusComment('');
  };

  const handleDocumentUpload = (event) => {
    const files = Array.from(event.target.files);
    files.forEach(file => {
      const newDoc = {
        id: Date.now().toString() + Math.random(),
        name: file.name,
        type: file.name.split('.').pop().toUpperCase(),
        size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
        uploadDate: new Date().toISOString().split('T')[0]
      };
      setDocuments(prev => [...prev, newDoc]);
      
      const newChange = {
        id: Date.now().toString(),
        user: 'Current User',
        avatarId: '1494790108377-be9c29b29330',
        timestamp: 'Just now',
        description: `Added new document: ${file.name}`,
        details: `File size: ${newDoc.size}`
      };
      setChangeHistory(prev => [newChange, ...prev]);
    });
  };

  const handleDocumentRemove = (docId) => {
    const doc = documents.find(d => d.id === docId);
    if (doc) {
      setDocuments(prev => prev.filter(d => d.id !== docId));
      
      const newChange = {
        id: Date.now().toString(),
        user: 'Current User',
        avatarId: '1494790108377-be9c29b29330',
        timestamp: 'Just now',
        description: `Removed document: ${doc.name}`,
        details: 'Document permanently deleted'
      };
      setChangeHistory(prev => [newChange, ...prev]);
    }
  };

  const handleDocumentDownload = (doc) => {
    // TODO: implement document download
    console.log('Downloading document:', doc.name);
  };

  if (!claim) {
    return (
      <div className="min-h-screen bg-[#050506] text-white flex items-center justify-center">
        <div className="text-center">
          <Icon name="Loader2" className="w-8 h-8 animate-spin mx-auto mb-4 text-indigo-400" />
          <p className="text-slate-400">Loading claim details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-2">Edit Claim</h1>
            <p className="text-slate-400">#{claim.id} • {claim.supplier}</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            <StatusBadge status={formData.status || claim.status} />
            <button
              onClick={() => navigate(`/claims/${id}`)}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-2xl text-slate-300 hover:text-white transition-all border border-white/10 flex items-center space-x-2"
            >
              <Icon name="Eye" className="w-4 h-4" />
              <span>View</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center space-x-1 mb-8 overflow-x-auto">
          {[
            { id: 'edit', label: 'Edit Claim', icon: 'Edit' },
            { id: 'history', label: 'Change History', icon: 'History' },
            { id: 'documents', label: 'Documents', icon: 'Folder' },
            { id: 'status', label: 'Update Status', icon: 'AlertCircle' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-2xl text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'
              }`}
            >
              <Icon name={tab.icon} className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab === 'edit' && (
          <div className="max-w-4xl mx-auto">
            {/* Save Indicator */}
            {hasChanges && (
              <div className="glass-card rounded-xl border border-yellow-500/20 bg-yellow-500/10 p-4 mb-6">
                <div className="flex items-center space-x-2">
                  <Icon name="AlertTriangle" className="w-5 h-5 text-yellow-400" />
                  <span className="text-yellow-400 text-sm font-medium">You have unsaved changes</span>
                </div>
              </div>
            )}

            <FormSection title="Basic Information">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Claim Type</label>
                  <select
                    value={formData.claimType || ''}
                    onChange={(e) => handleInputChange('claimType', e.target.value)}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="">Select claim type</option>
                    <option value="property_damage">Property Damage</option>
                    <option value="theft">Theft</option>
                    <option value="liability">Liability</option>
                    <option value="business_interruption">Business Interruption</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Policy Number</label>
                  <input
                    type="text"
                    value={formData.policyNumber || ''}
                    onChange={(e) => handleInputChange('policyNumber', e.target.value)}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Contract ID</label>
                  <input
                    type="text"
                    value={formData.contractId || ''}
                    onChange={(e) => handleInputChange('contractId', e.target.value)}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Coverage Type</label>
                  <select
                    value={formData.coverageType || ''}
                    onChange={(e) => handleInputChange('coverageType', e.target.value)}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="">Select coverage type</option>
                    <option value="comprehensive">Comprehensive</option>
                    <option value="basic">Basic</option>
                    <option value="premium">Premium</option>
                    <option value="limited">Limited</option>
                  </select>
                </div>
              </div>
            </FormSection>

            <FormSection title="Incident Details">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Incident Date</label>
                  <input
                    type="date"
                    value={formData.incidentDate || ''}
                    onChange={(e) => handleInputChange('incidentDate', e.target.value)}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Discovery Date</label>
                  <input
                    type="date"
                    value={formData.discoveryDate || ''}
                    onChange={(e) => handleInputChange('discoveryDate', e.target.value)}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-300 mb-2">Location</label>
                  <input
                    type="text"
                    value={formData.location || ''}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
                  <textarea
                    value={formData.description || ''}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    rows={4}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                  />
                </div>
              </div>
            </FormSection>

            <FormSection title="Financial Information">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Claim Amount</label>
                  <input
                    type="number"
                    value={formData.claimAmount || ''}
                    onChange={(e) => handleInputChange('claimAmount', e.target.value)}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Spent Amount</label>
                  <input
                    type="number"
                    value={formData.spentAmount || ''}
                    onChange={(e) => handleInputChange('spentAmount', e.target.value)}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Deductible</label>
                  <input
                    type="number"
                    value={formData.deductible || ''}
                    onChange={(e) => handleInputChange('deductible', e.target.value)}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Currency</label>
                  <select
                    value={formData.currency || 'USD'}
                    onChange={(e) => handleInputChange('currency', e.target.value)}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="USD">USD - US Dollar</option>
                    <option value="EUR">EUR - Euro</option>
                    <option value="GBP">GBP - British Pound</option>
                    <option value="CAD">CAD - Canadian Dollar</option>
                  </select>
                </div>
              </div>
            </FormSection>

            {/* Save Button */}
            <div className="flex items-center justify-end space-x-4">
              <button
                onClick={() => navigate(`/claims/${id}`)}
                className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-2xl text-slate-300 hover:text-white transition-all border border-white/10"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!hasChanges || isSaving}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-white/10 disabled:text-slate-500 rounded-2xl text-white transition-all flex items-center space-x-2"
              >
                {isSaving ? (
                  <>
                    <Icon name="Loader2" className="w-4 h-4 animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Icon name="Save" className="w-4 h-4" />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="max-w-3xl mx-auto">
            <FormSection title="Change History">
              <div className="space-y-4">
                {changeHistory.map((change, index) => (
                  <ChangeHistoryItem
                    key={change.id}
                    change={change}
                    isLatest={index === 0}
                  />
                ))}
              </div>
            </FormSection>
          </div>
        )}

        {activeTab === 'documents' && (
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Documents</h2>
              <label className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-2xl text-white cursor-pointer transition-all flex items-center space-x-2">
                <Icon name="Upload" className="w-4 h-4" />
                <span>Upload Document</span>
                <input
                  type="file"
                  multiple
                  onChange={handleDocumentUpload}
                  className="hidden"
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.zip"
                />
              </label>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {documents.map((doc) => (
                <DocumentCard
                  key={doc.id}
                  doc={doc}
                  onRemove={handleDocumentRemove}
                  onDownload={handleDocumentDownload}
                />
              ))}
            </div>
            
            <FileUploadArea onFileAdd={(file) => {
              const newDoc = {
                id: Date.now().toString(),
                name: file.name,
                type: file.name.split('.').pop().toUpperCase(),
                size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
                uploadDate: new Date().toISOString().split('T')[0]
              };
              setDocuments(prev => [...prev, newDoc]);
            }} />
          </div>
        )}

        {activeTab === 'status' && (
          <div className="max-w-2xl mx-auto">
            <FormSection title="Update Status">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Current Status</label>
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                    <StatusBadge status={formData.status || claim.status} />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">New Status</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {['pending', 'under_review', 'approved', 'rejected'].map((status) => (
                      <button
                        key={status}
                        onClick={() => handleStatusUpdate(status)}
                        disabled={status === (formData.status || claim.status)}
                        className={`p-3 rounded-xl text-sm font-medium transition-all border ${
                          status === (formData.status || claim.status)
                            ? 'bg-white/10 text-slate-400 border-white/20 cursor-not-allowed'
                            : status === 'approved'
                            ? 'bg-green-600/20 text-green-400 border-green-500/30 hover:bg-green-600/30'
                            : status === 'rejected'
                            ? 'bg-red-600/20 text-red-400 border-red-500/30 hover:bg-red-600/30'
                            : status === 'under_review'
                            ? 'bg-blue-600/20 text-blue-400 border-blue-500/30 hover:bg-blue-600/30'
                            : 'bg-yellow-600/20 text-yellow-400 border-yellow-500/30 hover:bg-yellow-600/30'
                        }`}
                      >
                        {status.replace('_', ' ')}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Comment</label>
                  <textarea
                    value={statusComment}
                    onChange={(e) => setStatusComment(e.target.value)}
                    placeholder="Add a comment explaining the status change..."
                    rows={3}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                  />
                </div>
              </div>
            </FormSection>
          </div>
        )}
      </div>

      {/* Animated Background Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000" />
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            transform: scale(1) translate(0, 0);
          }
          33% {
            transform: scale(1.1) translate(30px, -30px);
          }
          66% {
            transform: scale(0.9) translate(-20px, 20px);
          }
        }
        .animate-pulse {
          animation: pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .glass-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }
      `}</style>
    </div>
  );
}