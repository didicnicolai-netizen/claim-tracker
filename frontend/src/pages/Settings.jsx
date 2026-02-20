import React, { useState, useEffect } from 'react';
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

const ToggleSwitch = ({ checked, onChange, label }) => (
  <label className="flex items-center justify-between cursor-pointer">
    <span className="text-slate-300">{label}</span>
    <div className="relative">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      <div className={`w-12 h-6 rounded-full transition-colors ${
        checked ? 'bg-indigo-600' : 'bg-white/20'
      }`}>
        <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`} />
      </div>
    </div>
  </label>
);

const ColorPicker = ({ color, onChange, label }) => (
  <div className="flex items-center justify-between">
    <span className="text-slate-300">{label}</span>
    <div className="flex items-center space-x-2">
      <input
        type="color"
        value={color}
        onChange={onChange}
        className="w-10 h-10 rounded-lg border border-white/20 bg-white/10 cursor-pointer"
      />
      <span className="text-slate-400 text-sm">{color}</span>
    </div>
  </div>
);

const DashboardWidget = ({ widget, isEnabled, onToggle }) => (
  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
    <div className="flex items-center space-x-3">
      <div className={`p-2 rounded-lg ${isEnabled ? 'bg-indigo-600/20' : 'bg-white/10'}`}>
        <Icon name={widget.icon} className={`w-5 h-5 ${isEnabled ? 'text-indigo-400' : 'text-slate-400'}`} />
      </div>
      <div>
        <h4 className="text-white font-medium">{widget.name}</h4>
        <p className="text-slate-400 text-sm">{widget.description}</p>
      </div>
    </div>
    <ToggleSwitch
      checked={isEnabled}
      onChange={() => onToggle(widget.id)}
      label=""
    />
  </div>
);

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [profile, setProfile] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@company.com',
    phone: '+1 (555) 123-4567',
    role: 'Claims Manager',
    department: 'Insurance Operations',
    timezone: 'America/New_York',
    language: 'English'
  });
  
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: false,
    claimStatusChanges: true,
    newClaims: true,
    deadlineReminders: true,
    weeklyReports: false,
    supplierUpdates: true,
    systemAlerts: true
  });
  
  const [dashboard, setDashboard] = useState({
    theme: 'dark',
    primaryColor: '#5E6AD2',
    secondaryColor: '#7C3AED',
    widgets: {
      metrics: true,
      charts: true,
      recentActivity: true,
      supplierPerformance: false,
      claimTimeline: true,
      quickActions: true
    },
    defaultView: 'dashboard',
    itemsPerPage: 25,
    autoRefresh: true,
    refreshInterval: 30
  });
  
  const [exportSettings, setExportSettings] = useState({
    defaultFormat: 'pdf',
    includeCharts: true,
    includeRawData: false,
    includeSummary: true,
    dateFormat: 'MM/DD/YYYY',
    currencyFormat: 'USD',
    paperSize: 'letter',
    orientation: 'portrait'
  });

  const [isSaving, setIsSaving] = useState(false);

  const widgetOptions = [
    { id: 'metrics', name: 'Key Metrics', description: 'Display key performance indicators', icon: 'TrendingUp' },
    { id: 'charts', name: 'Charts & Graphs', description: 'Show interactive data visualizations', icon: 'BarChart3' },
    { id: 'recentActivity', name: 'Recent Activity', description: 'Latest claim updates and actions', icon: 'Clock' },
    { id: 'supplierPerformance', name: 'Supplier Performance', description: 'Supplier metrics and rankings', icon: 'Award' },
    { id: 'claimTimeline', name: 'Claim Timeline', description: 'Timeline of recent claim events', icon: 'Timeline' },
    { id: 'quickActions', name: 'Quick Actions', description: 'Shortcut buttons for common tasks', icon: 'Zap' }
  ];

  useEffect(() => {
    // TODO: connect API endpoint /api/users/profile
    // TODO: connect API endpoint /api/users/preferences
  }, []);

  const handleProfileSave = async () => {
    setIsSaving(true);
    // TODO: connect API endpoint /api/users/profile
    setTimeout(() => {
      setIsSaving(false);
    }, 1500);
  };

  const handleNotificationChange = (key, value) => {
    setNotifications(prev => ({ ...prev, [key]: value }));
  };

  const handleDashboardChange = (key, value) => {
    setDashboard(prev => ({ ...prev, [key]: value }));
  };

  const handleWidgetToggle = (widgetId) => {
    setDashboard(prev => ({
      ...prev,
      widgets: {
        ...prev.widgets,
        [widgetId]: !prev.widgets[widgetId]
      }
    }));
  };

  const handleExportChange = (key, value) => {
    setExportSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">Settings</h1>
          <p className="text-slate-400">Manage your preferences and system configuration</p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center space-x-1 mb-8 overflow-x-auto">
          {[
            { id: 'profile', label: 'Profile', icon: 'User' },
            { id: 'notifications', label: 'Notifications', icon: 'Bell' },
            { id: 'dashboard', label: 'Dashboard', icon: 'Layout' },
            { id: 'export', label: 'Export', icon: 'Download' }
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

        {/* Profile Settings */}
        {activeTab === 'profile' && (
          <div className="max-w-4xl mx-auto">
            <FormSection title="Profile Information">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">First Name</label>
                  <input
                    type="text"
                    value={profile.firstName}
                    onChange={(e) => setProfile(prev => ({ ...prev, firstName: e.target.value }))}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Last Name</label>
                  <input
                    type="text"
                    value={profile.lastName}
                    onChange={(e) => setProfile(prev => ({ ...prev, lastName: e.target.value }))}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Phone</label>
                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => setProfile(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Role</label>
                  <input
                    type="text"
                    value={profile.role}
                    onChange={(e) => setProfile(prev => ({ ...prev, role: e.target.value }))}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Department</label>
                  <input
                    type="text"
                    value={profile.department}
                    onChange={(e) => setProfile(prev => ({ ...prev, department: e.target.value }))}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Timezone</label>
                  <select
                    value={profile.timezone}
                    onChange={(e) => setProfile(prev => ({ ...prev, timezone: e.target.value }))}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="America/New_York">Eastern Time (ET)</option>
                    <option value="America/Chicago">Central Time (CT)</option>
                    <option value="America/Denver">Mountain Time (MT)</option>
                    <option value="America/Los_Angeles">Pacific Time (PT)</option>
                    <option value="Europe/London">London (GMT)</option>
                    <option value="Europe/Paris">Paris (CET)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Language</label>
                  <select
                    value={profile.language}
                    onChange={(e) => setProfile(prev => ({ ...prev, language: e.target.value }))}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="English">English</option>
                    <option value="Spanish">Español</option>
                    <option value="French">Français</option>
                    <option value="German">Deutsch</option>
                  </select>
                </div>
              </div>
              
              <div className="flex justify-end mt-6">
                <button
                  onClick={handleProfileSave}
                  disabled={isSaving}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-white/10 disabled:text-slate-500 rounded-2xl text-white transition-all flex items-center space-x-2"
                >
                  {isSaving ? (
                    <>
                      <Icon name="Loader2" className="w-4 h-4 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Icon name="Save" className="w-4 h-4" />
                      <span>Save Profile</span>
                    </>
                  )}
                </button>
              </div>
            </FormSection>
          </div>
        )}

        {/* Notification Settings */}
        {activeTab === 'notifications' && (
          <div className="max-w-4xl mx-auto">
            <FormSection title="Email Notifications">
              <div className="space-y-4">
                <ToggleSwitch
                  checked={notifications.emailNotifications}
                  onChange={(e) => handleNotificationChange('emailNotifications', e.target.checked)}
                  label="Enable email notifications"
                />
                <ToggleSwitch
                  checked={notifications.weeklyReports}
                  onChange={(e) => handleNotificationChange('weeklyReports', e.target.checked)}
                  label="Weekly summary reports"
                />
              </div>
            </FormSection>

            <FormSection title="Push Notifications">
              <div className="space-y-4">
                <ToggleSwitch
                  checked={notifications.pushNotifications}
                  onChange={(e) => handleNotificationChange('pushNotifications', e.target.checked)}
                  label="Enable push notifications"
                />
                <ToggleSwitch
                  checked={notifications.systemAlerts}
                  onChange={(e) => handleNotificationChange('systemAlerts', e.target.checked)}
                  label="System maintenance alerts"
                />
              </div>
            </FormSection>

            <FormSection title="Claim Notifications">
              <div className="space-y-4">
                <ToggleSwitch
                  checked={notifications.claimStatusChanges}
                  onChange={(e) => handleNotificationChange('claimStatusChanges', e.target.checked)}
                  label="Claim status changes"
                />
                <ToggleSwitch
                  checked={notifications.newClaims}
                  onChange={(e) => handleNotificationChange('newClaims', e.target.checked)}
                  label="New claims submitted"
                />
                <ToggleSwitch
                  checked={notifications.deadlineReminders}
                  onChange={(e) => handleNotificationChange('deadlineReminders', e.target.checked)}
                  label="Deadline reminders"
                />
              </div>
            </FormSection>

            <FormSection title="Supplier Notifications">
              <div className="space-y-4">
                <ToggleSwitch
                  checked={notifications.supplierUpdates}
                  onChange={(e) => handleNotificationChange('supplierUpdates', e.target.checked)}
                  label="Supplier updates and alerts"
                />
              </div>
            </FormSection>
          </div>
        )}

        {/* Dashboard Settings */}
        {activeTab === 'dashboard' && (
          <div className="max-w-4xl mx-auto">
            <FormSection title="Appearance">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Theme</label>
                  <select
                    value={dashboard.theme}
                    onChange={(e) => handleDashboardChange('theme', e.target.value)}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="dark">Dark</option>
                    <option value="light">Light</option>
                    <option value="auto">Auto</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Default View</label>
                  <select
                    value={dashboard.defaultView}
                    onChange={(e) => handleDashboardChange('defaultView', e.target.value)}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="dashboard">Dashboard</option>
                    <option value="claims">Claims List</option>
                    <option value="reports">Reports</option>
                  </select>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ColorPicker
                  color={dashboard.primaryColor}
                  onChange={(e) => handleDashboardChange('primaryColor', e.target.value)}
                  label="Primary Color"
                />
                <ColorPicker
                  color={dashboard.secondaryColor}
                  onChange={(e) => handleDashboardChange('secondaryColor', e.target.value)}
                  label="Secondary Color"
                />
              </div>
            </FormSection>

            <FormSection title="Dashboard Widgets">
              <div className="space-y-4">
                {widgetOptions.map((widget) => (
                  <DashboardWidget
                    key={widget.id}
                    widget={widget}
                    isEnabled={dashboard.widgets[widget.id]}
                    onToggle={handleWidgetToggle}
                  />
                ))}
              </div>
            </FormSection>

            <FormSection title="Display Options">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Items per Page</label>
                  <select
                    value={dashboard.itemsPerPage}
                    onChange={(e) => handleDashboardChange('itemsPerPage', parseInt(e.target.value))}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                    <option value={100}>100</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Auto Refresh Interval</label>
                  <select
                    value={dashboard.refreshInterval}
                    onChange={(e) => handleDashboardChange('refreshInterval', parseInt(e.target.value))}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value={0}>Disabled</option>
                    <option value={30}>30 seconds</option>
                    <option value={60}>1 minute</option>
                    <option value={300}>5 minutes</option>
                    <option value={900}>15 minutes</option>
                  </select>
                </div>
              </div>
              
              <div className="mt-4">
                <ToggleSwitch
                  checked={dashboard.autoRefresh}
                  onChange={(e) => handleDashboardChange('autoRefresh', e.target.checked)}
                  label="Enable auto-refresh"
                />
              </div>
            </FormSection>
          </div>
        )}

        {/* Export Settings */}
        {activeTab === 'export' && (
          <div className="max-w-4xl mx-auto">
            <FormSection title="Default Export Settings">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Default Format</label>
                  <select
                    value={exportSettings.defaultFormat}
                    onChange={(e) => handleExportChange('defaultFormat', e.target.value)}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="pdf">PDF</option>
                    <option value="excel">Excel</option>
                    <option value="csv">CSV</option>
                    <option value="json">JSON</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Paper Size</label>
                  <select
                    value={exportSettings.paperSize}
                    onChange={(e) => handleExportChange('paperSize', e.target.value)}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="letter">Letter (8.5" x 11")</option>
                    <option value="a4">A4 (210mm x 297mm)</option>
                    <option value="legal">Legal (8.5" x 14")</option>
                  </select>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Date Format</label>
                  <select
                    value={exportSettings.dateFormat}
                    onChange={(e) => handleExportChange('dateFormat', e.target.value)}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                    <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                    <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Currency Format</label>
                  <select
                    value={exportSettings.currencyFormat}
                    onChange={(e) => handleExportChange('currencyFormat', e.target.value)}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                    <option value="CAD">CAD (C$)</option>
                  </select>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Orientation</label>
                  <select
                    value={exportSettings.orientation}
                    onChange={(e) => handleExportChange('orientation', e.target.value)}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="portrait">Portrait</option>
                    <option value="landscape">Landscape</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <ToggleSwitch
                    checked={exportSettings.includeCharts}
                    onChange={(e) => handleExportChange('includeCharts', e.target.checked)}
                    label="Include charts and graphs"
                  />
                </div>
              </div>
            </FormSection>

            <FormSection title="Report Content">
              <div className="space-y-4">
                <ToggleSwitch
                  checked={exportSettings.includeRawData}
                  onChange={(e) => handleExportChange('includeRawData', e.target.checked)}
                  label="Include raw data tables"
                />
                <ToggleSwitch
                  checked={exportSettings.includeSummary}
                  onChange={(e) => handleExportChange('includeSummary', e.target.checked)}
                  label="Include executive summary"
                />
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