import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const ContractCard = ({ contract }) => {
  const statusColors = {
    active: 'bg-green-500/20 text-green-400 border-green-500/30',
    pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    expired: 'bg-red-500/20 text-red-400 border-red-500/30',
    terminated: 'bg-slate-500/20 text-slate-400 border-slate-500/30'
  };

  const getDaysUntilExpiry = (endDate) => {
    const today = new Date();
    const expiry = new Date(endDate);
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysUntilExpiry = getDaysUntilExpiry(contract.endDate);
  const isExpiringSoon = daysUntilExpiry <= 30 && daysUntilExpiry > 0;

  return (
    <div className="glass-card rounded-2xl border border-white/10 shadow-lg p-6 hover:border-indigo-500/50 transition-all cursor-pointer">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-indigo-600/20 rounded-xl flex items-center justify-center">
            <Icon name="FileText" className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <h3 className="text-white font-semibold">{contract.supplierName}</h3>
            <p className="text-slate-400 text-sm">{contract.contractId}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[contract.status]}`}>
          {contract.status}
        </span>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between">
          <span className="text-slate-400 text-sm">Contract Value</span>
          <span className="text-white font-medium">${contract.value.toLocaleString()}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-400 text-sm">Start Date</span>
          <span className="text-white text-sm">{contract.startDate}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-400 text-sm">End Date</span>
          <span className="text-white text-sm">
            {contract.endDate}
            {isExpiringSoon && (
              <span className="ml-2 px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded text-xs">
                {daysUntilExpiry} days left
              </span>
            )}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-400 text-sm">Linked Claims</span>
          <span className="text-white font-medium">{contract.claimsCount}</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-white/10">
        <Link
          to={`/contracts/${contract.id}`}
          className="text-indigo-400 hover:text-indigo-300 text-sm font-medium transition-colors flex items-center space-x-1"
        >
          <span>View Details</span>
          <Icon name="ArrowRight" className="w-4 h-4" />
        </Link>
        <div className="flex items-center space-x-2">
          <button className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
            <Icon name="Edit" className="w-4 h-4" />
          </button>
          <button className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
            <Icon name="Download" className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

const SearchBar = ({ value, onChange, placeholder }) => (
  <div className="relative">
    <Icon name="Search" className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
    />
  </div>
);

const FilterButton = ({ active, onClick, children, count }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-2xl text-sm font-medium transition-all flex items-center space-x-2 ${
      active
        ? 'bg-indigo-600 text-white shadow-lg'
        : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'
    }`}
  >
    <span>{children}</span>
    {count !== undefined && (
      <span className={`px-2 py-0.5 text-xs rounded-full ${
        active ? 'bg-white/20 text-white' : 'bg-white/10 text-slate-400'
      }`}>
        {count}
      </span>
    )}
  </button>
);

const StatusOverview = ({ contracts }) => {
  const statusCounts = contracts.reduce((acc, contract) => {
    acc[contract.status] = (acc[contract.status] || 0) + 1;
    return acc;
  }, {});

  const totalValue = contracts.reduce((sum, contract) => sum + contract.value, 0);
  const avgClaims = contracts.reduce((sum, contract) => sum + contract.claimsCount, 0) / contracts.length;

  return (
    <div className="glass-card rounded-2xl border border-white/10 shadow-lg p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Contract Overview</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center">
          <div className="text-2xl font-bold text-white">{contracts.length}</div>
          <div className="text-xs text-slate-400">Total Contracts</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-green-400">{statusCounts.active || 0}</div>
          <div className="text-xs text-slate-400">Active</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-yellow-400">{statusCounts.pending || 0}</div>
          <div className="text-xs text-slate-400">Pending</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-red-400">{statusCounts.expired || 0}</div>
          <div className="text-xs text-slate-400">Expired</div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-slate-400">Total Contract Value</span>
          <span className="text-white font-medium">${totalValue.toLocaleString()}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-400">Average Claims per Contract</span>
          <span className="text-white font-medium">{avgClaims.toFixed(1)}</span>
        </div>
      </div>
    </div>
  );
};

export default function Contracts() {
  const [contracts, setContracts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [supplierFilter, setSupplierFilter] = useState('all');

  const mockContracts = [
    {
      id: 'CNT-2024-001',
      contractId: 'CNT-2024-001',
      supplierName: 'Acme Corporation',
      supplierId: 'SUP-001',
      value: 2500000,
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      status: 'active',
      claimsCount: 12
    },
    {
      id: 'CNT-2024-002',
      contractId: 'CNT-2024-002',
      supplierName: 'Global Industries',
      supplierId: 'SUP-002',
      value: 1800000,
      startDate: '2024-02-01',
      endDate: '2025-01-31',
      status: 'active',
      claimsCount: 8
    },
    {
      id: 'CNT-2024-003',
      contractId: 'CNT-2024-003',
      supplierName: 'Tech Solutions Ltd',
      supplierId: 'SUP-003',
      value: 950000,
      startDate: '2024-03-01',
      endDate: '2024-08-31',
      status: 'expired',
      claimsCount: 5
    },
    {
      id: 'CNT-2024-004',
      contractId: 'CNT-2024-004',
      supplierName: 'Mega Corp',
      supplierId: 'SUP-004',
      value: 3200000,
      startDate: '2024-04-01',
      endDate: '2025-03-31',
      status: 'active',
      claimsCount: 15
    },
    {
      id: 'CNT-2024-005',
      contractId: 'CNT-2024-005',
      supplierName: 'StartUp Inc',
      supplierId: 'SUP-005',
      value: 750000,
      startDate: '2024-05-01',
      endDate: '2025-04-30',
      status: 'pending',
      claimsCount: 3
    },
    {
      id: 'CNT-2024-006',
      contractId: 'CNT-2024-006',
      supplierName: 'Enterprise Co',
      supplierId: 'SUP-006',
      value: 4100000,
      startDate: '2023-06-01',
      endDate: '2024-05-31',
      status: 'terminated',
      claimsCount: 22
    }
  ];

  useEffect(() => {
    // TODO: connect API endpoint /api/contracts
    // TODO: connect API endpoint /api/suppliers
    setContracts(mockContracts);
  }, []);

  const filteredContracts = useMemo(() => {
    return contracts.filter(contract => {
      const matchesSearch = contract.supplierName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           contract.contractId.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || contract.status === statusFilter;
      const matchesSupplier = supplierFilter === 'all' || contract.supplierId === supplierFilter;
      
      return matchesSearch && matchesStatus && matchesSupplier;
    });
  }, [contracts, searchTerm, statusFilter, supplierFilter]);

  const uniqueSuppliers = useMemo(() => {
    const suppliers = contracts.map(contract => ({
      id: contract.supplierId,
      name: contract.supplierName
    }));
    return suppliers.filter((supplier, index, self) => 
      index === self.findIndex(s => s.id === supplier.id)
    );
  }, [contracts]);

  const statusCounts = contracts.reduce((acc, contract) => {
    acc[contract.status] = (acc[contract.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-2">Contracts</h1>
            <p className="text-slate-400">Manage supplier contracts and relationships</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-2xl text-slate-300 hover:text-white transition-all border border-white/10 flex items-center space-x-2">
              <Icon name="Download" className="w-4 h-4" />
              <span>Export</span>
            </button>
            <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-2xl text-white transition-all flex items-center space-x-2">
              <Icon name="Plus" className="w-4 h-4" />
              <span>New Contract</span>
            </button>
          </div>
        </div>

        {/* Status Overview */}
        <div className="mb-8">
          <StatusOverview contracts={contracts} />
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1">
            <SearchBar
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Search contracts by supplier or contract ID..."
            />
          </div>
          <div className="flex items-center space-x-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 bg-white/5 border border-white/10 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="expired">Expired</option>
              <option value="terminated">Terminated</option>
            </select>
            <select
              value={supplierFilter}
              onChange={(e) => setSupplierFilter(e.target.value)}
              className="px-4 py-2 bg-white/5 border border-white/10 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All Suppliers</option>
              {uniqueSuppliers.map(supplier => (
                <option key={supplier.id} value={supplier.id}>{supplier.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Quick Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          <FilterButton
            active={statusFilter === 'all'}
            onClick={() => setStatusFilter('all')}
            count={contracts.length}
          >
            All Contracts
          </FilterButton>
          <FilterButton
            active={statusFilter === 'active'}
            onClick={() => setStatusFilter('active')}
            count={statusCounts.active || 0}
          >
            Active
          </FilterButton>
          <FilterButton
            active={statusFilter === 'pending'}
            onClick={() => setStatusFilter('pending')}
            count={statusCounts.pending || 0}
          >
            Pending
          </FilterButton>
          <FilterButton
            active={statusFilter === 'expired'}
            onClick={() => setStatusFilter('expired')}
            count={statusCounts.expired || 0}
          >
            Expired
          </FilterButton>
          <FilterButton
            active={statusFilter === 'terminated'}
            onClick={() => setStatusFilter('terminated')}
            count={statusCounts.terminated || 0}
          >
            Terminated
          </FilterButton>
        </div>

        {/* Contracts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredContracts.map((contract) => (
            <ContractCard key={contract.id} contract={contract} />
          ))}
        </div>

        {/* Empty State */}
        {filteredContracts.length === 0 && (
          <div className="text-center py-12">
            <Icon name="FolderOpen" className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <h3 className="text-white text-lg font-medium mb-2">No contracts found</h3>
            <p className="text-slate-400">Try adjusting your search or filter criteria</p>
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