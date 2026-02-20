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
        {claim.resolutionTime}
      </td>
    </tr>
  );
};

const ContractCard = ({ contract }) => (
  <div className="glass-card rounded-xl border border-white/10 p-4 mb-4">
    <div className="flex items-start justify-between mb-3">
      <div>
        <h4 className="text-white font-medium">{contract.contractId}</h4>
        <p className="text-slate-400 text-sm">{contract.startDate} - {contract.endDate}</p>
      </div>
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        contract.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
      }`}>
        {contract.status}
      </span>
    </div>
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-slate-400">Value</span>
        <span className="text-white">${contract.value?.toLocaleString()}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-slate-400">Claims</span>
        <span className="text-white">{contract.claimsCount}</span>
      </div>
    </div>
    <div className="mt-3 pt-3 border-t border-white/10">
      <Link
        to={`/contracts/${contract.id}`}
        className="text-indigo-400 hover:text-indigo-300 text-sm font-medium transition-colors flex items-center space-x-1"
      >
        <span>View Contract</span>
        <Icon name="ArrowRight" className="w-3 h-3" />
      </Link>
    </div>
  </div>
);

const PerformanceChart = ({ data }) => {
  const maxValue = Math.max(...data.map(d => d.value));
  
  return (
    <div className="space-y-3">
      {data.map((item, index) => (
        <div key={index} className="flex items-center justify-between">
          <span className="text-slate-400 text-sm">{item.month}</span>
          <div className="flex-1 mx-3">
            <div className="w-full bg-white/10 rounded-full h-2">
              <div
                className="bg-indigo-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${(item.value / maxValue) * 100}%` }}
              />
            </div>
          </div>
          <span className="text-white text-sm">{item.value}</span>
        </div>
      ))}
    </div>
  );
};

export default function SupplierDetail() {
  const { id } = useParams();
  const [supplier, setSupplier] = useState(null);
  const [claims, setClaims] = useState([]);
  const [contracts, setContracts] = useState([]);
  const [performanceData, setPerformanceData] = useState([]);
  const [activeTab, setActiveTab] = useState('profile');

  const mockSupplier = {
    id: id || 'SUP-001',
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
    nextAuditDate: '2025-01-15',
    totalClaims: 45,
    totalClaimValue: 1250000,
    avgResolutionTime: '14 days',
    activeClaims: 8,
    performanceScore: 95,
    claimApprovalRate: 89,
    averageClaimAmount: 27778,
    fastestResolution: '3 days',
    slowestResolution: '45 days'
  };

  const mockClaims = [
    {
      id: 'CLM-2024-001',
      incidentDate: '2024-01-15',
      status: 'approved',
      amount: 45000,
      location: 'New York, NY',
      resolutionTime: '12 days'
    },
    {
      id: 'CLM-2024-002',
      incidentDate: '2024-01-20',
      status: 'under_review',
      amount: 32000,
      location: 'New York, NY',
      resolutionTime: 'In Progress'
    },
    {
      id: 'CLM-2024-003',
      incidentDate: '2024-01-25',
      status: 'approved',
      amount: 18000,
      location: 'New York, NY',
      resolutionTime: '8 days'
    },
    {
      id: 'CLM-2024-004',
      incidentDate: '2024-02-01',
      status: 'approved',
      amount: 75000,
      location: 'New York, NY',
      resolutionTime: '18 days'
    },
    {
      id: 'CLM-2024-005',
      incidentDate: '2024-02-05',
      status: 'rejected',
      amount: 12000,
      location: 'New York, NY',
      resolutionTime: '5 days'
    },
    {
      id: 'CLM-2024-006',
      incidentDate: '2024-02-10',
      status: 'pending',
      amount: 28000,
      location: 'New York, NY',
      resolutionTime: 'Awaiting'
    }
  ];

  const mockContracts = [
    {
      id: 'CNT-2024-001',
      contractId: 'CNT-2024-001',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      status: 'active',
      value: 2500000,
      claimsCount: 12
    },
    {
      id: 'CNT-2023-002',
      contractId: 'CNT-2023-002',
      startDate: '2023-06-01',
      endDate: '2023-12-31',
      status: 'expired',
      value: 1800000,
      claimsCount: 8
    },
    {
      id: 'CNT-2024-003',
      contractId: 'CNT-2024-003',
      startDate: '2024-03-01',
      endDate: '2025-02-28',
      status: 'active',
      value: 3200000,
      claimsCount: 15
    }
  ];

  const mockPerformanceData = [
    { month: 'Jan 2024', value: 8 },
    { month: 'Feb 2024', value: 12 },
    { month: 'Mar 2024', value: 6 },
    { month: 'Apr 2024', value: 10 },
    { month: 'May 2024', value: 7 },
    { month: 'Jun 2024', value: 9 }
  ];

  useEffect(() => {
    // TODO: connect API endpoint /api/suppliers/:id
    setSupplier(mockSupplier);
    setClaims(mockClaims);
    setContracts(mockContracts);
    setPerformanceData(mockPerformanceData);
  }, [id]);

  if (!supplier) {
    return (
      <div className="min-h-screen bg-[#050506] text-white flex items-center justify-center">
        <div className="text-center">
          <Icon name="Loader2" className="w-8 h-8 animate-spin mx-auto mb-4 text-indigo-400" />
          <p className="text-slate-400">Loading supplier details...</p>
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
            <h1 className="text-4xl md:text-5xl font-bold mb-2">Supplier Profile</h1>
            <p className="text-slate-400">{supplier.name} • {supplier.industry}</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            <span className="px-4 py-2 bg-green-500/20 text-green-400 rounded-2xl text-sm font-medium border border-green-500/30">
              {supplier.riskRating} Risk Rating
            </span>
            <button className="p-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-lg text-slate-300 hover:text-white transition-colors">
              <Icon name="Edit" className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center space-x-1 mb-8 overflow-x-auto">
          {[
            { id: 'profile', label: 'Profile', icon: 'Building' },
            { id: 'claims', label: 'Claim History', icon: 'History' },
            { id: 'performance', label: 'Performance', icon: 'TrendingUp' },
            { id: 'contact', label: 'Contact', icon: 'Phone' },
            { id: 'contracts', label: 'Contracts', icon: 'FileText' }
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
        {activeTab === 'profile' && (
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

              <FormSection title="Claim Statistics">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white">{supplier.totalClaims}</div>
                    <div className="text-sm text-slate-400">Total Claims</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white">${supplier.totalClaimValue?.toLocaleString()}</div>
                    <div className="text-sm text-slate-400">Total Value</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white">{supplier.activeClaims}</div>
                    <div className="text-sm text-slate-400">Active Claims</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-400">{supplier.claimApprovalRate}%</div>
                    <div className="text-sm text-slate-400">Approval Rate</div>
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
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Average Claim Amount</span>
                    <span className="text-white">${supplier.averageClaimAmount?.toLocaleString()}</span>
                  </div>
                </div>
              </FormSection>

              <FormSection title="Risk Assessment">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Risk Rating</span>
                    <span className="text-green-400 font-bold text-lg">{supplier.riskRating}</span>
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

        {activeTab === 'claims' && (
          <div className="max-w-6xl mx-auto">
            <FormSection title={`Claim History (${claims.length})`}>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-white/5">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Claim ID</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Incident Date</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Amount</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Location</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Resolution</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {claims.map((claim) => (
                      <ClaimRow key={claim.id} claim={claim} />
                    ))}
                  </tbody>
                </table>
              </div>
            </FormSection>
          </div>
        )}

        {activeTab === 'performance' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <FormSection title="Monthly Claims Trend">
              <PerformanceChart data={performanceData} />
            </FormSection>
            
            <FormSection title="Performance Metrics">
              <div className="space-y-6">
                <div className="text-center p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="text-4xl font-bold text-green-400 mb-2">{supplier.performanceScore}%</div>
                  <div className="text-slate-400 text-sm">Overall Performance Score</div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Average Resolution Time</span>
                    <span className="text-white font-medium">{supplier.avgResolutionTime}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Fastest Resolution</span>
                    <span className="text-green-400">{supplier.fastestResolution}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Slowest Resolution</span>
                    <span className="text-red-400">{supplier.slowestResolution}</span>
                  </div>
                </div>
              </div>
            </FormSection>
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="max-w-2xl mx-auto">
            <FormSection title="Contact Information">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-indigo-600/20 rounded-full flex items-center justify-center">
                    <Icon name="User" className="w-8 h-8 text-indigo-400" />
                  </div>
                  <div>
                    <h4 className="text-white text-lg font-medium">{supplier.contactPerson}</h4>
                    <p className="text-slate-400">Primary Contact</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-4 bg-white/5 rounded-lg border border-white/10">
                    <Icon name="Mail" className="w-5 h-5 text-indigo-400" />
                    <div>
                      <p className="text-white">{supplier.contactEmail}</p>
                      <p className="text-slate-400 text-sm">Email Address</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-4 bg-white/5 rounded-lg border border-white/10">
                    <Icon name="Phone" className="w-5 h-5 text-indigo-400" />
                    <div>
                      <p className="text-white">{supplier.contactPhone}</p>
                      <p className="text-slate-400 text-sm">Phone Number</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-4 bg-white/5 rounded-lg border border-white/10">
                    <Icon name="MapPin" className="w-5 h-5 text-indigo-400" />
                    <div>
                      <p className="text-white">{supplier.location}</p>
                      <p className="text-slate-400 text-sm">Location</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-4 bg-white/5 rounded-lg border border-white/10">
                    <Icon name="Globe" className="w-5 h-5 text-indigo-400" />
                    <div>
                      <a href={`https://${supplier.website}`} className="text-indigo-400 hover:text-indigo-300">
                        {supplier.website}
                      </a>
                      <p className="text-slate-400 text-sm">Website</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-3 pt-4">
                  <button className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white transition-all flex items-center justify-center space-x-2">
                    <Icon name="Mail" className="w-4 h-4" />
                    <span>Send Email</span>
                  </button>
                  <button className="flex-1 px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-lg text-white transition-all flex items-center justify-center space-x-2">
                    <Icon name="Phone" className="w-4 h-4" />
                    <span>Call</span>
                  </button>
                </div>
              </div>
            </FormSection>
          </div>
        )}

        {activeTab === 'contracts' && (
          <div className="max-w-4xl mx-auto">
            <FormSection title={`Active Contracts (${contracts.filter(c => c.status === 'active').length})`}>
              <div className="space-y-4">
                {contracts.map((contract) => (
                  <ContractCard key={contract.id} contract={contract} />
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