import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const SupplierCard = ({ supplier }) => {
  const riskColors = {
    'A+': 'bg-green-500/20 text-green-400',
    'A': 'bg-green-500/20 text-green-400',
    'B+': 'bg-yellow-500/20 text-yellow-400',
    'B': 'bg-yellow-500/20 text-yellow-400',
    'C': 'bg-orange-500/20 text-orange-400',
    'D': 'bg-red-500/20 text-red-400'
  };

  const getPerformanceColor = (score) => {
    if (score >= 90) return 'text-green-400';
    if (score >= 70) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="glass-card rounded-2xl border border-white/10 shadow-lg p-6 hover:border-indigo-500/50 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-indigo-600/20 rounded-xl flex items-center justify-center">
            <Icon name="Building" className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <h3 className="text-white font-semibold">{supplier.name}</h3>
            <p className="text-slate-400 text-sm">{supplier.industry}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${riskColors[supplier.riskRating]}`}>
          {supplier.riskRating}
        </span>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between">
          <span className="text-slate-400 text-sm">Total Claims</span>
          <span className="text-white font-medium">{supplier.totalClaims}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-400 text-sm">Total Claims Value</span>
          <span className="text-white font-medium">${supplier.totalClaimValue?.toLocaleString()}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-400 text-sm">Avg Resolution Time</span>
          <span className="text-white text-sm">{supplier.avgResolutionTime}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-400 text-sm">Active Claims</span>
          <span className="text-white font-medium">{supplier.activeClaims}</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-white/10">
        <Link
          to={`/suppliers/${supplier.id}`}
          className="text-indigo-400 hover:text-indigo-300 text-sm font-medium transition-colors flex items-center space-x-1"
        >
          <span>View Details</span>
          <Icon name="ArrowRight" className="w-4 h-4" />
        </Link>
        <div className="flex items-center space-x-2">
          <span className={`text-sm font-medium ${getPerformanceColor(supplier.performanceScore)}`}>
            {supplier.performanceScore}%
          </span>
          <span className="text-slate-400 text-xs">Performance</span>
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

const PerformanceMetrics = ({ suppliers }) => {
  const totalSuppliers = suppliers.length;
  const totalClaims = suppliers.reduce((sum, s) => sum + s.totalClaims, 0);
  const totalValue = suppliers.reduce((sum, s) => sum + s.totalClaimValue, 0);
  const avgPerformance = suppliers.reduce((sum, s) => sum + s.performanceScore, 0) / totalSuppliers;

  const highPerformers = suppliers.filter(s => s.performanceScore >= 90).length;
  const mediumRisk = suppliers.filter(s => s.riskRating === 'B' || s.riskRating === 'B+').length;
  const highRisk = suppliers.filter(s => s.riskRating === 'C' || s.riskRating === 'D').length;

  return (
    <div className="glass-card rounded-2xl border border-white/10 shadow-lg p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Performance Overview</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center">
          <div className="text-2xl font-bold text-white">{totalSuppliers}</div>
          <div className="text-xs text-slate-400">Total Suppliers</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-white">{totalClaims}</div>
          <div className="text-xs text-slate-400">Total Claims</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-white">${totalValue?.toLocaleString()}</div>
          <div className="text-xs text-slate-400">Total Value</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-green-400">{avgPerformance?.toFixed(0)}%</div>
          <div className="text-xs text-slate-400">Avg Performance</div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-slate-400">High Performers (90%+)</span>
          <span className="text-green-400 font-medium">{highPerformers}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-400">Medium Risk (B rated)</span>
          <span className="text-yellow-400 font-medium">{mediumRisk}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-400">High Risk (C/D rated)</span>
          <span className="text-red-400 font-medium">{highRisk}</span>
        </div>
      </div>
    </div>
  );
};

export default function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [riskFilter, setRiskFilter] = useState('all');
  const [industryFilter, setIndustryFilter] = useState('all');
  const [performanceFilter, setPerformanceFilter] = useState('all');

  const mockSuppliers = [
    {
      id: 'SUP-001',
      name: 'Acme Corporation',
      industry: 'Manufacturing',
      totalClaims: 45,
      totalClaimValue: 1250000,
      avgResolutionTime: '14 days',
      activeClaims: 8,
      riskRating: 'A+',
      performanceScore: 95,
      contactEmail: 'claims@acme.com',
      contactPhone: '+1 (555) 123-4567',
      location: 'New York, NY'
    },
    {
      id: 'SUP-002',
      name: 'Global Industries',
      industry: 'Logistics',
      totalClaims: 32,
      totalClaimValue: 890000,
      avgResolutionTime: '21 days',
      activeClaims: 5,
      riskRating: 'A',
      performanceScore: 88,
      contactEmail: 'risk@globalind.com',
      contactPhone: '+1 (555) 987-6543',
      location: 'Los Angeles, CA'
    },
    {
      id: 'SUP-003',
      name: 'Tech Solutions Ltd',
      industry: 'Technology',
      totalClaims: 18,
      totalClaimValue: 450000,
      avgResolutionTime: '12 days',
      activeClaims: 3,
      riskRating: 'B+',
      performanceScore: 82,
      contactEmail: 'insurance@techsol.com',
      contactPhone: '+1 (555) 456-7890',
      location: 'Chicago, IL'
    },
    {
      id: 'SUP-004',
      name: 'Mega Corp',
      industry: 'Retail',
      totalClaims: 67,
      totalClaimValue: 2100000,
      avgResolutionTime: '28 days',
      activeClaims: 12,
      riskRating: 'B',
      performanceScore: 75,
      contactEmail: 'claims@megacorp.com',
      contactPhone: '+1 (555) 321-0987',
      location: 'Houston, TX'
    },
    {
      id: 'SUP-005',
      name: 'StartUp Inc',
      industry: 'Technology',
      totalClaims: 8,
      totalClaimValue: 125000,
      avgResolutionTime: '8 days',
      activeClaims: 2,
      riskRating: 'A',
      performanceScore: 92,
      contactEmail: 'legal@startup.com',
      contactPhone: '+1 (555) 654-3210',
      location: 'Phoenix, AZ'
    },
    {
      id: 'SUP-006',
      name: 'Enterprise Co',
      industry: 'Manufacturing',
      totalClaims: 89,
      totalClaimValue: 3200000,
      avgResolutionTime: '35 days',
      activeClaims: 15,
      riskRating: 'C',
      performanceScore: 68,
      contactEmail: 'risk@enterprise.com',
      contactPhone: '+1 (555) 789-0123',
      location: 'Philadelphia, PA'
    }
  ];

  useEffect(() => {
    // TODO: connect API endpoint /api/suppliers
    // TODO: connect API endpoint /api/suppliers/metrics
    setSuppliers(mockSuppliers);
  }, []);

  const filteredSuppliers = useMemo(() => {
    return suppliers.filter(supplier => {
      const matchesSearch = supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           supplier.industry.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           supplier.location.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesRisk = riskFilter === 'all' || supplier.riskRating === riskFilter;
      const matchesIndustry = industryFilter === 'all' || supplier.industry === industryFilter;
      
      let matchesPerformance = true;
      if (performanceFilter === 'high') {
        matchesPerformance = supplier.performanceScore >= 90;
      } else if (performanceFilter === 'medium') {
        matchesPerformance = supplier.performanceScore >= 70 && supplier.performanceScore < 90;
      } else if (performanceFilter === 'low') {
        matchesPerformance = supplier.performanceScore < 70;
      }
      
      return matchesSearch && matchesRisk && matchesIndustry && matchesPerformance;
    });
  }, [suppliers, searchTerm, riskFilter, industryFilter, performanceFilter]);

  const uniqueIndustries = useMemo(() => {
    const industries = suppliers.map(s => s.industry);
    return [...new Set(industries)];
  }, [suppliers]);

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-2">Suppliers</h1>
            <p className="text-slate-400">Manage supplier relationships and performance</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-2xl text-slate-300 hover:text-white transition-all border border-white/10 flex items-center space-x-2">
              <Icon name="Download" className="w-4 h-4" />
              <span>Export</span>
            </button>
            <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-2xl text-white transition-all flex items-center space-x-2">
              <Icon name="Plus" className="w-4 h-4" />
              <span>Add Supplier</span>
            </button>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="mb-8">
          <PerformanceMetrics suppliers={suppliers} />
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1">
            <SearchBar
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Search suppliers by name, industry, or location..."
            />
          </div>
          <div className="flex items-center space-x-2">
            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              className="px-4 py-2 bg-white/5 border border-white/10 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All Risk Ratings</option>
              <option value="A+">A+</option>
              <option value="A">A</option>
              <option value="B+">B+</option>
              <option value="B">B</option>
              <option value="C">C</option>
              <option value="D">D</option>
            </select>
            <select
              value={industryFilter}
              onChange={(e) => setIndustryFilter(e.target.value)}
              className="px-4 py-2 bg-white/5 border border-white/10 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All Industries</option>
              {uniqueIndustries.map(industry => (
                <option key={industry} value={industry}>{industry}</option>
              ))}
            </select>
            <select
              value={performanceFilter}
              onChange={(e) => setPerformanceFilter(e.target.value)}
              className="px-4 py-2 bg-white/5 border border-white/10 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All Performance</option>
              <option value="high">High (90%+)</option>
              <option value="medium">Medium (70-89%)</option>
              <option value="low">Low (&lt;70%)</option>
            </select>
          </div>
        </div>

        {/* Quick Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          <FilterButton
            active={riskFilter === 'all'}
            onClick={() => setRiskFilter('all')}
            count={suppliers.length}
          >
            All Suppliers
          </FilterButton>
          <FilterButton
            active={riskFilter === 'A+' || riskFilter === 'A'}
            onClick={() => setRiskFilter(riskFilter === 'A+' || riskFilter === 'A' ? 'all' : 'A')}
            count={suppliers.filter(s => s.riskRating === 'A+' || s.riskRating === 'A').length}
          >
            Low Risk
          </FilterButton>
          <FilterButton
            active={riskFilter === 'B+' || riskFilter === 'B'}
            onClick={() => setRiskFilter(riskFilter === 'B+' || riskFilter === 'B' ? 'all' : 'B')}
            count={suppliers.filter(s => s.riskRating === 'B+' || s.riskRating === 'B').length}
          >
            Medium Risk
          </FilterButton>
          <FilterButton
            active={riskFilter === 'C' || riskFilter === 'D'}
            onClick={() => setRiskFilter(riskFilter === 'C' || riskFilter === 'D' ? 'all' : 'C')}
            count={suppliers.filter(s => s.riskRating === 'C' || s.riskRating === 'D').length}
          >
            High Risk
          </FilterButton>
        </div>

        {/* Suppliers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSuppliers.map((supplier) => (
            <SupplierCard key={supplier.id} supplier={supplier} />
          ))}
        </div>

        {/* Empty State */}
        {filteredSuppliers.length === 0 && (
          <div className="text-center py-12">
            <Icon name="Users" className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <h3 className="text-white text-lg font-medium mb-2">No suppliers found</h3>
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