import React, { useState, useEffect, useMemo } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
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

const FilterButton = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-2xl text-sm font-medium transition-all ${
      active
        ? 'bg-indigo-600 text-white shadow-lg'
        : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'
    }`}
  >
    {children}
  </button>
);

const DateRangePicker = ({ startDate, endDate, onStartChange, onEndChange }) => (
  <div className="flex items-center space-x-2">
    <input
      type="date"
      value={startDate}
      onChange={(e) => onStartChange(e.target.value)}
      className="px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
    />
    <span className="text-slate-400">to</span>
    <input
      type="date"
      value={endDate}
      onChange={(e) => onEndChange(e.target.value)}
      className="px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
    />
  </div>
);

const ClaimsTable = ({ claims, selectedClaims, onSelectClaim, onSelectAll }) => {
  const statusColors = {
    pending: 'bg-yellow-500/20 text-yellow-400',
    approved: 'bg-green-500/20 text-green-400',
    rejected: 'bg-red-500/20 text-red-400',
    under_review: 'bg-blue-500/20 text-blue-400'
  };

  return (
    <div className="glass-card rounded-2xl border border-white/10 shadow-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-white/5">
            <tr>
              <th className="px-6 py-4 text-left">
                <input
                  type="checkbox"
                  checked={selectedClaims.length === claims.length && claims.length > 0}
                  onChange={onSelectAll}
                  className="w-4 h-4 rounded border-white/20 bg-white/10 text-indigo-600 focus:ring-indigo-500"
                />
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Claim ID</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Supplier</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Incident Date</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Claim Amount</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Spent Amount</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Location</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {claims.map((claim) => (
              <tr key={claim.id} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4">
                  <input
                    type="checkbox"
                    checked={selectedClaims.includes(claim.id)}
                    onChange={() => onSelectClaim(claim.id)}
                    className="w-4 h-4 rounded border-white/20 bg-white/10 text-indigo-600 focus:ring-indigo-500"
                  />
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">#{claim.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">{claim.supplier}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">{claim.incidentDate}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusColors[claim.status]}`}>
                    {claim.status.replace('_', ' ')}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-white font-medium">${claim.claimAmount.toLocaleString()}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">${claim.spentAmount.toLocaleString()}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">{claim.location}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                      <Icon name="Eye" className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                      <Icon name="Edit" className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                      <Icon name="Trash2" className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  
  return (
    <div className="flex items-center justify-center space-x-2">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <Icon name="ChevronLeft" className="w-4 h-4" />
      </button>
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            currentPage === page
              ? 'bg-indigo-600 text-white'
              : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'
          }`}
        >
          {page}
        </button>
      ))}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <Icon name="ChevronRight" className="w-4 h-4" />
      </button>
    </div>
  );
};

export default function ClaimsList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [supplierFilter, setSupplierFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [minAmount, setMinAmount] = useState('');
  const [maxAmount, setMaxAmount] = useState('');
  const [selectedClaims, setSelectedClaims] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [showFilters, setShowFilters] = useState(false);

  const [claims] = useState([
    {
      id: 'CLM-2024-001',
      supplier: 'Acme Corporation',
      incidentDate: '2024-01-15',
      status: 'pending',
      claimAmount: 45000,
      spentAmount: 42000,
      location: 'New York, NY'
    },
    {
      id: 'CLM-2024-002',
      supplier: 'Global Industries',
      incidentDate: '2024-01-18',
      status: 'approved',
      claimAmount: 78000,
      spentAmount: 75000,
      location: 'Los Angeles, CA'
    },
    {
      id: 'CLM-2024-003',
      supplier: 'Tech Solutions Ltd',
      incidentDate: '2024-01-20',
      status: 'under_review',
      claimAmount: 32000,
      spentAmount: 30000,
      location: 'Chicago, IL'
    },
    {
      id: 'CLM-2024-004',
      supplier: 'Mega Corp',
      incidentDate: '2024-01-22',
      status: 'rejected',
      claimAmount: 15000,
      spentAmount: 12000,
      location: 'Houston, TX'
    },
    {
      id: 'CLM-2024-005',
      supplier: 'StartUp Inc',
      incidentDate: '2024-01-25',
      status: 'pending',
      claimAmount: 89000,
      spentAmount: 85000,
      location: 'Phoenix, AZ'
    },
    {
      id: 'CLM-2024-006',
      supplier: 'Enterprise Co',
      incidentDate: '2024-01-28',
      status: 'approved',
      claimAmount: 125000,
      spentAmount: 118000,
      location: 'Philadelphia, PA'
    },
    {
      id: 'CLM-2024-007',
      supplier: 'Innovation Labs',
      incidentDate: '2024-02-01',
      status: 'under_review',
      claimAmount: 67000,
      spentAmount: 62000,
      location: 'San Antonio, TX'
    },
    {
      id: 'CLM-2024-008',
      supplier: 'Digital Dynamics',
      incidentDate: '2024-02-03',
      status: 'pending',
      claimAmount: 34000,
      spentAmount: 31000,
      location: 'San Diego, CA'
    }
  ]);

  const filteredClaims = useMemo(() => {
    return claims.filter(claim => {
      const matchesSearch = claim.supplier.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           claim.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           claim.location.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || claim.status === statusFilter;
      const matchesSupplier = supplierFilter === 'all' || claim.supplier === supplierFilter;
      const matchesLocation = locationFilter === 'all' || claim.location === locationFilter;
      
      const claimDate = new Date(claim.incidentDate);
      const matchesDateRange = (!startDate || claimDate >= new Date(startDate)) &&
                               (!endDate || claimDate <= new Date(endDate));
      
      const matchesAmountRange = (!minAmount || claim.claimAmount >= parseInt(minAmount)) &&
                                 (!maxAmount || claim.claimAmount <= parseInt(maxAmount));
      
      return matchesSearch && matchesStatus && matchesSupplier && matchesLocation && matchesDateRange && matchesAmountRange;
    });
  }, [claims, searchTerm, statusFilter, supplierFilter, locationFilter, startDate, endDate, minAmount, maxAmount]);

  const paginatedClaims = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredClaims.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredClaims, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredClaims.length / itemsPerPage);

  const handleSelectClaim = (claimId) => {
    setSelectedClaims(prev => 
      prev.includes(claimId) 
        ? prev.filter(id => id !== claimId)
        : [...prev, claimId]
    );
  };

  const handleSelectAll = () => {
    if (selectedClaims.length === paginatedClaims.length) {
      setSelectedClaims([]);
    } else {
      setSelectedClaims(paginatedClaims.map(claim => claim.id));
    }
  };

  const handleExport = (format) => {
    console.log(`Exporting ${selectedClaims.length} claims as ${format}`);
    // TODO: implement export functionality
  };

  const handleBulkAction = (action) => {
    console.log(`Performing ${action} on ${selectedClaims.length} claims`);
    // TODO: implement bulk actions
  };

  const suppliers = [...new Set(claims.map(claim => claim.supplier))];
  const locations = [...new Set(claims.map(claim => claim.location))];

  useEffect(() => {
    // TODO: connect API endpoint /api/claims
    // TODO: connect API endpoint /api/suppliers
  }, []);

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">Claims List</h1>
          <p className="text-slate-400">Manage and track all insurance claims</p>
        </div>

        {/* Search and Actions */}
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1">
            <SearchBar
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Search by claim ID, supplier, or location..."
            />
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-slate-300 hover:text-white transition-all flex items-center space-x-2"
            >
              <Icon name="Filter" className="w-4 h-4" />
              <span>Filters</span>
            </button>
            <button
              onClick={() => handleExport('csv')}
              className="px-4 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-2xl text-white transition-all flex items-center space-x-2"
              disabled={selectedClaims.length === 0}
            >
              <Icon name="Download" className="w-4 h-4" />
              <span>Export</span>
            </button>
            <button className="px-4 py-3 bg-purple-600 hover:bg-purple-700 rounded-2xl text-white transition-all flex items-center space-x-2">
              <Icon name="Plus" className="w-4 h-4" />
              <span>New Claim</span>
            </button>
          </div>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="glass-card rounded-2xl border border-white/10 shadow-lg p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Status</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                  <option value="under_review">Under Review</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Supplier</label>
                <select
                  value={supplierFilter}
                  onChange={(e) => setSupplierFilter(e.target.value)}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="all">All Suppliers</option>
                  {suppliers.map(supplier => (
                    <option key={supplier} value={supplier}>{supplier}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Location</label>
                <select
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="all">All Locations</option>
                  {locations.map(location => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Date Range</label>
                <DateRangePicker
                  startDate={startDate}
                  endDate={endDate}
                  onStartChange={setStartDate}
                  onEndChange={setEndDate}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Min Amount</label>
                <input
                  type="number"
                  value={minAmount}
                  onChange={(e) => setMinAmount(e.target.value)}
                  placeholder="Min amount"
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Max Amount</label>
                <input
                  type="number"
                  value={maxAmount}
                  onChange={(e) => setMaxAmount(e.target.value)}
                  placeholder="Max amount"
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* Bulk Actions */}
        {selectedClaims.length > 0 && (
          <div className="glass-card rounded-2xl border border-white/10 shadow-lg p-4 mb-6">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-300">{selectedClaims.length} claims selected</span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleBulkAction('approve')}
                  className="px-3 py-1 text-sm bg-green-600 hover:bg-green-700 rounded-lg text-white transition-colors"
                >
                  Approve
                </button>
                <button
                  onClick={() => handleBulkAction('reject')}
                  className="px-3 py-1 text-sm bg-red-600 hover:bg-red-700 rounded-lg text-white transition-colors"
                >
                  Reject
                </button>
                <button
                  onClick={() => handleBulkAction('export')}
                  className="px-3 py-1 text-sm bg-white/10 hover:bg-white/20 rounded-lg text-slate-300 hover:text-white transition-colors border border-white/10"
                >
                  Export
                </button>
                <button
                  onClick={() => setSelectedClaims([])}
                  className="px-3 py-1 text-sm text-slate-400 hover:text-white transition-colors"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Claims Table */}
        <div className="mb-6">
          <ClaimsTable
            claims={paginatedClaims}
            selectedClaims={selectedClaims}
            onSelectClaim={handleSelectClaim}
            onSelectAll={handleSelectAll}
          />
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-400">
            Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredClaims.length)} of {filteredClaims.length} claims
          </div>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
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