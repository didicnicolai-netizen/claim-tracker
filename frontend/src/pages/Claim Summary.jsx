import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const SummarySection = ({ title, children }) => (
  <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 mb-6 print:shadow-none print:border-slate-300">
    <h3 className="text-lg font-semibold text-slate-900 mb-4">{title}</h3>
    {children}
  </div>
);

const KeyFact = ({ label, value }) => (
  <div className="flex justify-between items-start py-2 border-b border-slate-100 last:border-0">
    <span className="text-slate-600 text-sm">{label}</span>
    <span className="text-slate-900 text-sm font-medium text-right max-w-xs">{value}</span>
  </div>
);

const StatusBadge = ({ status }) => {
  const statusConfig = {
    pending: { color: 'bg-yellow-100 text-yellow-800 border-yellow-200', icon: 'Clock' },
    approved: { color: 'bg-green-100 text-green-800 border-green-200', icon: 'CheckCircle' },
    rejected: { color: 'bg-red-100 text-red-800 border-red-200', icon: 'XCircle' },
    under_review: { color: 'bg-blue-100 text-blue-800 border-blue-200', icon: 'AlertCircle' }
  };
  
  const config = statusConfig[status] || statusConfig.pending;
  
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${config.color}`}>
      <Icon name={config.icon} className="w-4 h-4 mr-2" />
      {status.replace('_', ' ')}
    </span>
  );
};

const TimelineItem = ({ date, title, description, isLast }) => (
  <div className={`relative pl-8 pb-6 ${!isLast ? 'border-l border-slate-200' : ''}`}>
    <div className="absolute -left-2 top-1 w-4 h-4 bg-indigo-600 rounded-full" />
    <div className="bg-slate-50 rounded-lg p-4">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-slate-900 font-medium text-sm">{title}</h4>
        <span className="text-slate-500 text-xs">{date}</span>
      </div>
      <p className="text-slate-600 text-sm">{description}</p>
    </div>
  </div>
);

export default function ClaimSummary() {
  const { id } = useParams();
  const [claim, setClaim] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const mockClaim = {
    id: id || 'CLM-2024-001',
    supplierName: 'Acme Corporation',
    status: 'under_review',
    incidentDate: '2024-01-15',
    discoveryDate: '2024-01-18',
    reportedDate: '2024-01-20',
    location: 'New York, NY - Warehouse District',
    description: 'Water damage to inventory due to burst pipe in main storage facility during overnight hours. Approximately 2,500 units affected.',
    claimAmount: 45000,
    deductible: 5000,
    expectedPayout: 40000,
    currency: 'USD',
    policyNumber: 'POL-2024-ACME-001',
    contractId: 'CNT-2024-001',
    incidentType: 'Property Damage',
    cause: 'Equipment Failure',
    severity: 'Moderate',
    adjuster: 'Sarah Johnson',
    adjusterEmail: 'sarah.johnson@insurance.com',
    adjusterPhone: '+1 (555) 123-4567',
    broker: 'Global Insurance Brokers Ltd.',
    brokerContact: 'Michael Brown',
    brokerEmail: 'michael.brown@globalbrokers.com',
    brokerPhone: '+1 (555) 987-6543',
    insuredContact: 'John Smith',
    insuredEmail: 'john.smith@acme.com',
    insuredPhone: '+1 (555) 456-7890',
    emergencyContact: '+1 (555) 321-0987',
    witnesses: 'Emily Davis, Robert Johnson',
    additionalNotes: 'Urgent repair needed to prevent further damage. Supplier has excellent claim history.',
    riskAssessment: 'Low risk - established supplier with good track record',
    timeline: [
      { date: '2024-01-15', title: 'Incident Occurred', description: 'Water damage discovered in warehouse at 6:00 AM' },
      { date: '2024-01-18', title: 'Discovery Reported', description: 'Formal incident report filed with insurer' },
      { date: '2024-01-20', title: 'Claim Submitted', description: 'Complete claim documentation submitted' },
      { date: '2024-01-22', title: 'Site Inspection', description: 'Adjuster conducted on-site assessment' },
      { date: '2024-01-25', title: 'Under Review', description: 'Claim currently being processed by underwriting team' }
    ]
  };

  useEffect(() => {
    // TODO: connect API endpoint /api/claims/:id
    setClaim(mockClaim);
  }, [id]);

  const handlePrint = () => {
    window.print();
  };

  const handleExport = (format) => {
    console.log(`Exporting summary as ${format}`);
    // TODO: implement export functionality
  };

  if (!claim) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <Icon name="Loader2" className="w-8 h-8 animate-spin mx-auto mb-4 text-indigo-600" />
          <p className="text-slate-600">Loading claim summary...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 print:bg-white">
      {/* Header - Hidden in print */}
      <div className="bg-white border-b border-slate-200 print:hidden">
        <div className="container mx-auto px-4 md:px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Claim Summary</h1>
              <p className="text-slate-600">#{claim.id} • {claim.supplierName}</p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={handlePrint}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white transition-all flex items-center space-x-2"
              >
                <Icon name="Printer" className="w-4 h-4" />
                <span>Print</span>
              </button>
              <button
                onClick={() => handleExport('pdf')}
                className="px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg text-slate-700 transition-all flex items-center space-x-2"
              >
                <Icon name="Download" className="w-4 h-4" />
                <span>Export</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Executive Summary */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8 mb-8 print:shadow-none print:border-slate-300">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Claim Executive Summary</h1>
            <p className="text-slate-600">Generated on {new Date().toLocaleDateString()}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <div className="text-2xl font-bold text-slate-900 mb-1">#{claim.id}</div>
              <div className="text-slate-600 text-sm">Claim ID</div>
            </div>
            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600 mb-1">${claim.expectedPayout?.toLocaleString()}</div>
              <div className="text-slate-600 text-sm">Expected Payout</div>
            </div>
            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <StatusBadge status={claim.status} />
            </div>
          </div>
          
          <div className="text-center">
            <p className="text-slate-700 text-lg leading-relaxed">
              {claim.description}
            </p>
          </div>
        </div>

        {/* Key Facts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <SummarySection title="Claim Details">
            <div className="space-y-3">
              <KeyFact label="Supplier" value={claim.supplierName} />
              <KeyFact label="Incident Date" value={claim.incidentDate} />
              <KeyFact label="Discovery Date" value={claim.discoveryDate} />
              <KeyFact label="Reported Date" value={claim.reportedDate} />
              <KeyFact label="Location" value={claim.location} />
              <KeyFact label="Incident Type" value={claim.incidentType} />
              <KeyFact label="Cause" value={claim.cause} />
              <KeyFact label="Severity" value={claim.severity} />
            </div>
          </SummarySection>

          <SummarySection title="Financial Impact">
            <div className="space-y-3">
              <KeyFact label="Claim Amount" value={`$${claim.claimAmount?.toLocaleString()} ${claim.currency}`} />
              <KeyFact label="Deductible" value={`$${claim.deductible?.toLocaleString()} ${claim.currency}`} />
              <KeyFact label="Expected Payout" value={`$${claim.expectedPayout?.toLocaleString()} ${claim.currency}`} />
              <KeyFact label="Policy Number" value={claim.policyNumber} />
              <KeyFact label="Contract ID" value={claim.contractId} />
            </div>
          </SummarySection>
        </div>

        {/* Financial Summary */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-200 p-8 mb-8">
          <h3 className="text-xl font-semibold text-slate-900 mb-6">Financial Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-slate-900 mb-1">$45,000</div>
              <div className="text-slate-600 text-sm">Total Claim Amount</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-slate-900 mb-1">$5,000</div>
              <div className="text-slate-600 text-sm">Deductible</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-1">$40,000</div>
              <div className="text-slate-600 text-sm">Expected Payout</div>
            </div>
          </div>
        </div>

        {/* Timeline Overview */}
        <SummarySection title="Timeline Overview">
          <div className="max-w-3xl mx-auto">
            {claim.timeline.map((item, index) => (
              <TimelineItem
                key={index}
                {...item}
                isLast={index === claim.timeline.length - 1}
              />
            ))}
          </div>
        </SummarySection>

        {/* Contact Information */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <SummarySection title="Insurance Adjuster">
            <div className="space-y-3">
              <KeyFact label="Name" value={claim.adjuster} />
              <KeyFact label="Email" value={claim.adjusterEmail} />
              <KeyFact label="Phone" value={claim.adjusterPhone} />
            </div>
          </SummarySection>

          <SummarySection title="Insurance Broker">
            <div className="space-y-3">
              <KeyFact label="Company" value={claim.broker} />
              <KeyFact label="Contact" value={claim.brokerContact} />
              <KeyFact label="Email" value={claim.brokerEmail} />
              <KeyFact label="Phone" value={claim.brokerPhone} />
            </div>
          </SummarySection>

          <SummarySection title="Insured Contact">
            <div className="space-y-3">
              <KeyFact label="Name" value={claim.insuredContact} />
              <KeyFact label="Email" value={claim.insuredEmail} />
              <KeyFact label="Phone" value={claim.insuredPhone} />
              <KeyFact label="Emergency Contact" value={claim.emergencyContact} />
            </div>
          </SummarySection>
        </div>

        {/* Additional Information */}
        {claim.additionalNotes && (
          <SummarySection title="Additional Notes">
            <p className="text-slate-700 leading-relaxed">{claim.additionalNotes}</p>
          </SummarySection>
        )}

        {/* Footer */}
        <div className="text-center py-8 border-t border-slate-200 print:hidden">
          <p className="text-slate-500 text-sm">
            This summary was generated on {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString()}
          </p>
          <p className="text-slate-500 text-xs mt-2">
            For questions regarding this claim, please contact your assigned adjuster.
          </p>
        </div>
      </div>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          body {
            background-color: white !important;
            color: black !important;
          }
          
          .print\:hidden {
            display: none !important;
          }
          
          .print\:shadow-none {
            box-shadow: none !important;
          }
          
          .print\:border-slate-300 {
            border-color: #cbd5e1 !important;
          }
          
          .glass-card {
            background: white !important;
            backdrop-filter: none !important;
            -webkit-backdrop-filter: none !important;
            border: 1px solid #cbd5e1 !important;
          }
          
          .bg-gradient-to-r {
            background: #f1f5f9 !important;
            border: 1px solid #cbd5e1 !important;
          }
          
          .bg-slate-50 {
            background-color: #f8fafc !important;
          }
          
          .bg-indigo-50 {
            background-color: #eef2ff !important;
          }
          
          .bg-purple-50 {
            background-color: #faf5ff !important;
          }
          
          .text-slate-900 {
            color: #0f172a !important;
          }
          
          .text-slate-700 {
            color: #334155 !important;
          }
          
          .text-slate-600 {
            color: #475569 !important;
          }
          
          .text-green-600 {
            color: #059669 !important;
          }
          
          .text-indigo-600 {
            color: #4f46e5 !important;
          }
          
          .border-slate-200 {
            border-color: #e2e8f0 !important;
          }
          
          .border-slate-100 {
            border-color: #f1f5f9 !important;
          }
          
          .border-indigo-200 {
            border-color: #c7d2fe !important;
          }
        }
      `}</style>
    </div>
  );
}