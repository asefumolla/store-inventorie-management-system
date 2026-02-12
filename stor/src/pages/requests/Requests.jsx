import React, { useState, useEffect } from 'react';
import { 
  ClipboardList, 
  Plus, 
  Eye, 
  Edit2, 
  CheckCircle, 
  XCircle,
  Clock,
  Truck,
  Package,
  Calendar,
  Search,
  Store,
  AlertCircle,
  RefreshCw,
  Filter,
  ChevronDown,
  Download,
  Printer
} from 'lucide-react';
import RequestForm from './RequestForm';
import RequestDetail from './RequestDetail';
import toast from 'react-hot-toast';
import { dummyDataService } from '../../data/dummyData';

// ============== REFACTORED BUTTON COMPONENTS ==============

const Button = ({ 
  children, 
  onClick, 
  disabled = false, 
  loading = false,
  variant = 'primary', 
  size = 'sm',
  icon: Icon,
  iconPosition = 'left',
  className = '',
  ...props 
}) => {
  const variants = {
    primary: 'bg-[#1E3A5F] text-white hover:bg-[#152B45] transition-colors',
    secondary: 'bg-white text-[#475569] border border-[#E2E8F0] hover:bg-[#F8FAFC] hover:text-[#1E3A5F] transition-colors',
    ghost: 'bg-transparent text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#1E3A5F] border border-transparent transition-colors',
    danger: 'bg-white text-[#EF4444] border border-[#FECACA] hover:bg-[#FEF2F2] hover:text-[#DC2626] transition-colors',
    success: 'bg-white text-[#10B981] border border-[#A7F3D0] hover:bg-[#ECFDF5] hover:text-[#059669] transition-colors',
    warning: 'bg-white text-[#F59E0B] border border-[#FDE68A] hover:bg-[#FFFBEB] hover:text-[#D97706] transition-colors',
    info: 'bg-white text-[#3B82F6] border border-[#BFDBFE] hover:bg-[#EFF6FF] hover:text-[#2563EB] transition-colors',
    purple: 'bg-white text-[#8B5CF6] border border-[#DDD6FE] hover:bg-[#F5F3FF] hover:text-[#7C3AED] transition-colors'
  };

  const sizes = {
    xs: 'px-2 py-1 text-xs',
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-5 py-2.5 text-base'
  };

  const iconSizes = {
    xs: 'h-3 w-3',
    sm: 'h-3.5 w-3.5',
    md: 'h-4 w-4',
    lg: 'h-5 w-5'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center font-medium rounded-lg
        transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed
        shadow-[0_1px_2px_0_rgba(0,0,0,0.02)]
        ${variants[variant]} ${sizes[size]} ${className}
      `}
      {...props}
    >
      {loading && (
        <RefreshCw className={`${iconSizes[size]} mr-1.5 animate-spin`} />
      )}
      {!loading && Icon && iconPosition === 'left' && (
        <Icon className={`${iconSizes[size]} mr-1.5`} />
      )}
      {children}
      {!loading && Icon && iconPosition === 'right' && (
        <Icon className={`${iconSizes[size]} ml-1.5`} />
      )}
    </button>
  );
};

const IconButton = ({ 
  icon: Icon, 
  onClick, 
  disabled = false,
  variant = 'ghost',
  size = 'sm',
  label,
  className = '',
  ...props 
}) => {
  const variants = {
    ghost: 'text-[#94A3B8] hover:text-[#1E3A5F] hover:bg-[#F8FAFC] rounded-lg transition-colors',
    primary: 'text-[#1E3A5F] hover:text-[#152B45] hover:bg-[#F1F5F9] rounded-lg transition-colors',
    success: 'text-[#10B981] hover:text-[#059669] hover:bg-[#ECFDF5] rounded-lg transition-colors',
    danger: 'text-[#EF4444] hover:text-[#DC2626] hover:bg-[#FEF2F2] rounded-lg transition-colors',
    warning: 'text-[#F59E0B] hover:text-[#D97706] hover:bg-[#FFFBEB] rounded-lg transition-colors',
    info: 'text-[#3B82F6] hover:text-[#2563EB] hover:bg-[#EFF6FF] rounded-lg transition-colors',
    purple: 'text-[#8B5CF6] hover:text-[#7C3AED] hover:bg-[#F5F3FF] rounded-lg transition-colors'
  };

  const sizes = {
    xs: 'p-1',
    sm: 'p-1.5',
    md: 'p-2',
    lg: 'p-2.5'
  };

  const iconSizes = {
    xs: 'h-3 w-3',
    sm: 'h-3.5 w-3.5',
    md: 'h-4 w-4',
    lg: 'h-5 w-5'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        ${variants[variant]} ${sizes[size]} ${className}
      `}
      title={label}
      {...props}
    >
      <Icon className={iconSizes[size]} />
    </button>
  );
};

const FilterChip = ({ 
  label, 
  active = false, 
  onClick, 
  count,
  className = '' 
}) => {
  return (
    <button
      onClick={onClick}
      className={`
        inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium
        transition-all duration-200
        ${active 
          ? 'bg-[#1E3A5F] text-white border border-[#1E3A5F]' 
          : 'bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0] hover:bg-[#F1F5F9] hover:text-[#1E3A5F]'
        }
        ${className}
      `}
    >
      {label}
      {count !== undefined && (
        <span className={`ml-1 px-1.5 py-0.5 rounded-full text-xs ${active ? 'bg-white text-[#1E3A5F]' : 'bg-[#E2E8F0] text-[#475569]'}`}>
          {count}
        </span>
      )}
    </button>
  );
};

const Badge = ({ 
  children, 
  variant = 'default', 
  icon: Icon,
  size = 'sm',
  className = '' 
}) => {
  const variants = {
    default: 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]',
    primary: 'bg-[#EFF6FF] text-[#1E3A5F] border-[#BFDBFE]',
    success: 'bg-[#ECFDF5] text-[#10B981] border-[#A7F3D0]',
    danger: 'bg-[#FEF2F2] text-[#EF4444] border-[#FECACA]',
    warning: 'bg-[#FFFBEB] text-[#F59E0B] border-[#FDE68A]',
    info: 'bg-[#EFF6FF] text-[#3B82F6] border-[#BFDBFE]',
    purple: 'bg-[#F5F3FF] text-[#8B5CF6] border-[#DDD6FE]'
  };

  const sizes = {
    xs: 'px-1.5 py-0.5 text-xs',
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm'
  };

  const iconSizes = {
    xs: 'h-2.5 w-2.5',
    sm: 'h-3 w-3',
    md: 'h-3.5 w-3.5'
  };

  return (
    <span className={`
      inline-flex items-center rounded-md border font-medium
      ${variants[variant]} ${sizes[size]} ${className}
    `}>
      {Icon && <Icon className={`${iconSizes[size]} mr-1`} />}
      {children}
    </span>
  );
};

const StatCard = ({ label, value, icon: Icon, color = 'blue', trend, unseen }) => {
  const colors = {
    blue: { bg: 'bg-[#EFF6FF]', text: 'text-[#1E3A5F]', border: 'border-[#BFDBFE]' },
    amber: { bg: 'bg-[#FFFBEB]', text: 'text-[#F59E0B]', border: 'border-[#FDE68A]' },
    emerald: { bg: 'bg-[#ECFDF5]', text: 'text-[#10B981]', border: 'border-[#A7F3D0]' },
    indigo: { bg: 'bg-[#EEF2FF]', text: 'text-[#6366F1]', border: 'border-[#C7D2FE]' },
    purple: { bg: 'bg-[#F5F3FF]', text: 'text-[#8B5CF6]', border: 'border-[#DDD6FE]' },
    rose: { bg: 'bg-[#FFF1F2]', text: 'text-[#F43F5E]', border: 'border-[#FFE4E6]' }
  };

  return (
    <div className="bg-white rounded-lg border border-[#E2E8F0] p-3 hover:border-[#1E3A5F]/20 hover:shadow-[0_4px_8px_-4px_rgba(30,58,95,0.08)] transition-all duration-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-[#64748B]">{label}</p>
          <p className="text-lg font-semibold text-[#1E3A5F] mt-0.5">{value}</p>
          {trend && (
            <p className="text-xs text-[#10B981] mt-1 flex items-center">
              <span>↑</span>
              <span className="ml-0.5">{trend}%</span>
            </p>
          )}
          {unseen > 0 && label === 'Pending' && (
            <p className="text-xs font-medium text-[#EF4444] mt-1 flex items-center">
              <span className="w-1 h-1 bg-[#EF4444] rounded-full mr-1"></span>
              {unseen} unseen
            </p>
          )}
        </div>
        <div className={`${colors[color].bg} p-2 rounded-lg`}>
          <Icon className={`h-4 w-4 ${colors[color].text}`} />
        </div>
      </div>
    </div>
  );
};

// ============== MAIN COMPONENT ==============

const Requests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
    processing: 0,
    completed: 0,
    unseen: 0
  });
  
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user')) || {
        id: '1',
        name: 'Admin User',
        role: 'admin',
        email: 'admin@example.com'
      };
    } catch {
      return {
        id: '1',
        name: 'Admin User',
        role: 'admin',
        email: 'admin@example.com'
      };
    }
  });
  
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async (search = '') => {
    try {
      setLoading(true);
      let requestsData;
      
      if (search) {
        requestsData = dummyDataService.searchRequests(search);
      } else {
        requestsData = dummyDataService.getRequests();
      }
      
      if (dateFilter !== 'all') {
        const filterDate = new Date();
        switch(dateFilter) {
          case 'today':
            filterDate.setHours(0, 0, 0, 0);
            requestsData = requestsData.filter(req => new Date(req.requestDate) >= filterDate);
            break;
          case 'week':
            filterDate.setDate(filterDate.getDate() - 7);
            requestsData = requestsData.filter(req => new Date(req.requestDate) >= filterDate);
            break;
          case 'month':
            filterDate.setMonth(filterDate.getMonth() - 1);
            requestsData = requestsData.filter(req => new Date(req.requestDate) >= filterDate);
            break;
        }
      }
      
      setRequests(requestsData);
      calculateStats(requestsData);
    } catch (error) {
      console.error('Error fetching requests:', error);
      toast.error('Failed to fetch requests');
      setRequests([]);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (requestsData) => {
    const stats = {
      total: requestsData.length,
      pending: 0,
      approved: 0,
      rejected: 0,
      processing: 0,
      completed: 0,
      unseen: 0
    };
    
    requestsData.forEach(request => {
      const status = request.status?.toLowerCase();
      if (status === 'pending') stats.pending++;
      if (status === 'approved') stats.approved++;
      if (status === 'rejected') stats.rejected++;
      if (status === 'processing') stats.processing++;
      if (status === 'completed') stats.completed++;
      if (!request.isSeen && user.role !== 'store_staff') stats.unseen++;
    });
    
    setStats(stats);
  };

  const markAsSeen = (id) => {
    setRequests(prev => prev.map(req => 
      req.id === id ? { ...req, isSeen: true } : req
    ));
  };

  const updateRequest = (id, data) => {
    try {
      dummyDataService.updateRequest(id, data);
      toast.success('Request updated successfully');
      fetchRequests();
      return true;
    } catch (error) {
      console.error('Error updating request:', error);
      toast.error('Failed to update request');
      return false;
    }
  };

  const deleteRequest = (id) => {
    try {
      dummyDataService.deleteRequest(id);
      toast.success('Request deleted successfully');
      fetchRequests();
      return true;
    } catch (error) {
      console.error('Error deleting request:', error);
      toast.error('Failed to delete request');
      return false;
    }
  };

  const handleSearch = () => {
    fetchRequests(searchTerm);
  };

  const handleClearSearch = () => {
    setSearchTerm('');
    setDateFilter('all');
    fetchRequests();
  };

  const handleCreate = () => {
    setSelectedRequest(null);
    setIsFormModalOpen(true);
  };

  const handleEdit = (request) => {
    setSelectedRequest(request);
    setIsFormModalOpen(true);
  };

  const handleView = (request) => {
    setSelectedRequest(request);
    setIsDetailModalOpen(true);
    if (!request.isSeen && user.role !== 'store_staff') {
      markAsSeen(request.id);
    }
  };

  const handleStatusUpdate = (status) => {
    if (!selectedRequest) return;
    try {
      dummyDataService.updateRequest(selectedRequest.id, { ...selectedRequest, status });
      toast.success(`Request ${status} successfully`);
      fetchRequests();
      setIsDetailModalOpen(false);
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this request?')) {
      deleteRequest(id);
    }
  };

  const filteredRequests = requests.filter(request => {
    if (statusFilter === 'all') return true;
    return request.status === statusFilter;
  });

  const getStatusBadgeProps = (status) => {
    const map = {
      pending: { variant: 'warning', icon: Clock, label: 'Pending' },
      approved: { variant: 'success', icon: CheckCircle, label: 'Approved' },
      rejected: { variant: 'danger', icon: XCircle, label: 'Rejected' },
      processing: { variant: 'info', icon: Truck, label: 'Processing' },
      completed: { variant: 'purple', icon: CheckCircle, label: 'Completed' }
    };
    return map[status] || map.pending;
  };

  const getUrgencyBadgeProps = (urgency) => {
    const map = {
      low: { variant: 'default', label: 'Low' },
      normal: { variant: 'primary', label: 'Normal' },
      high: { variant: 'warning', label: 'High' },
      critical: { variant: 'danger', label: 'Critical' }
    };
    return map[urgency] || map.normal;
  };

  const getActionButtons = (request) => {
    const actions = [
      {
        icon: Eye,
        label: 'View',
        onClick: () => handleView(request),
        variant: 'primary'
      }
    ];

    if (request.status === 'pending' && (user.role === 'admin' || request.requesterId === user.id)) {
      actions.push({
        icon: Edit2,
        label: 'Edit',
        onClick: () => handleEdit(request),
        variant: 'primary'
      });
    }

    if (['admin', 'warehouse_manager'].includes(user.role)) {
      if (request.status === 'pending') {
        actions.push({
          icon: CheckCircle,
          label: 'Approve',
          onClick: () => updateRequest(request.id, { ...request, status: 'approved' }),
          variant: 'success'
        });
        actions.push({
          icon: XCircle,
          label: 'Reject',
          onClick: () => updateRequest(request.id, { ...request, status: 'rejected' }),
          variant: 'danger'
        });
      } else if (request.status === 'approved') {
        actions.push({
          icon: Truck,
          label: 'Process',
          onClick: () => updateRequest(request.id, { ...request, status: 'processing' }),
          variant: 'info'
        });
      } else if (request.status === 'processing') {
        actions.push({
          icon: CheckCircle,
          label: 'Complete',
          onClick: () => updateRequest(request.id, { ...request, status: 'completed' }),
          variant: 'purple'
        });
      }
    }

    if (user.role === 'admin' || request.requesterId === user.id) {
      actions.push({
        icon: XCircle,
        label: 'Delete',
        onClick: () => handleDelete(request.id),
        variant: 'danger'
      });
    }

    return actions;
  };

  const handleFormSubmitSuccess = () => {
    setIsFormModalOpen(false);
    fetchRequests();
  };

  const statusCounts = {
    pending: stats.pending,
    approved: stats.approved,
    processing: stats.processing,
    completed: stats.completed,
    rejected: stats.rejected
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-white rounded-lg border border-[#E2E8F0] shadow-[0_1px_2px_0_rgba(0,0,0,0.02)]">
              <ClipboardList className="h-5 w-5 text-[#1E3A5F]" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-[#1E3A5F]">Product Requests</h1>
              <p className="text-sm text-[#64748B]">Manage and track inventory requests</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              onClick={() => fetchRequests()}
              disabled={loading}
              variant="secondary"
              size="sm"
              icon={RefreshCw}
              loading={loading}
            >
              Refresh
            </Button>
            <Button
              onClick={handleCreate}
              variant="primary"
              size="sm"
              icon={Plus}
            >
              New Request
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <StatCard 
            label="Total" 
            value={stats.total} 
            icon={ClipboardList} 
            color="blue" 
          />
          <StatCard 
            label="Pending" 
            value={stats.pending} 
            icon={Clock} 
            color="amber" 
            unseen={stats.unseen}
          />
          <StatCard 
            label="Approved" 
            value={stats.approved} 
            icon={CheckCircle} 
            color="emerald" 
          />
          <StatCard 
            label="Processing" 
            value={stats.processing} 
            icon={Truck} 
            color="indigo" 
          />
          <StatCard 
            label="Completed" 
            value={stats.completed} 
            icon={Package} 
            color="purple" 
          />
          <StatCard 
            label="Rejected" 
            value={stats.rejected} 
            icon={XCircle} 
            color="rose" 
          />
        </div>

        {/* Search & Filters */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-5 mb-6 shadow-[0_1px_2px_0_rgba(0,0,0,0.02)]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Search by product, store, or ID..."
                className="w-full pl-9 pr-4 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]/20 focus:border-[#1E3A5F] placeholder:text-[#94A3B8] text-[#1E3A5F]"
              />
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                onClick={() => setShowFilters(!showFilters)}
                variant="secondary"
                size="sm"
                icon={Filter}
              >
                Filters
                <ChevronDown className={`h-3.5 w-3.5 ml-1.5 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </Button>
              
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]/20 focus:border-[#1E3A5F] bg-white text-[#1E3A5F]"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
                <option value="processing">Processing</option>
                <option value="completed">Completed</option>
              </select>
              
              <Button
                onClick={handleSearch}
                disabled={loading}
                variant="primary"
                size="sm"
                icon={Search}
              >
                Search
              </Button>
            </div>
          </div>
          
          {/* Filter Chips */}
          <div className="flex flex-wrap items-center gap-2 mt-4">
            <span className="text-xs font-medium text-[#64748B]">Quick filters:</span>
            <FilterChip 
              label="Pending" 
              active={statusFilter === 'pending'} 
              onClick={() => setStatusFilter(statusFilter === 'pending' ? 'all' : 'pending')}
              count={stats.pending}
            />
            <FilterChip 
              label="Approved" 
              active={statusFilter === 'approved'} 
              onClick={() => setStatusFilter(statusFilter === 'approved' ? 'all' : 'approved')}
              count={stats.approved}
            />
            <FilterChip 
              label="Processing" 
              active={statusFilter === 'processing'} 
              onClick={() => setStatusFilter(statusFilter === 'processing' ? 'all' : 'processing')}
              count={stats.processing}
            />
            <FilterChip 
              label="Completed" 
              active={statusFilter === 'completed'} 
              onClick={() => setStatusFilter(statusFilter === 'completed' ? 'all' : 'completed')}
              count={stats.completed}
            />
          </div>
          
          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-5 pt-5 border-t border-[#E2E8F0]">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#475569] mb-1.5">
                    Date Range
                  </label>
                  <select
                    value={dateFilter}
                    onChange={(e) => {
                      setDateFilter(e.target.value);
                      fetchRequests(searchTerm);
                    }}
                    className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]/20 focus:border-[#1E3A5F] bg-white text-[#1E3A5F]"
                  >
                    <option value="all">All Time</option>
                    <option value="today">Today</option>
                    <option value="week">Last 7 Days</option>
                    <option value="month">Last 30 Days</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-[#475569] mb-1.5">
                    Export
                  </label>
                  <div className="flex items-center gap-2">
                    <Button variant="secondary" size="sm" icon={Download} className="flex-1">
                      CSV
                    </Button>
                    <Button variant="secondary" size="sm" icon={Printer} className="flex-1">
                      Print
                    </Button>
                  </div>
                </div>
                
                {(searchTerm || dateFilter !== 'all') && (
                  <div className="flex items-end">
                    <Button
                      onClick={handleClearSearch}
                      variant="danger"
                      size="sm"
                      icon={XCircle}
                    >
                      Clear filters
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] overflow-hidden shadow-[0_1px_2px_0_rgba(0,0,0,0.02)]">
          {loading ? (
            <div className="flex items-center justify-center h-48">
              <div className="animate-spin rounded-full h-8 w-8 border-3 border-[#E2E8F0] border-t-[#1E3A5F]"></div>
            </div>
          ) : filteredRequests.length === 0 ? (
            <div className="text-center py-16">
              <div className="inline-flex p-4 bg-[#F8FAFC] rounded-full mb-4">
                <ClipboardList className="h-8 w-8 text-[#94A3B8]" />
              </div>
              <h3 className="text-base font-medium text-[#1E3A5F] mb-1">No requests found</h3>
              <p className="text-sm text-[#64748B] mb-5">
                {searchTerm ? 'Try adjusting your search' : 'Create your first request'}
              </p>
              {searchTerm ? (
                <Button
                  onClick={handleClearSearch}
                  variant="secondary"
                  size="sm"
                  icon={XCircle}
                >
                  Clear Search
                </Button>
              ) : (
                <Button
                  onClick={handleCreate}
                  variant="primary"
                  size="sm"
                  icon={Plus}
                >
                  Create Request
                </Button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-[#E2E8F0]">
                <thead className="bg-[#F8FAFC]">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[#64748B] uppercase tracking-wider">Request</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[#64748B] uppercase tracking-wider">Details</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[#64748B] uppercase tracking-wider">Timeline</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[#64748B] uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[#64748B] uppercase tracking-wider">Requester</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[#64748B] uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {filteredRequests.map((request) => {
                    const statusProps = getStatusBadgeProps(request.status);
                    const urgencyProps = getUrgencyBadgeProps(request.urgency);
                    
                    return (
                      <tr key={request.id} className="hover:bg-[#F8FAFC] transition-colors">
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="p-1.5 bg-white rounded border border-[#E2E8F0]">
                              <ClipboardList className="h-3.5 w-3.5 text-[#1E3A5F]" />
                            </div>
                            <div className="ml-2.5">
                              <p className="text-sm font-medium text-[#1E3A5F]">
                                {request.requestNumber || `REQ-${request.id}`}
                              </p>
                              <p className="text-xs text-[#64748B] truncate max-w-[150px]">
                                {request.item || request.productName}
                              </p>
                            </div>
                          </div>
                        </td>
                        
                        <td className="px-4 py-3">
                          <div className="space-y-1">
                            <div className="flex items-center text-xs">
                              <Package className="h-3.5 w-3.5 text-[#64748B] mr-1.5" />
                              <span className="text-[#475569]">{request.quantity || 0} units</span>
                            </div>
                            <div className="flex items-center text-xs">
                              <Store className="h-3.5 w-3.5 text-[#64748B] mr-1.5" />
                              <span className="text-[#475569]">{request.storeName || 'Unknown'}</span>
                            </div>
                          </div>
                        </td>
                        
                        <td className="px-4 py-3">
                          <div className="space-y-1">
                            <div className="flex items-center text-xs">
                              <Calendar className="h-3.5 w-3.5 text-[#64748B] mr-1.5" />
                              <span className="text-[#475569]">
                                {request.requestDate ? new Date(request.requestDate).toLocaleDateString() : 'N/A'}
                              </span>
                            </div>
                            {request.urgency && request.urgency !== 'normal' && (
                              <Badge variant={urgencyProps.variant} size="xs" icon={AlertCircle}>
                                {urgencyProps.label}
                              </Badge>
                            )}
                          </div>
                        </td>
                        
                        <td className="px-4 py-3">
                          <div className="flex items-center">
                            <Badge variant={statusProps.variant} size="sm" icon={statusProps.icon}>
                              {statusProps.label}
                            </Badge>
                            {!request.isSeen && user.role !== 'store_staff' && (
                              <span className="ml-1.5 w-1.5 h-1.5 bg-[#EF4444] rounded-full"></span>
                            )}
                          </div>
                        </td>
                        
                        <td className="px-4 py-3">
                          <div className="flex items-center">
                            <div className="h-6 w-6 rounded-full bg-[#F8FAFC] flex items-center justify-center border border-[#E2E8F0]">
                              <span className="text-xs font-medium text-[#1E3A5F]">
                                {request.requesterName?.charAt(0) || 'U'}
                              </span>
                            </div>
                            <div className="ml-2">
                              <p className="text-xs font-medium text-[#1E3A5F]">
                                {request.requesterName || 'Unknown'}
                              </p>
                              <p className="text-xs text-[#64748B] capitalize">
                                {request.requesterRole?.replace('_', ' ') || 'Staff'}
                              </p>
                            </div>
                          </div>
                        </td>
                        
                        <td className="px-4 py-3">
                          <div className="flex items-center space-x-1">
                            {getActionButtons(request).map((action, i) => (
                              <IconButton
                                key={i}
                                icon={action.icon}
                                onClick={action.onClick}
                                variant={action.variant}
                                size="sm"
                                label={action.label}
                              />
                            ))}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {isFormModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4">
            <div className="fixed inset-0 bg-black/30" onClick={() => setIsFormModalOpen(false)}></div>
            <div className="relative bg-white rounded-lg shadow-xl w-full max-w-lg animate-slideIn">
              <div className="px-5 py-4 border-b border-[#E2E8F0] bg-gradient-to-r from-[#1E3A5F] to-[#152B45]">
                <h2 className="text-sm font-semibold text-white">
                  {selectedRequest ? 'Edit Request' : 'New Request'}
                </h2>
              </div>
              <div className="p-5">
                <RequestForm
                  request={selectedRequest}
                  onSubmitSuccess={handleFormSubmitSuccess}
                  onCancel={() => setIsFormModalOpen(false)}
                  user={user}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {isDetailModalOpen && selectedRequest && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4">
            <div className="fixed inset-0 bg-black/30" onClick={() => setIsDetailModalOpen(false)}></div>
            <div className="relative bg-white rounded-lg shadow-xl w-full max-w-2xl animate-slideIn">
              <div className="px-5 py-4 border-b border-[#E2E8F0] bg-gradient-to-r from-[#1E3A5F] to-[#152B45]">
                <h2 className="text-sm font-semibold text-white">Request Details</h2>
              </div>
              <div className="p-5">
                <RequestDetail
                  request={selectedRequest}
                  onClose={() => setIsDetailModalOpen(false)}
                  onStatusUpdate={handleStatusUpdate}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Requests;