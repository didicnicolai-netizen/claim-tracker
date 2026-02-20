import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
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
    active: { color: 'bg-green-500/20 text-green-400 border-green-500/30', icon: 'CheckCircle' },
    pending: { color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30', icon: 'Clock' },
    expired: { color: 'bg-red-500/20 text-red-400 border-red-500/30', icon: 'XCircle' },
    terminated: { color: 'bg-slate-500/20 text-slate-400 border-slate-500/30', icon: 'Ban' }
  };
  
  const config = statusConfig[status] || statusConfig.pending;
  
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${config.color}`}>
      <Icon name={config.icon} className="w-4 h-4 mr-2" />
      {status}
    </span>
  );
};

const ClaimRow = ({ claim }) => {
  const statusColors = {
    pending: 'bg-yellow-500/20 text-yellow-400',
    approved: 'bg-green-500/20 text-green-400',
    rejected: 'bg-red-500/20 text-red-400',
    under_review: 'bg-blue-500/20 text-blue-400'
  };

  return (
    <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
        <Link to={`/claims/${claim.id}`} className="text-indigo-400 hover:text-indigo-300">
          #{claim.id}
        </Link>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">
        {claim.incidentDate}
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusColors[claim.status]}`}>
          {claim.status.replace('_', ' ')}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
        ${claim.amount.toLocaleString()}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">
        {claim.location}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">
        {claim.incidentType}
      </td>
    </tr>
  );
};

const AmendmentCard = ({ amendment }) => (
  <div className="glass-card rounded-xl border border-white/10 p-4 mb-4">
    <div className="flex items-start justify-between mb-3">
      <div>
        <h4 className="text-white font-medium">{amendment.title}</h4>
        <p className="text-slate-400 text-sm">{amendment.date}</p>
      </div>
      <span className="px-2 py-1 bg-indigo-600/20 text-indigo-400 rounded text-xs font-medium">
        Amendment {amendment.version}
      </span>
    </div>
    <p className="text-slate-300 text-sm mb-3">{amendment.description}</p>
    <div className="flex items-center space-x-4 text-xs text-slate-400">
      <span>By: {amendment.author}</span>
      <span>•</span>
      <span>Status: {amendment.status}</span>
    </div>
  </div>
);

export default function ContractDetail() {
  const { id } = useParams();
  const [contract, setContract] = useState(null);
  const [supplier, setSupplier] = useState(null);
  const [linkedClaims, setLinkedClaims] = useState([]);
  const [amendments, setAmendments] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');

  const mockContract = {
    id: id || 'CNT-2024-001',
    contractId: 'CNT-2024-001',
    supplierId: 'SUP-001',
    supplierName: 'Acme Corporation',
    title: 'Comprehensive Insurance Coverage Agreement',
    value: 2500000,
    currency: 'USD',
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    status: 'active',
    type: 'Comprehensive Coverage',
    deductible: 5000,
    coverageLimit: 5000000,
    paymentTerms: 'Quarterly in advance',
    renewalNotice: '90 days',
    terminationClause: '30 days written notice',
    governingLaw: 'New York State',
    jurisdiction: 'New York',
    claimsCount: 12,
    totalClaimsValue: 485000,
    averageClaimValue: 40417,
    lastClaimDate: '2024-02-15',
    riskScore: 'Low',
    complianceStatus: 'Compliant',
    underwriter: 'Sarah Johnson',
    broker: 'Global Insurance Brokers Ltd.',
    policyNumber: 'POL-ACME-2024-001',
    specialConditions: 'Business interruption coverage included up to $1M',
    exclusions: 'Standard wear and tear, gradual deterioration, intentional damage',
    notes: 'Long-term client with excellent payment history'
  };

  const mockSupplier = {
    id: 'SUP-001',
    name: 'Acme Corporation',
    type: 'Manufacturing',
    industry: 'Industrial Equipment',
    size: 'Large Enterprise',
    location: 'New York, NY',
    address: '123 Business Ave, New York, NY 10001',
    contactPerson: 'John Smith',
    contactEmail: 'john.smith@acme.com',
    contactPhone: '+1 (555) 123-4567',
    website: 'www.acme.com',
    taxId: '12-3456789',
    registrationNumber: 'NY-123456',
    yearEstablished: 1985,
    annualRevenue: 50000000,
    employeeCount: 2500,
    riskRating: 'A+',
    creditRating: 'AAA',
    complianceScore: 98,
    lastAuditDate: '2024-01-15',
    nextAuditDate: '2025-01-15'
  };

  const mockClaims = [
    {
      id: 'CLM-2024-001',
      incidentDate: '2024-01-15',
      status: 'approved',
      amount: 45000,
      location: 'New York, NY',
      incidentType: 'Property Damage'
    },
    {
      id: 'CLM-2024-002',
      incidentDate: '2024-01-20',
      status: 'under_review',
      amount: 32000,
      location: 'New York, NY',
      incidentType: 'Equipment Failure'
    },
    {
      id: 'CLM-2024-003',
      incidentDate: '2024-01-25',
      status: 'pending',
      amount: 18000,
      location: 'New York, NY',
      incidentType: 'Theft'
    },
    {
      id: 'CLM-2024-004',
      incidentDate: '2024-02-01',
      status: 'approved',
      amount: 75000,
      location: 'New York, NY',
      incidentType: 'Business Interruption'
    },
    {
      id: 'CLM-2024-005',
      incidentDate: '2024-02-05',
      status: 'rejected',
      amount: 12000,
      location: 'New York, NY',
      incidentType: 'Gradual Deterioration'
    }
  ];

  const mockAmendments = [
    {
      id: '1',
      version: '1.1',
      title: 'Coverage Limit Increase',
      description: 'Increased coverage limit from $3M to $5M due to business expansion',
      date: '2024-03-01',
      author: 'Sarah Johnson',
      status: 'Approved'
    },
    {
      id: '2',
      version: '1.0',
      title: 'Initial Contract',
      description: 'Original contract terms and conditions',
      date: '2024-01-01',
      author: 'John Smith',
      status: 'Active'
    }
  ];

  useEffect(() => {
    // TODO: connect API endpoint /api/contracts/:id
    // TODO: connect API endpoint /api/suppliers/:id
    setContract(mockContract);
    setSupplier(mockSupplier);
    setLinkedClaims(mockClaims);
    setAmendments(mockAmendments);
  }, [id]);

  if (!contract || !supplier) {
    return (
      <div className="min-h-screen bg-[#050506] text-white flex items-center justify-center">
        <div className="text-center">
          <Icon name="Loader2" className="w-8 h-8 animate-spin mx-auto mb-4 text-indigo-400" />
          <p className="text-slate-400">Loading contract details...</p>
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
            <h1 className="text-4xl md:text-5xl font-bold mb-2">Contract Details</h1>
            <p className="text-slate-400">{contract.contractId} • {contract.supplierName}</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            <StatusBadge status={contract.status} />
            <button className="p-2 bg-white/10 hover:bg-white/10 border border-white/10 rounded-lg text-slate-300 hover:text-white transition-colors">
              <Icon name="Download" className="w-5 h-5" />
            </button>
            <button className="p-2 bg-white/10 hover:bg-white/10 border border-white/10 rounded-lg text-slate-300 hover:text-white transition-colors">
              <Icon name="Share2" className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center space-x-1 mb-8 overflow-x-auto">
          {[
            { id: 'overview', label: 'Overview', icon: 'FileText' },
            { id: 'terms', label: 'Terms & Conditions', icon: 'Scale' },
            { id: 'claims', label: 'Linked Claims', icon: 'FilePlus' },
            { id: 'supplier', label: 'Supplier Details', icon: 'Building' },
            { id: 'amendments', label: 'Amendments', icon: 'History' }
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
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <FormSection title="Contract Information">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Contract Title</label>
                    <p className="text-white">{contract.title}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Contract Type</label>
                    <p className="text-white">{contract.type}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Start Date</label>
                    <p className="text-white">{contract.startDate}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">End Date</label>
                    <p className="text-white">{contract.endDate}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Underwriter</label>
                    <p className="text-white">{contract.underwriter}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Broker</label>
                    <p className="text-white">{contract.broker}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Policy Number</label>
                    <p className="text-white">{contract.policyNumber}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Risk Score</label>
                    <p className="text-green-400">{contract.riskScore}</p>
                  </div>
                </div>
              </FormSection>

              <FormSection title="Claims Summary">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white">{contract.claimsCount}</div>
                    <div className="text-sm text-slate-400">Total Claims</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white">${contract.totalClaimsValue?.toLocaleString()}</div>
                    <div className="text-sm text-slate-400">Total Claims Value</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white">${contract.averageClaimValue?.toLocaleString()}</div>
                    <div className="text-sm text-slate-400">Average Claim</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white">{contract.lastClaimDate}</div>
                    <div className="text-sm text-slate-400">Last Claim</div>
                  </div>
                </div>
              </FormSection>
            </div>

            <div className="space-y-6">
              <FormSection title="Financial Details">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Contract Value</span>
                    <span className="text-white font-medium">${contract.value?.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Deductible</span>
                    <span className="text-white">${contract.deductible?.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Coverage Limit</span>
                    <span className="text-white">${contract.coverageLimit?.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Payment Terms</span>
                    <span className="text-white">{contract.paymentTerms}</span>
                  </div>
                </div>
              </FormSection>

              <FormSection title="Compliance & Risk">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Compliance Status</span>
                    <span className="text-green-400 font-medium">{contract.complianceStatus}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Governing Law</span>
                    <span className="text-white">{contract.governingLaw}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Jurisdiction</span>
                    <span className="text-white">{contract.jurisdiction}</span>
                  </div>
                </div>
              </FormSection>
            </div>
          </div>
        )}

        {activeTab === 'terms' && (
          <div className="max-w-4xl mx-auto">
            <FormSection title="Coverage Terms">
              <div className="space-y-6">
                <div>
                  <h4 className="text-white font-medium mb-2">Special Conditions</h4>
                  <p className="text-slate-300">{contract.specialConditions}</p>
                </div>
                <div>
                  <h4 className="text-white font-medium mb-2">Exclusions</h4>
                  <p className="text-slate-300">{contract.exclusions}</p>
                </div>
                <div>
                  <h4 className="text-white font-medium mb-2">Renewal Notice Period</h4>
                  <p className="text-slate-300">{contract.renewalNotice}</p>
                </div>
                <div>
                  <h4 className="text-white font-medium mb-2">Termination Clause</h4>
                  <p className="text-slate-300">{contract.terminationClause}</p>
                </div>
              </div>
            </FormSection>

            <FormSection title="Key Terms & Conditions">
              <div className="space-y-4">
                <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <h5 className="text-white font-medium mb-2">Property Damage Coverage</h5>
                  <p className="text-slate-300 text-sm">Comprehensive coverage for all property damage including fire, theft, vandalism, and natural disasters up to the coverage limit.</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <h5 className="text-white font-medium mb-2">Business Interruption</h5>
                  <p className="text-slate-300 text-sm">Coverage for loss of income due to business interruption caused by covered perils, limited to $1,000,000 per occurrence.</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <h5 className="text-white font-medium mb-2">Liability Coverage</h5>
                  <p className="text-slate-300 text-sm">General liability coverage for third-party bodily injury and property damage claims arising from business operations.</p>
                </div>
              </div>
            </FormSection>
          </div>
        )}

        {activeTab === 'claims' && (
          <div className="max-w-6xl mx-auto">
            <FormSection title={`Linked Claims (${linkedClaims.length})`}>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-white/5">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Claim ID</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Incident Date</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Amount</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Location</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Type</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {linkedClaims.map((claim) => (
                      <ClaimRow key={claim.id} claim={claim} />
                    ))}
                  </tbody>
                </table>
              </div>
            </FormSection>
          </div>
        )}

        {activeTab === 'supplier' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <FormSection title="Company Information">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Company Name</label>
                    <p className="text-white">{supplier.name}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Industry</label>
                    <p className="text-white">{supplier.industry}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Company Size</label>
                    <p className="text-white">{supplier.size}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Year Established</label>
                    <p className="text-white">{supplier.yearEstablished}</p>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-400 mb-1">Address</label>
                    <p className="text-white">{supplier.address}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Website</label>
                    <a href={`https://${supplier.website}`} className="text-indigo-400 hover:text-indigo-300">
                      {supplier.website}
                    </a>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Tax ID</label>
                    <p className="text-white">{supplier.taxId}</p>
                  </div>
                </div>
              </FormSection>

              <FormSection title="Contact Information">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-indigo-600/20 rounded-lg">
                      <Icon name="User" className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{supplier.contactPerson}</p>
                      <p className="text-slate-400 text-sm">Primary Contact</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-indigo-600/20 rounded-lg">
                      <Icon name="Mail" className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                      <p className="text-white">{supplier.contactEmail}</p>
                      <p className="text-slate-400 text-sm">Email</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-indigo-600/20 rounded-lg">
                      <Icon name="Phone" className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                      <p className="text-white">{supplier.contactPhone}</p>
                      <p className="text-slate-400 text-sm">Phone</p>
                    </div>
                  </div>
                </div>
              </FormSection>
            </div>

            <div className="space-y-6">
              <FormSection title="Financial Metrics">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Annual Revenue</span>
                    <span className="text-white font-medium">${supplier.annualRevenue?.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Employee Count</span>
                    <span className="text-white">{supplier.employeeCount?.toLocaleString()}</span>
                  </div>
                </div>
              </FormSection>

              <FormSection title="Risk Assessment">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Risk Rating</span>
                    <span className="text-green-400 font-bold">{supplier.riskRating}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Credit Rating</span>
                    <span className="text-green-400 font-bold">{supplier.creditRating}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Compliance Score</span>
                    <span className="text-green-400 font-bold">{supplier.complianceScore}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Last Audit</span>
                    <span className="text-white">{supplier.lastAuditDate}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Next Audit</span>
                    <span className="text-white">{supplier.nextAuditDate}</span>
                  </div>
                </div>
              </FormSection>
            </div>
          </div>
        )}

        {activeTab === 'amendments' && (
          <div className="max-w-3xl mx-auto">
            <FormSection title="Contract Amendments">
              <div className="space-y-4">
                {amendments.map((amendment) => (
                  <AmendmentCard key={amendment.id} amendment={amendment} />
                ))}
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