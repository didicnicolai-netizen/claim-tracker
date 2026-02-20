import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const MetricCard = ({ title, value, change, iconName, color }) => (
  <div className="glass-card rounded-2xl p-6 border border-white/10 shadow-lg">
    <div className="flex items-center justify-between mb-4">
      <div className={`p-3 rounded-2xl ${color}`}>
        <Icon name={iconName} className="w-6 h-6 text-white" />
      </div>
      <span className={`text-sm font-medium ${change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
        {change >= 0 ? '+' : ''}{change}%
      </span>
    </div>
    <h3 className="text-slate-300 text-sm font-medium">{title}</h3>
    <p className="text-3xl font-bold text-white mt-1">{value}</p>
  </div>
);

const ClaimsTable = ({ claims }) => (
  <div className="glass-card rounded-2xl border border-white/10 shadow-lg overflow-hidden">
    <div className="px-6 py-4 border-b border-white/10">
      <h3 className="text-lg font-semibold text-white">Active Claims</h3>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-white/5">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Claim ID</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Client</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Status</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Value</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Due Date</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {claims.map((claim) => (
            <tr key={claim.id} className="hover:bg-white/5 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">#{claim.id}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">{claim.client}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                  claim.status === 'approved' ? 'bg-green-500/20 text-green-400' :
                  claim.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                  claim.status === 'rejected' ? 'bg-red-500/20 text-red-400' :
                  'bg-blue-500/20 text-blue-400'
                }`}>
                  {claim.status}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-white">${claim.value.toLocaleString()}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">{claim.dueDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const PendingActions = ({ actions }) => (
  <div className="glass-card rounded-2xl border border-white/10 shadow-lg p-6">
    <h3 className="text-lg font-semibold text-white mb-4">Pending Actions</h3>
    <div className="space-y-3">
      {actions.map((action, index) => (
        <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg ${action.priority === 'high' ? 'bg-red-500/20' : action.priority === 'medium' ? 'bg-yellow-500/20' : 'bg-blue-500/20'}`}>
              <Icon name={action.icon} className={`w-4 h-4 ${action.priority === 'high' ? 'text-red-400' : action.priority === 'medium' ? 'text-yellow-400' : 'text-blue-400'}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-white">{action.title}</p>
              <p className="text-xs text-slate-400">{action.description}</p>
            </div>
          </div>
          <button className="px-3 py-1 text-xs font-medium bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors">
            Review
          </button>
        </div>
      ))}
    </div>
  </div>
);

const ActivityFeed = ({ activities }) => (
  <div className="glass-card rounded-2xl border border-white/10 shadow-lg p-6">
    <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
    <div className="space-y-4">
      {activities.map((activity, index) => (
        <div key={index} className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <img
              src={`https://images.unsplash.com/photo-${activity.avatarId}?w=40&h=40&fit=crop&auto=format`}
              alt={activity.user}
              className="w-8 h-8 rounded-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/40x40/1a1a2e/eaeaea?text=U';
              }}
            />
          </div>
          <div className="flex-1">
            <p className="text-sm text-white">
              <span className="font-medium">{activity.user}</span> {activity.action}
            </p>
            <p className="text-xs text-slate-400">{activity.time}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const StatusChart = ({ data }) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  
  return (
    <div className="glass-card rounded-2xl border border-white/10 shadow-lg p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Claims by Status</h3>
      <div className="space-y-4">
        {data.map((item, index) => {
          const percentage = (item.value / total) * 100;
          return (
            <div key={index}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-300">{item.label}</span>
                <span className="text-white font-medium">{item.value}</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${item.color}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default function Dashboard() {
  const [metrics, setMetrics] = useState({
    totalClaims: 1247,
    totalValue: 2840000,
    activeClaims: 342,
    pendingReviews: 28
  });

  const [claims] = useState([
    { id: 'CLM-2024-001', client: 'Acme Corporation', status: 'pending', value: 45000, dueDate: '2024-02-15' },
    { id: 'CLM-2024-002', client: 'Global Industries', status: 'approved', value: 78000, dueDate: '2024-02-18' },
    { id: 'CLM-2024-003', client: 'Tech Solutions Ltd', status: 'under_review', value: 32000, dueDate: '2024-02-20' },
    { id: 'CLM-2024-004', client: 'Mega Corp', status: 'rejected', value: 15000, dueDate: '2024-02-22' },
    { id: 'CLM-2024-005', client: 'StartUp Inc', status: 'pending', value: 89000, dueDate: '2024-02-25' }
  ]);

  const [actions] = useState([
    { title: 'High Value Claim', description: 'Claim over $100K needs review', priority: 'high', icon: 'AlertTriangle' },
    { title: 'Documentation Missing', description: '3 claims require additional docs', priority: 'medium', icon: 'FileText' },
    { title: 'Approval Required', description: '2 claims pending manager approval', priority: 'medium', icon: 'CheckCircle' },
    { title: 'Client Follow-up', description: 'Awaiting client response', priority: 'low', icon: 'MessageCircle' }
  ]);

  const [activities] = useState([
    { user: 'Sarah Johnson', action: 'approved claim #CLM-2024-002', time: '2 hours ago', avatarId: '1494790108377-be9c29b29330' },
    { user: 'Mike Chen', action: 'submitted new claim for review', time: '4 hours ago', avatarId: '1507003211169-0a1dd7228f2d' },
    { user: 'Emma Davis', action: 'requested additional documentation', time: '6 hours ago', avatarId: '1438761681033-6461ffad8d80' },
    { user: 'Alex Rodriguez', action: 'updated claim status to pending', time: '8 hours ago', avatarId: '1472099645785-5658abf4ff4e' }
  ]);

  const [statusData] = useState([
    { label: 'Approved', value: 456, color: 'bg-green-500', percentage: 36.5 },
    { label: 'Pending', value: 342, color: 'bg-yellow-500', percentage: 27.4 },
    { label: 'Under Review', value: 289, color: 'bg-blue-500', percentage: 23.2 },
    { label: 'Rejected', value: 160, color: 'bg-red-500', percentage: 12.9 }
  ]);

  useEffect(() => {
    // TODO: connect API endpoint /api/claims/summary
    // TODO: connect API endpoint /api/claims/metrics
  }, []);

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">Dashboard</h1>
          <p className="text-slate-400">Executive overview and key metrics</p>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-4 mb-8">
          <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-2xl font-medium transition-all duration-300 transform hover:scale-105 shadow-lg">
            <Icon name="Plus" className="w-4 h-4 inline mr-2" />
            New Claim
          </button>
          <button className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-2xl font-medium transition-all duration-300 transform hover:scale-105 border border-white/10">
            <Icon name="Download" className="w-4 h-4 inline mr-2" />
            Export Report
          </button>
          <button className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-2xl font-medium transition-all duration-300 transform hover:scale-105 border border-white/10">
            <Icon name="Filter" className="w-4 h-4 inline mr-2" />
            Filter Data
          </button>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Total Claims Value"
            value={`$${(metrics.totalValue / 1000000).toFixed(1)}M`}
            change={12.5}
            iconName="DollarSign"
            color="bg-green-600"
          />
          <MetricCard
            title="Active Claims"
            value={metrics.activeClaims}
            change={8.2}
            iconName="FileText"
            color="bg-blue-600"
          />
          <MetricCard
            title="Pending Reviews"
            value={metrics.pendingReviews}
            change={-5.1}
            iconName="Clock"
            color="bg-yellow-600"
          />
          <MetricCard
            title="Total Claims"
            value={metrics.totalClaims}
            change={15.3}
            iconName="TrendingUp"
            color="bg-purple-600"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Active Claims Overview */}
          <div className="lg:col-span-2">
            <ClaimsTable claims={claims} />
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <PendingActions actions={actions} />
            <StatusChart data={statusData} />
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-8">
          <ActivityFeed activities={activities} />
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