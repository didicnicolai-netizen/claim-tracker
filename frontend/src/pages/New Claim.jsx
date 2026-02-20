import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const StepIndicator = ({ currentStep, totalSteps }) => (
  <div className="flex items-center justify-center space-x-4 mb-8">
    {Array.from({ length: totalSteps }, (_, index) => (
      <div key={index} className="flex items-center">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
            index + 1 === currentStep
              ? 'bg-indigo-600 text-white shadow-lg'
              : index + 1 < currentStep
              ? 'bg-green-600 text-white'
              : 'bg-white/10 text-slate-400 border border-white/20'
          }`}
        >
          {index + 1 < currentStep ? (
            <Icon name="Check" className="w-5 h-5" />
          ) : (
            index + 1
          )}
        </div>
        {index < totalSteps - 1 && (
          <div
            className={`w-16 h-1 mx-2 transition-all ${
              index + 1 < currentStep ? 'bg-green-600' : 'bg-white/20'
            }`}
          />
        )}
      </div>
    ))}
  </div>
);

const FormSection = ({ title, children }) => (
  <div className="glass-card rounded-2xl border border-white/10 shadow-lg p-6 mb-6">
    <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>
    {children}
  </div>
);

const FileUploadArea = ({ files, onFileAdd, onFileRemove, accept = "*" }) => (
  <div className="space-y-4">
    <label className="block">
      <div className="glass-card rounded-xl border-2 border-dashed border-white/20 hover:border-indigo-500/50 transition-colors p-8 text-center cursor-pointer">
        <Icon name="UploadCloud" className="w-12 h-12 text-slate-400 mx-auto mb-4" />
        <p className="text-white font-medium mb-2">Drop files here or click to upload</p>
        <p className="text-slate-400 text-sm">Supported formats: PDF, DOC, DOCX, XLS, XLSX, JPG, PNG, ZIP</p>
        <input
          type="file"
          multiple
          onChange={(e) => {
            if (e.target.files) {
              Array.from(e.target.files).forEach(file => onFileAdd(file));
            }
          }}
          className="hidden"
          accept={accept}
        />
      </div>
    </label>
    
    {files.length > 0 && (
      <div className="space-y-2">
        {files.map((file, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="File" className="w-5 h-5 text-indigo-400" />
              <div>
                <p className="text-sm font-medium text-white">{file.name}</p>
                <p className="text-xs text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
            </div>
            <button
              onClick={() => onFileRemove(index)}
              className="p-1 text-slate-400 hover:text-red-400 transition-colors"
            >
              <Icon name="X" className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    )}
  </div>
);

const SupplierCard = ({ supplier, selected, onSelect }) => (
  <div
    onClick={() => onSelect(supplier.id)}
    className={`glass-card rounded-xl border cursor-pointer transition-all p-4 ${
      selected
        ? 'border-indigo-500 shadow-lg shadow-indigo-500/20'
        : 'border-white/10 hover:border-white/30'
    }`}
  >
    <div className="flex items-center justify-between mb-3">
      <h4 className="text-white font-medium">{supplier.name}</h4>
      {selected && <Icon name="CheckCircle" className="w-5 h-5 text-indigo-400" />}
    </div>
    <div className="space-y-2 text-sm">
      <div className="flex items-center space-x-2 text-slate-400">
        <Icon name="MapPin" className="w-4 h-4" />
        <span>{supplier.location}</span>
      </div>
      <div className="flex items-center space-x-2 text-slate-400">
        <Icon name="Phone" className="w-4 h-4" />
        <span>{supplier.contact}</span>
      </div>
      <div className="flex items-center space-x-2 text-slate-400">
        <Icon name="Mail" className="w-4 h-4" />
        <span>{supplier.email}</span>
      </div>
    </div>
    <div className="mt-3 pt-3 border-t border-white/10">
      <div className="flex items-center justify-between text-xs">
        <span className="text-slate-400">Contract ID</span>
        <span className="text-white">{supplier.contractId}</span>
      </div>
    </div>
  </div>
);

const ReviewItem = ({ label, value }) => (
  <div className="flex justify-between items-start py-3 border-b border-white/10 last:border-0">
    <span className="text-slate-400 text-sm">{label}</span>
    <span className="text-white text-sm text-right max-w-xs">{value}</span>
  </div>
);

export default function NewClaim() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState('');
  
  const [formData, setFormData] = useState({
    // Basic Information
    claimType: '',
    policyNumber: '',
    contractId: '',
    
    // Incident Details
    incidentDate: '',
    discoveryDate: '',
    location: '',
    incidentDescription: '',
    cause: '',
    
    // Financial Details
    estimatedAmount: '',
    currency: 'USD',
    deductible: '',
    coverageType: '',
    
    // Supplier Selection
    supplierId: '',
    supplierContact: '',
    
    // Additional Info
    additionalNotes: '',
    emergencyContact: '',
    witnesses: ''
  });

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
    },
    {
      id: 'SUP-004',
      name: 'Mega Corp',
      location: 'Houston, TX',
      contact: '+1 (555) 321-0987',
      email: 'hello@megacorp.com',
      contractId: 'CNT-2024-004'
    }
  ];

  useEffect(() => {
    // TODO: connect API endpoint /api/suppliers
    setSuppliers(mockSuppliers);
  }, []);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileAdd = (file) => {
    setUploadedFiles(prev => [...prev, file]);
  };

  const handleFileRemove = (index) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSupplierSelect = (supplierId) => {
    setSelectedSupplier(supplierId);
    handleInputChange('supplierId', supplierId);
    const supplier = suppliers.find(s => s.id === supplierId);
    if (supplier) {
      handleInputChange('supplierContact', supplier.contact);
    }
  };

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    // TODO: connect API endpoint /api/claims
    console.log('Submitting claim:', formData);
    console.log('Uploaded files:', uploadedFiles);
    navigate('/claims');
  };

  const steps = [
    { id: 1, title: 'Basic Information' },
    { id: 2, title: 'Incident Details' },
    { id: 3, title: 'Financial Details' },
    { id: 4, title: 'Supplier & Documents' },
    { id: 5, title: 'Review & Submit' }
  ];

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">New Claim</h1>
          <p className="text-slate-400">Submit a new insurance claim</p>
        </div>

        {/* Step Indicator */}
        <StepIndicator currentStep={currentStep} totalSteps={5} />

        {/* Form Content */}
        <div className="max-w-4xl mx-auto">
          {currentStep === 1 && (
            <div>
              <FormSection title="Basic Information">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Claim Type</label>
                    <select
                      value={formData.claimType}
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
                      value={formData.policyNumber}
                      onChange={(e) => handleInputChange('policyNumber', e.target.value)}
                      placeholder="Enter policy number"
                      className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Contract ID</label>
                    <input
                      type="text"
                      value={formData.contractId}
                      onChange={(e) => handleInputChange('contractId', e.target.value)}
                      placeholder="Enter contract ID"
                      className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Coverage Type</label>
                    <select
                      value={formData.coverageType}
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
            </div>
          )}

          {currentStep === 2 && (
            <div>
              <FormSection title="Incident Details">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Incident Date</label>
                    <input
                      type="date"
                      value={formData.incidentDate}
                      onChange={(e) => handleInputChange('incidentDate', e.target.value)}
                      className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Discovery Date</label>
                    <input
                      type="date"
                      value={formData.discoveryDate}
                      onChange={(e) => handleInputChange('discoveryDate', e.target.value)}
                      className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-300 mb-2">Location</label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                      placeholder="Enter incident location"
                      className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-300 mb-2">Cause of Incident</label>
                    <select
                      value={formData.cause}
                      onChange={(e) => handleInputChange('cause', e.target.value)}
                      className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="">Select cause</option>
                      <option value="natural_disaster">Natural Disaster</option>
                      <option value="accident">Accident</option>
                      <option value="theft">Theft</option>
                      <option value="vandalism">Vandalism</option>
                      <option value="equipment_failure">Equipment Failure</option>
                      <option value="human_error">Human Error</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-300 mb-2">Incident Description</label>
                    <textarea
                      value={formData.incidentDescription}
                      onChange={(e) => handleInputChange('incidentDescription', e.target.value)}
                      placeholder="Describe the incident in detail"
                      rows={4}
                      className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                    />
                  </div>
                </div>
              </FormSection>
            </div>
          )}

          {currentStep === 3 && (
            <div>
              <FormSection title="Financial Details">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Estimated Claim Amount</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400">$</span>
                      <input
                        type="number"
                        value={formData.estimatedAmount}
                        onChange={(e) => handleInputChange('estimatedAmount', e.target.value)}
                        placeholder="0.00"
                        className="w-full pl-8 pr-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Currency</label>
                    <select
                      value={formData.currency}
                      onChange={(e) => handleInputChange('currency', e.target.value)}
                      className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="USD">USD - US Dollar</option>
                      <option value="EUR">EUR - Euro</option>
                      <option value="GBP">GBP - British Pound</option>
                      <option value="CAD">CAD - Canadian Dollar</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Deductible Amount</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400">$</span>
                      <input
                        type="number"
                        value={formData.deductible}
                        onChange={(e) => handleInputChange('deductible', e.target.value)}
                        placeholder="0.00"
                        className="w-full pl-8 pr-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Emergency Contact</label>
                    <input
                      type="text"
                      value={formData.emergencyContact}
                      onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
                      placeholder="Emergency contact information"
                      className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-300 mb-2">Witnesses</label>
                    <textarea
                      value={formData.witnesses}
                      onChange={(e) => handleInputChange('witnesses', e.target.value)}
                      placeholder="List any witnesses to the incident"
                      rows={3}
                      className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                    />
                  </div>
                </div>
              </FormSection>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6">
              <FormSection title="Select Supplier">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {suppliers.map((supplier) => (
                    <SupplierCard
                      key={supplier.id}
                      supplier={supplier}
                      selected={selectedSupplier === supplier.id}
                      onSelect={handleSupplierSelect}
                    />
                  ))}
                </div>
              </FormSection>
              
              <FormSection title="Upload Documents">
                <FileUploadArea
                  files={uploadedFiles}
                  onFileAdd={handleFileAdd}
                  onFileRemove={handleFileRemove}
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.zip"
                />
              </FormSection>
            </div>
          )}

          {currentStep === 5 && (
            <div className="space-y-6">
              <FormSection title="Review Claim Information">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="text-white font-medium mb-2">Basic Information</h4>
                    <ReviewItem label="Claim Type" value={formData.claimType || 'Not specified'} />
                    <ReviewItem label="Policy Number" value={formData.policyNumber || 'Not specified'} />
                    <ReviewItem label="Contract ID" value={formData.contractId || 'Not specified'} />
                    <ReviewItem label="Coverage Type" value={formData.coverageType || 'Not specified'} />
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-white font-medium mb-2">Incident Details</h4>
                    <ReviewItem label="Incident Date" value={formData.incidentDate || 'Not specified'} />
                    <ReviewItem label="Discovery Date" value={formData.discoveryDate || 'Not specified'} />
                    <ReviewItem label="Location" value={formData.location || 'Not specified'} />
                    <ReviewItem label="Cause" value={formData.cause || 'Not specified'} />
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-white font-medium mb-2">Financial Details</h4>
                    <ReviewItem label="Estimated Amount" value={`$${formData.estimatedAmount || '0'}`} />
                    <ReviewItem label="Currency" value={formData.currency} />
                    <ReviewItem label="Deductible" value={`$${formData.deductible || '0'}`} />
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-white font-medium mb-2">Supplier & Documents</h4>
                    <ReviewItem label="Selected Supplier" value={suppliers.find(s => s.id === selectedSupplier)?.name || 'Not selected'} />
                    <ReviewItem label="Uploaded Documents" value={`${uploadedFiles.length} file(s)`} />
                  </div>
                </div>
                <div className="mt-6">
                  <h4 className="text-white font-medium mb-2">Incident Description</h4>
                  <p className="text-slate-300 text-sm bg-white/5 p-4 rounded-lg">
                    {formData.incidentDescription || 'No description provided'}
                  </p>
                </div>
              </FormSection>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 disabled:bg-white/5 disabled:text-slate-500 rounded-2xl text-white transition-all flex items-center space-x-2 border border-white/10"
            >
              <Icon name="ChevronLeft" className="w-4 h-4" />
              <span>Previous</span>
            </button>
            
            <div className="text-sm text-slate-400">
              Step {currentStep} of {steps.length}
            </div>
            
            {currentStep < 5 ? (
              <button
                onClick={handleNext}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-2xl text-white transition-all flex items-center space-x-2"
              >
                <span>Next</span>
                <Icon name="ChevronRight" className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-2xl text-white transition-all flex items-center space-x-2"
              >
                <Icon name="Check" className="w-4 h-4" />
                <span>Submit Claim</span>
              </button>
            )}
          </div>
        </div>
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