import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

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

const InfoCard = ({ title, children }) => (
  <div className="glass-card rounded-2xl border border-white/10 shadow-lg p-6">
    <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>
    {children}
  </div>
);

const TimelineItem = ({ date, title, description, status, isLast }) => (
  <div className="relative pl-8 pb-8">
    {!isLast && (
      <div className="absolute left-3 top-8 bottom-0 w-px bg-white/20" />
    )}
    <div className="relative">
      <div className={`absolute -left-8 top-1 w-6 h-6 rounded-full flex items-center justify-center ${
        status === 'completed' ? 'bg-green-500' : 
        status === 'current' ? 'bg-indigo-500' : 
        'bg-white/20'
      }`}>
        {status === 'completed' && <Icon name="Check" className="w-3 h-3 text-white" />}
        {status === 'current' && <Icon name="Clock" className="w-3 h-3 text-white" />}
        {status === 'pending' && <div className="w-2 h-2 bg-white/40 rounded-full" />}
      </div>
      <div className="glass-card rounded-xl border border-white/10 p-4">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-sm font-medium text-white">{title}</h4>
          <span className="text-xs text-slate-400">{date}</span>
        </div>
        <p className="text-sm text-slate-300">{description}</p>
      </div>
    </div>
  </div>
);

const DocumentCard = ({ name, type, size, uploadDate }) => (
  <div className="glass-card rounded-xl border border-white/10 p-4 hover:border-indigo-500/50 transition-colors cursor-pointer">
    <div className="flex items-center space-x-3">
      <div className="p-2 bg-indigo-600/20 rounded-lg">
        <Icon name="FileText" className="w-5 h-5 text-indigo-400" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white truncate">{name}</p>
        <p className="text-xs text-slate-400">{type} • {size} • {uploadDate}</p>
      </div>
      <button className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
        <Icon name="Download" className="w-4 h-4" />
      </button>
    </div>
  </div>
);

const CommunicationItem = ({ sender, message, timestamp, type }) => (
  <div className="flex items-start space-x-3 mb-4">
    <div className="flex-shrink-0">
      <img
        src={`https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop&auto=format`}
        alt={sender}
        className="w-8 h-8 rounded-full object-cover"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = 'https://placehold.co/40x40/1a1a2e/eaeaea?text=U';
        }}
      />
    </div>
    <div className="flex-1">
      <div className="flex items-center space-x-2 mb-1">
        <span className="text-sm font-medium text-white">{sender}</span>
        <span className="text-xs text-slate-400">{timestamp}</span>
        {type === 'internal' && (
          <span className="px-2 py-0.5 text-xs bg-indigo-600/20 text-indigo-400 rounded-full">Internal</span>
        )}
      </div>
      <p className="text-sm text-slate-300">{message}</p>
    </div>
  </div>
);

export default function ClaimDetail() {
  const { id } = useParams();
  const [claim, setClaim] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [newMessage, setNewMessage] = useState('');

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
    stakeholders: [
      { name: 'John Smith', role: 'Facility Manager', email: 'john.smith@acme.com' },
      { name: 'Emily Davis', role: 'Risk Manager', email: 'emily.davis@acme.com' },
      { name: 'Michael Brown', role: 'Insurance Adjuster', email: 'michael.brown@insurance.com' }
    ],
    timeline: [
      { date: '2024-01-15', title: 'Incident Occurred', description: 'Water damage discovered in warehouse', status: 'completed' },
      { date: '2024-01-18', title: 'Claim Filed', description: 'Formal claim submission received', status: 'completed' },
      { date: '2024-01-20', title: 'Initial Review', description: 'Claim assigned to adjuster', status: 'completed' },
      { date: '2024-01-22', title: 'Site Inspection', description: 'Physical inspection of damaged property', status: 'completed' },
      { date: '2024-01-25', title: 'Under Review', description: 'Currently evaluating claim documentation', status: 'current' },
      { date: '2024-01-30', title: 'Decision Pending', description: 'Final decision expected', status: 'pending' }
    ],
    documents: [
      { name: 'Incident Report.pdf', type: 'PDF', size: '2.3 MB', uploadDate: '2024-01-18' },
      { name: 'Damage Assessment.xlsx', type: 'Excel', size: '1.1 MB', uploadDate: '2024-01-19' },
      { name: 'Photos - Warehouse Damage.zip', type: 'ZIP', size: '15.7 MB', uploadDate: '2024-01-20' },
      { name: 'Repair Estimates.pdf', type: 'PDF', size: '856 KB', uploadDate: '2024-01-21' },
      { name: 'Police Report.pdf', type: 'PDF', size: '445 KB', uploadDate: '2024-01-22' }
    ],
    communications: [
      { sender: 'John Smith', message: 'Initial damage assessment completed. Water affected approximately 2,500 units of inventory.', timestamp: '2 hours ago', type: 'external' },
      { sender: 'Sarah Johnson', message: 'Received all documentation. Site inspection scheduled for tomorrow at 10 AM.', timestamp: '4 hours ago', type: 'internal' },
      { sender: 'Emily Davis', message: 'Please provide additional photos of the affected area including close-ups of the damaged inventory.', timestamp: '6 hours ago', type: 'external' },
      { sender: 'Michael Brown', message: 'Repair estimates from contractors have been reviewed and approved.', timestamp: '8 hours ago', type: 'internal' }
    ],
    legal: {
      jurisdiction: 'New York State',
      applicableLaw: 'Commercial Property Insurance Law',
      exclusions: 'Standard wear and tear, gradual deterioration',
      specialConditions: 'Business interruption coverage included up to $100,000'
    }
  };

  useEffect(() => {
    // TODO: connect API endpoint /api/claims/:id
    setClaim(mockClaim);
  }, [id]);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // TODO: implement message sending
      setNewMessage('');
    }
  };

  const handleStatusUpdate = (newStatus) => {
    // TODO: implement status update via API
    setClaim({ ...claim, status: newStatus });
  };

  const handleDocumentUpload = (event) => {
    const files = event.target.files;
    if (files.length > 0) {
      // TODO: implement document upload
      console.log('Uploading files:', files);
    }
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
            <h1 className="text-4xl md:text-5xl font-bold mb-2">Claim Details</h1>
            <p className="text-slate-400">#{claim.id} • {claim.supplier}</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            <StatusBadge status={claim.status} />
            <button className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-slate-300 hover:text-white transition-colors">
              <Icon name="Edit" className="w-5 h-5" />
            </button>
            <button className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-slate-300 hover:text-white transition-colors">
              <Icon name="Share2" className="w-5 h-5" />
            </button>
            <button className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-slate-300 hover:text-white transition-colors">
              <Icon name="MoreVertical" className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-3 mb-8">
          <button
            onClick={() => handleStatusUpdate('approved')}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-2xl text-white transition-all flex items-center space-x-2"
          >
            <Icon name="Check" className="w-4 h-4" />
            <span>Approve</span>
          </button>
          <button
            onClick={() => handleStatusUpdate('rejected')}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-2xl text-white transition-all flex items-center space-x-2"
          >
            <Icon name="X" className="w-4 h-4" />
            <span>Reject</span>
          </button>
          <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-2xl text-slate-300 hover:text-white transition-all border border-white/10 flex items-center space-x-2">
            <Icon name="MessageSquare" className="w-4 h-4" />
            <span>Message</span>
          </button>
          <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-2xl text-slate-300 hover:text-white transition-all border border-white/10 flex items-center space-x-2">
            <Icon name="FilePlus" className="w-4 h-4" />
            <span>Add Document</span>
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center space-x-1 mb-8 overflow-x-auto">
          {[
            { id: 'overview', label: 'Overview', icon: 'FileText' },
            { id: 'timeline', label: 'Timeline', icon: 'Clock' },
            { id: 'documents', label: 'Documents', icon: 'Folder' },
            { id: 'communications', label: 'Communications', icon: 'MessageSquare' },
            { id: 'legal', label: 'Legal', icon: 'Scale' }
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
            <div className="lg:col-span-2 space-y-8">
              <InfoCard title="Incident Details">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Incident Date</label>
                    <p className="text-white">{claim.incidentDate}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Discovery Date</label>
                    <p className="text-white">{claim.discoveryDate}</p>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-400 mb-1">Location</label>
                    <p className="text-white">{claim.location}</p>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-400 mb-1">Description</label>
                    <p className="text-white">{claim.description}</p>
                  </div>
                </div>
              </InfoCard>

              <InfoCard title="Stakeholders">
                <div className="space-y-4">
                  {claim.stakeholders.map((stakeholder, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <img
                        src={`https://images.unsplash.com/photo-${1494790108377-be9c29b29330}?w=40&h=40&fit=crop&auto=format`}
                        alt={stakeholder.name}
                        className="w-10 h-10 rounded-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://placehold.co/40x40/1a1a2e/eaeaea?text=U';
                        }}
                      />
                      <div>
                        <p className="text-sm font-medium text-white">{stakeholder.name}</p>
                        <p className="text-xs text-slate-400">{stakeholder.role}</p>
                        <p className="text-xs text-slate-500">{stakeholder.email}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </InfoCard>
            </div>

            <div className="space-y-8">
              <InfoCard title="Financial Information">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Claim Amount</span>
                    <span className="text-xl font-bold text-white">${claim.claimAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Spent Amount</span>
                    <span className="text-lg text-white">${claim.spentAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Deductible</span>
                    <span className="text-lg text-white">${claim.deductible.toLocaleString()}</span>
                  </div>
                  <hr className="border-white/10" />
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Expected Payout</span>
                    <span className="text-lg font-semibold text-green-400">${(claim.claimAmount - claim.deductible).toLocaleString()}</span>
                  </div>
                </div>
              </InfoCard>

              <InfoCard title="Policy Information">
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Policy Number</label>
                    <p className="text-white">{claim.policyNumber}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Coverage Type</label>
                    <p className="text-white">{claim.coverage}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Assigned Adjuster</label>
                    <p className="text-white">{claim.adjuster}</p>
                    <p className="text-xs text-slate-500">{claim.contact}</p>
                  </div>
                </div>
              </InfoCard>
            </div>
          </div>
        )}

        {activeTab === 'timeline' && (
          <div className="max-w-3xl mx-auto">
            <InfoCard title="Claim Timeline">
              <div className="relative">
                {claim.timeline.map((item, index) => (
                  <TimelineItem
                    key={index}
                    {...item}
                    isLast={index === claim.timeline.length - 1}
                  />
                ))}
              </div>
            </InfoCard>
          </div>
        )}

        {activeTab === 'documents' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Attached Documents</h2>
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {claim.documents.map((doc, index) => (
                <DocumentCard key={index} {...doc} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'communications' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <InfoCard title="Communication Log">
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {claim.communications.map((comm, index) => (
                    <CommunicationItem key={index} {...comm} />
                  ))}
                </div>
              </InfoCard>
            </div>
            <div>
              <InfoCard title="Send Message">
                <div className="space-y-4">
                  <textarea
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message..."
                    rows={4}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                  />
                  <div className="flex items-center justify-between">
                    <label className="flex items-center space-x-2 text-sm text-slate-400 cursor-pointer">
                      <input type="checkbox" className="rounded border-white/20 bg-white/10 text-indigo-600 focus:ring-indigo-500" />
                      <span>Mark as internal</span>
                    </label>
                    <button
                      onClick={handleSendMessage}
                      disabled={!newMessage.trim()}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-white/10 disabled:text-slate-500 rounded-xl text-white transition-all flex items-center space-x-2"
                    >
                      <Icon name="Send" className="w-4 h-4" />
                      <span>Send</span>
                    </button>
                  </div>
                </div>
              </InfoCard>
            </div>
          </div>
        )}

        {activeTab === 'legal' && (
          <div className="max-w-4xl mx-auto">
            <InfoCard title="Legal Information">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Jurisdiction</label>
                    <p className="text-white">{claim.legal.jurisdiction}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Applicable Law</label>
                    <p className="text-white">{claim.legal.applicableLaw}</p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Exclusions</label>
                    <p className="text-white">{claim.legal.exclusions}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Special Conditions</label>
                    <p className="text-white">{claim.legal.specialConditions}</p>
                  </div>
                </div>
              </div>
            </InfoCard>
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