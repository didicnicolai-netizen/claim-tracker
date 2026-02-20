import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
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

const DateRangePicker = ({ startDate, endDate, onStartChange, onEndChange }) => (
  <div className="flex items-center space-x-2">
    <input
      type="date"
      value={startDate}
      onChange={(e) => onStartChange(e.target.value)}
      className="px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
    />
    <span className="text-slate-400">to</span>
    <input
      type="date"
      value={endDate}
      onChange={(e) => onEndChange(e.target.value)}
      className="px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
    />
  </div>
);

const ReportCard = ({ title, description, icon, onClick, count }) => (
  <div 
    onClick={onClick}
    className="glass-card rounded-2xl border border-white/10 shadow-lg p-6 hover:border-indigo-500/50 transition-all cursor-pointer"
  >
    <div className="flex items-center justify-between mb-4">
      <div className="p-3 bg-indigo-600/20 rounded-lg">
        <Icon name={icon} className="w-6 h-6 text-indigo-400" />
      </div>
      {count !== undefined && (
        <span className="px-3 py-1 bg-indigo-600/20 text-indigo-400 rounded-full text-sm font-medium">
          {count}
        </span>
      )}
    </div>
    <h4 className="text-white font-medium mb-2">{title}</h4>
    <p className="text-slate-400 text-sm">{description}</p>
  </div>
);

const BarChart = ({ data, title }) => {
  const maxValue = Math.max(...data.map(d => d.value));
  
  return (
    <div className="space-y-4">
      <h4 className="text-white font-medium">{title}</h4>
      <div className="space-y-3">
        {data.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <span className="text-slate-400 text-sm w-32 truncate">{item.name}</span>
            <div className="flex-1 mx-3">
              <div className="w-full bg-white/10 rounded-full h-3">
                <div
                  className="bg-indigo-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(item.value / maxValue) * 100}%` }}
                />
              </div>
            </div>
            <span className="text-white text-sm w-16 text-right">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const PieChart = ({ data, title }) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const colors = ['bg-indigo-500', 'bg-purple-500', 'bg-cyan-500', 'bg-green-500', 'bg-yellow-500', 'bg-red-500'];
  
  return (
    <div className="space-y-4">
      <h4 className="text-white font-medium">{title}</h4>
      <div className="flex items-center justify-center">
        <div className="relative w-48 h-48">
          <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 100 100">
            {data.map((item, index) => {
              const percentage = (item.value / total) * 100;
              const circumference = 2 * Math.PI * 40;
              const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`;
              const offset = data.slice(0, index).reduce((sum, prev) => sum + (prev.value / total) * 100, 0) * circumference / 100;
              
              return (
                <circle
                  key={index}
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="20"
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={-offset}
                  className={`${colors[index % colors.length]} text-current`}
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{total}</div>
              <div className="text-xs text-slate-400">Total</div>
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-2">
        {data.map((item, index) => (
          <div key={index} className="flex items-center space-x-3">
            <div className={`w-3 h-3 rounded-full ${colors[index % colors.length]}`} />
            <span className="text-slate-400 text-sm flex-1">{item.name}</span>
            <span className="text-white text-sm">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const LineChart = ({ data, title }) => {
  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const range = maxValue - minValue || 1;
  
  return (
    <div className="space-y-4">
      <h4 className="text-white font-medium">{title}</h4>
      <div className="relative h-48">
        <svg className="w-full h-full" viewBox="0 0 400 200">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#5E6AD2" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#5E6AD2" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          
          {/* Grid lines */}
          {[0, 50, 100, 150, 200].map(y => (
            <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          ))}
          
          {/* Line */}
          <polyline
            fill="none"
            stroke="#5E6AD2"
            strokeWidth="2"
            points={data.map((point, index) => 
              `${(index / (data.length - 1)) * 400},${200 - ((point.value - minValue) / range) * 180}`
            ).join(' ')}
          />
          
          {/* Area fill */}
          <polygon
            fill="url(#lineGradient)"
            points={`0,200 ${data.map((point, index) => 
              `${(index / (data.length - 1)) * 400},${200 - ((point.value - minValue) / range) * 180}`
            ).join(' ')},400,200`}
          />
          
          {/* Data points */}
          {data.map((point, index) => (
            <circle
              key={index}
              cx={(index / (data.length - 1)) * 400}
              cy={200 - ((point.value - minValue) / range) * 180}
              r="4"
              fill="#5E6AD2"
              stroke="#1a1a2e"
              strokeWidth="2"
            />
          ))}
        </svg>
        
        <div className="flex justify-between mt-2">
          {data.map((point, index) => (
            <span key={index} className="text-slate-400 text-xs">
              {point.month}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default function Reports() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [startDate, setStartDate] = useState('2024-01-01');
  const [endDate, setEndDate] = useState('2024-12-31');
  const [supplierData, setSupplierData] = useState([]);
  const [statusData, setStatusData] = useState([]);
  const [financialData, setFinancialData] = useState([]);
  const [resolutionData, setResolutionData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const mockSupplierData = [
    { name: 'Acme Corporation', value: 45 },
    { name: 'Global Industries', value: 32 },
    { name: 'Tech Solutions Ltd', value: 18 },
    { name: 'Mega Corp', value: 67 },
    { name: 'StartUp Inc', value: 8 }
  ];

  const mockStatusData = [
    { name: 'Approved', value: 156 },
    { name: 'Pending', value: 89 },
    { name: 'Under Review', value: 67 },
    { name: 'Rejected', value: 34 }
  ];

  const mockFinancialData = [
    { month: 'Jan', value: 450000 },
    { month: 'Feb', value: 620000 },
    { month: 'Mar', value: 380000 },
    { month: 'Apr', value: 710000 },
    { month: 'May', value: 590000 },
    { month: 'Jun', value: 680000 }
  ];

  const mockResolutionData = [
    { month: 'Jan', value: 14 },
    { month: 'Feb', value: 12 },
    { month: 'Mar', value: 16 },
    { month: 'Apr', value: 11 },
    { month: 'May', value: 13 },
    { month: 'Jun', value: 10 }
  ];

  useEffect(() => {
    // TODO: connect API endpoints
    setSupplierData(mockSupplierData);
    setStatusData(mockStatusData);
    setFinancialData(mockFinancialData);
    setResolutionData(mockResolutionData);
  }, [startDate, endDate]);

  const handleExport = (format) => {
    setIsLoading(true);
    // Simulate export process
    setTimeout(() => {
      console.log(`Exporting report as ${format}`);
      setIsLoading(false);
    }, 2000);
  };

  const handleGenerateReport = () => {
    setIsLoading(true);
    // Simulate report generation
    setTimeout(() => {
      console.log('Generating custom report');
      setIsLoading(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-2">Reports & Analytics</h1>
            <p className="text-slate-400">Comprehensive claims reporting and analysis</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            <DateRangePicker
              startDate={startDate}
              endDate={endDate}
              onStartChange={setStartDate}
              onEndChange={setEndDate}
            />
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center space-x-1 mb-8 overflow-x-auto">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: 'BarChart3' },
            { id: 'builder', label: 'Report Builder', icon: 'Wrench' },
            { id: 'export', label: 'Export Center', icon: 'Download' }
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

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Pre-built Reports */}
            <FormSection title="Pre-built Reports">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                <ReportCard
                  title="Claims by Supplier"
                  description="View claims distribution across all suppliers"
                  icon="Building"
                  onClick={() => {}}
                  count={5}
                />
                <ReportCard
                  title="Claims by Status"
                  description="Analyze claims by current status"
                  icon="PieChart"
                  onClick={() => {}}
                  count={4}
                />
                <ReportCard
                  title="Financial Impact"
                  description="Track financial impact over time"
                  icon="TrendingUp"
                  onClick={() => {}}
                />
                <ReportCard
                  title="Resolution Time Analysis"
                  description="Average resolution time trends"
                  icon="Clock"
                  onClick={() => {}}
                />
                <ReportCard
                  title="Monthly Summary"
                  description="Monthly claims summary report"
                  icon="Calendar"
                  onClick={() => {}}
                />
                <ReportCard
                  title="Supplier Performance"
                  description="Supplier performance metrics"
                  icon="Award"
                  onClick={() => {}}
                />
              </div>
            </FormSection>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <FormSection title="Claims by Supplier">
                <BarChart data={supplierData} title="Number of Claims" />
              </FormSection>
              
              <FormSection title="Claims by Status">
                <PieChart data={statusData} title="Claim Status Distribution" />
              </FormSection>
              
              <FormSection title="Financial Impact Over Time">
                <LineChart data={financialData} title="Claim Value ($)" />
              </FormSection>
              
              <FormSection title="Average Resolution Time">
                <LineChart data={resolutionData} title="Days to Resolution" />
              </FormSection>
            </div>
          </div>
        )}

        {/* Report Builder Tab */}
        {activeTab === 'builder' && (
          <div className="max-w-4xl mx-auto">
            <FormSection title="Custom Report Builder">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Report Type</label>
                    <select className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                      <option value="">Select report type</option>
                      <option value="summary">Summary Report</option>
                      <option value="detailed">Detailed Report</option>
                      <option value="comparative">Comparative Analysis</option>
                      <option value="trend">Trend Analysis</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Group By</label>
                    <select className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                      <option value="">Select grouping</option>
                      <option value="supplier">Supplier</option>
                      <option value="status">Status</option>
                      <option value="month">Month</option>
                      <option value="quarter">Quarter</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Include Metrics</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {[
                      'Total Claims',
                      'Total Value',
                      'Average Resolution Time',
                      'Approval Rate',
                      'Active Claims',
                      'Monthly Trend'
                    ].map((metric) => (
                      <label key={metric} className="flex items-center space-x-2">
                        <input type="checkbox" className="rounded border-white/20 bg-white/10 text-indigo-600 focus:ring-indigo-500" />
                        <span className="text-slate-300 text-sm">{metric}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Filters</label>
                  <div className="space-y-3">
                    <select className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                      <option value="">All Suppliers</option>
                      <option value="acme">Acme Corporation</option>
                      <option value="global">Global Industries</option>
                    </select>
                    
                    <select className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                      <option value="">All Statuses</option>
                      <option value="approved">Approved</option>
                      <option value="pending">Pending</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Report Name</label>
                  <input
                    type="text"
                    placeholder="Enter report name"
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                
                <div className="flex justify-end space-x-4">
                  <button className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-2xl text-slate-300 hover:text-white transition-all border border-white/10">
                    Save Template
                  </button>
                  <button
                    onClick={handleGenerateReport}
                    disabled={isLoading}
                    className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-white/10 disabled:text-slate-500 rounded-2xl text-white transition-all flex items-center space-x-2"
                  >
                    {isLoading ? (
                      <>
                        <Icon name="Loader2" className="w-4 h-4 animate-spin" />
                        <span>Generating...</span>
                      </>
                    ) : (
                      <>
                        <Icon name="FileText" className="w-4 h-4" />
                        <span>Generate Report</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </FormSection>
          </div>
        )}

        {/* Export Tab */}
        {activeTab === 'export' && (
          <div className="max-w-2xl mx-auto">
            <FormSection title="Export Reports">
              <div className="space-y-6">
                <div>
                  <h4 className="text-white font-medium mb-3">Export Format</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { format: 'PDF', icon: 'FileText', color: 'red' },
                      { format: 'Excel', icon: 'FileSpreadsheet', color: 'green' },
                      { format: 'CSV', icon: 'File', color: 'blue' },
                      { format: 'JSON', icon: 'Code', color: 'purple' }
                    ].map(({ format, icon, color }) => (
                      <button
                        key={format}
                        onClick={() => handleExport(format.toLowerCase())}
                        disabled={isLoading}
                        className={`p-4 glass-card rounded-xl border border-white/10 hover:border-${color}-500/50 transition-all disabled:opacity-50`}
                      >
                        <Icon name={icon} className={`w-8 h-8 text-${color}-400 mx-auto mb-2`} />
                        <p className="text-white text-sm font-medium">{format}</p>
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-white font-medium mb-3">Export Options</h4>
                  <div className="space-y-3">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded border-white/20 bg-white/10 text-indigo-600 focus:ring-indigo-500" defaultChecked />
                      <span className="text-slate-300 text-sm">Include charts and graphs</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded border-white/20 bg-white/10 text-indigo-600 focus:ring-indigo-500" defaultChecked />
                      <span className="text-slate-300 text-sm">Include raw data</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded border-white/20 bg-white/10 text-indigo-600 focus:ring-indigo-500" />
                      <span className="text-slate-300 text-sm">Include executive summary</span>
                    </label>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-white font-medium mb-3">Recent Exports</h4>
                  <div className="space-y-2">
                    {[
                      { name: 'Monthly Claims Summary - January 2024.pdf', date: '2 hours ago', size: '2.3 MB' },
                      { name: 'Supplier Performance Report.xlsx', date: '1 day ago', size: '1.8 MB' },
                      { name: 'Claims Status Analysis.csv', date: '3 days ago', size: '856 KB' }
                    ].map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                        <div className="flex items-center space-x-3">
                          <Icon name="FileText" className="w-5 h-5 text-indigo-400" />
                          <div>
                            <p className="text-white text-sm">{file.name}</p>
                            <p className="text-slate-400 text-xs">{file.date} • {file.size}</p>
                          </div>
                        </div>
                        <button className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                          <Icon name="Download" className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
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