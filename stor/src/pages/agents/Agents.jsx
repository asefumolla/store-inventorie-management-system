import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Users, 
  Phone, 
  Mail, 
  MapPin, 
  Briefcase, 
  Edit2, 
  Trash2, 
  Eye,
  Search,
  Filter,
  DollarSign,
  TrendingUp,
  User,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Award,
  Target,
  Star,
  X,
  CheckCircle,
  AlertCircle,
  Clock
} from 'lucide-react';
import toast from 'react-hot-toast';
import { dummyDataService } from '../../data/dummyData';

const Agents = () => {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    type: 'sales',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    country: '',
    postalCode: '',
    territory: '',
    joinDate: new Date().toISOString().split('T')[0],
    commission: 5,
    commissionRate: 5,
    targetAmount: '',
    totalSales: 0,
    commissionEarned: 0,
    status: 'active',
    notes: '',
  });

  const itemsPerPage = 10;

  useEffect(() => {
    fetchAgents();
  }, []);

  const fetchAgents = async () => {
    setLoading(true);
    try {
      const data = dummyDataService.getAgents();
      setAgents(data);
    } catch (error) {
      console.error('Error fetching agents:', error);
      toast.error('Failed to load agents');
      setAgents([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  const handleEdit = (agent) => {
    setSelectedAgent(agent);
    setFormData({
      name: agent.name || '',
      code: agent.code || '',
      type: agent.type || 'sales',
      email: agent.email || '',
      phone: agent.phone || '',
      address: agent.address || '',
      city: agent.city || '',
      state: agent.state || '',
      country: agent.country || '',
      postalCode: agent.postalCode || '',
      territory: agent.territory || agent.city || '',
      joinDate: agent.joinDate || new Date().toISOString().split('T')[0],
      commission: agent.commission || agent.commissionRate || 5,
      commissionRate: agent.commissionRate || agent.commission || 5,
      targetAmount: agent.targetAmount || '',
      totalSales: agent.totalSales || 0,
      commissionEarned: agent.commissionEarned || 0,
      status: agent.status || 'active',
      notes: agent.notes || '',
    });
    setIsModalOpen(true);
  };

  const handleDelete = (agent) => {
    if (window.confirm(`Delete agent "${agent.name}"? This action cannot be undone.`)) {
      try {
        dummyDataService.deleteAgent(agent.id);
        toast.success('Agent deleted successfully');
        fetchAgents();
      } catch (error) {
        toast.error('Failed to delete agent');
      }
    }
  };

  const handleView = (agent) => {
    toast.success(`Viewing agent: ${agent.name}`);
  };

  const handleCreate = () => {
    setSelectedAgent(null);
    setFormData({
      name: '',
      code: '',
      type: 'sales',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      country: '',
      postalCode: '',
      territory: '',
      joinDate: new Date().toISOString().split('T')[0],
      commission: 5,
      commissionRate: 5,
      targetAmount: '',
      totalSales: 0,
      commissionEarned: 0,
      status: 'active',
      notes: '',
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    try {
      const agentData = {
        ...formData,
        commission: parseFloat(formData.commission),
        commissionRate: parseFloat(formData.commission),
        targetAmount: parseFloat(formData.targetAmount) || 0,
        totalSales: parseFloat(formData.totalSales) || 0,
        commissionEarned: parseFloat(formData.commissionEarned) || 0,
      };

      if (selectedAgent) {
        dummyDataService.updateAgent(selectedAgent.id, agentData);
        toast.success('Agent updated successfully');
      } else {
        dummyDataService.createAgent(agentData);
        toast.success('Agent created successfully');
      }
      
      setIsModalOpen(false);
      fetchAgents();
    } catch (error) {
      console.error('Error saving agent:', error);
      toast.error('Failed to save agent');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Filter agents
  const filteredAgents = agents.filter(agent => {
    const matchesSearch = !searchTerm || 
      agent.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.phone?.includes(searchTerm) ||
      agent.territory?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.code?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || agent.status === statusFilter;
    const matchesType = typeFilter === 'all' || agent.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const totalPages = Math.ceil(filteredAgents.length / itemsPerPage);
  const paginatedAgents = filteredAgents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const stats = {
    total: agents.length,
    active: agents.filter(a => a.status === 'active').length,
    inactive: agents.filter(a => a.status === 'inactive').length,
    sales: agents.filter(a => a.type === 'sales').length,
    distributors: agents.filter(a => a.type === 'distributor').length,
    affiliates: agents.filter(a => a.type === 'affiliate').length,
    brokers: agents.filter(a => a.type === 'broker').length,
    totalSales: agents.reduce((sum, a) => sum + (a.totalSales || 0), 0),
    totalCommission: agents.reduce((sum, a) => sum + (a.commissionEarned || 0), 0),
  };

  const agentTypes = [
    { value: 'sales', label: 'Sales Agent', icon: 'User', color: 'emerald' },
    { value: 'distributor', label: 'Distributor', icon: 'Briefcase', color: 'purple' },
    { value: 'affiliate', label: 'Affiliate', icon: 'Users', color: 'indigo' },
    { value: 'broker', label: 'Broker', icon: 'Award', color: 'orange' },
  ];

  const statusColors = {
    active: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20',
    inactive: 'bg-slate-100 text-slate-700 ring-1 ring-slate-600/20',
    pending: 'bg-amber-50 text-amber-700 ring-1 ring-amber-600/20',
    suspended: 'bg-rose-50 text-rose-700 ring-1 ring-rose-600/20',
  };

  const typeColors = {
    sales: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20',
    distributor: 'bg-purple-50 text-purple-700 ring-1 ring-purple-600/20',
    affiliate: 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600/20',
    broker: 'bg-orange-50 text-orange-700 ring-1 ring-orange-600/20',
  };

  return (
    <div className="space-y-6 bg-[#F8FAFC] p-6 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0A2E36]">Sales Agents</h1>
          <p className="text-[#5A6872]">Manage sales team performance and territories</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={handleCreate}
            className="flex items-center px-4 py-2.5 bg-gradient-to-r from-[#7AB7B4] to-[#5FA3A0] text-white rounded-lg hover:from-[#5FA3A0] hover:to-[#4A8C89] transition-all duration-300 shadow-lg shadow-[#7AB7B4]/20"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Agent
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-6 border-l-4 border-[#7AB7B4] hover:shadow-md transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#5A6872]">Total Agents</p>
              <p className="text-2xl font-bold text-[#0A2E36]">{stats.total}</p>
              <div className="flex items-center mt-1">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mr-1"></div>
                <span className="text-xs font-medium text-emerald-600">{stats.active} active</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-[#7AB7B4]/10 rounded-lg flex items-center justify-center">
              <Users className="h-6 w-6 text-[#7AB7B4]" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-6 border-l-4 border-emerald-500 hover:shadow-md transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#5A6872]">Total Sales</p>
              <p className="text-2xl font-bold text-[#0A2E36]">
                ${stats.totalSales.toLocaleString()}
              </p>
              <p className="text-xs text-emerald-600 font-medium mt-1">
                <TrendingUp className="h-3 w-3 inline mr-1" />
                +12.5% vs last month
              </p>
            </div>
            <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-emerald-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-6 border-l-4 border-purple-500 hover:shadow-md transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#5A6872]">Commission Paid</p>
              <p className="text-2xl font-bold text-[#0A2E36]">
                ${stats.totalCommission.toLocaleString()}
              </p>
              <p className="text-xs text-purple-600 font-medium mt-1">
                <DollarSign className="h-3 w-3 inline mr-1" />
                Avg. ${(stats.totalCommission / (stats.active || 1)).toFixed(0)} per agent
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
              <DollarSign className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-6 border-l-4 border-amber-500 hover:shadow-md transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#5A6872]">Team Breakdown</p>
              <div className="flex items-center space-x-2 mt-2">
                <span className="text-xs px-2 py-1 bg-emerald-50 text-emerald-700 rounded-full ring-1 ring-emerald-600/20 flex items-center">
                  <User className="h-3 w-3 mr-1" />
                  Sales: {stats.sales}
                </span>
                <span className="text-xs px-2 py-1 bg-purple-50 text-purple-700 rounded-full ring-1 ring-purple-600/20 flex items-center">
                  <Briefcase className="h-3 w-3 mr-1" />
                  Dist: {stats.distributors}
                </span>
              </div>
            </div>
            <div className="w-12 h-12 bg-amber-50 rounded-lg flex items-center justify-center">
              <Award className="h-6 w-6 text-amber-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-5">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {/* Search */}
          <div className="relative md:col-span-2">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-[#7AB7B4]" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#7AB7B4] focus:border-transparent outline-none placeholder-[#94A3B8] text-[#0A2E36]"
              placeholder="Search by name, email, phone, or territory..."
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Filter className="h-5 w-5 text-[#7AB7B4]" />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="block w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#7AB7B4] focus:border-transparent outline-none text-[#0A2E36] appearance-none"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="pending">Pending</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>

          {/* Type Filter */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Briefcase className="h-5 w-5 text-[#7AB7B4]" />
            </div>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="block w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#7AB7B4] focus:border-transparent outline-none text-[#0A2E36] appearance-none"
            >
              <option value="all">All Types</option>
              {agentTypes.map(type => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>
          </div>

          {/* Clear Filters */}
          <div>
            <button
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('all');
                setTypeFilter('all');
                setCurrentPage(1);
              }}
              className="w-full px-4 py-2.5 border border-[#E2E8F0] bg-white text-[#7AB7B4] rounded-lg hover:bg-[#F0F7F7] transition-all duration-300 font-medium flex items-center justify-center"
            >
              <X className="h-4 w-4 mr-2" />
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Agents Table */}
      {loading ? (
        <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-[#E2E8F0]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#7AB7B4] mx-auto"></div>
          <p className="mt-4 text-[#5A6872] font-medium">Loading agent profiles...</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[#E2E8F0]">
              <thead className="bg-[#F8FAFC]">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#5A6872] uppercase tracking-wider">
                    Agent
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#5A6872] uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#5A6872] uppercase tracking-wider">
                    Territory
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#5A6872] uppercase tracking-wider">
                    Performance
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#5A6872] uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#5A6872] uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-[#5A6872] uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-[#E2E8F0]">
                {paginatedAgents.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center">
                        <div className="w-20 h-20 bg-[#7AB7B4]/10 rounded-full flex items-center justify-center mb-4">
                          <Users className="h-10 w-10 text-[#7AB7B4]" />
                        </div>
                        <p className="text-lg font-medium text-[#0A2E36]">No agents found</p>
                        <p className="text-sm text-[#5A6872] mt-1">Get started by adding your first sales agent</p>
                        <button
                          onClick={handleCreate}
                          className="mt-4 px-4 py-2.5 bg-gradient-to-r from-[#7AB7B4] to-[#5FA3A0] text-white rounded-lg hover:from-[#5FA3A0] hover:to-[#4A8C89] transition-all duration-300 shadow-lg shadow-[#7AB7B4]/20 flex items-center"
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          Add Your First Agent
                        </button>
                      </div>
                    </td>
                  </tr>
                ) : (
                  paginatedAgents.map((agent) => (
                    <tr key={agent.id} className="hover:bg-[#F8FAFC] transition-colors duration-200">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0">
                            <div className="w-10 h-10 bg-gradient-to-br from-[#7AB7B4] to-[#5FA3A0] rounded-full flex items-center justify-center shadow-md shadow-[#7AB7B4]/20">
                              <User className="h-5 w-5 text-white" />
                            </div>
                          </div>
                          <div className="ml-4">
                            <p className="text-sm font-semibold text-[#0A2E36]">{agent.name}</p>
                            <p className="text-xs text-[#5FA3A0] font-mono">{agent.code}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="space-y-1.5">
                          <div className="flex items-center text-sm">
                            <Mail className="h-4 w-4 text-[#7AB7B4] mr-2 flex-shrink-0" />
                            <span className="text-[#2D4A53]">{agent.email}</span>
                          </div>
                          <div className="flex items-center text-sm">
                            <Phone className="h-4 w-4 text-[#7AB7B4] mr-2 flex-shrink-0" />
                            <span className="text-[#2D4A53]">{agent.phone}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 text-[#7AB7B4] mr-2 flex-shrink-0" />
                          <span className="text-sm font-medium text-[#0A2E36]">
                            {agent.territory || agent.city || 'Unassigned'}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="space-y-1.5">
                          <div className="flex items-center">
                            <TrendingUp className="h-4 w-4 text-emerald-600 mr-2" />
                            <span className="text-sm font-semibold text-[#0A2E36]">
                              ${(agent.totalSales || 0).toLocaleString()}
                            </span>
                          </div>
                          <div className="flex items-center">
                            <DollarSign className="h-3 w-3 text-purple-600 mr-2" />
                            <span className="text-xs text-[#5A6872]">
                              Commission: {agent.commission || agent.commissionRate || 5}%
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1.5 text-xs font-medium rounded-full flex items-center w-fit ${
                          typeColors[agent.type] || 'bg-slate-100 text-slate-700 ring-1 ring-slate-600/20'
                        }`}>
                          {agent.type === 'sales' && <User className="h-3 w-3 mr-1" />}
                          {agent.type === 'distributor' && <Briefcase className="h-3 w-3 mr-1" />}
                          {agent.type === 'affiliate' && <Users className="h-3 w-3 mr-1" />}
                          {agent.type === 'broker' && <Award className="h-3 w-3 mr-1" />}
                          {agent.type?.charAt(0).toUpperCase() + agent.type?.slice(1) || 'Sales'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1.5 text-xs font-medium rounded-full flex items-center w-fit ${
                          statusColors[agent.status] || 'bg-slate-100 text-slate-700 ring-1 ring-slate-600/20'
                        }`}>
                          {agent.status === 'active' && <CheckCircle className="h-3 w-3 mr-1" />}
                          {agent.status === 'inactive' && <Clock className="h-3 w-3 mr-1" />}
                          {agent.status === 'pending' && <AlertCircle className="h-3 w-3 mr-1" />}
                          {agent.status === 'suspended' && <X className="h-3 w-3 mr-1" />}
                          {agent.status?.charAt(0).toUpperCase() + agent.status?.slice(1) || 'Active'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => handleView(agent)}
                            className="p-2 text-[#7AB7B4] hover:text-[#5FA3A0] bg-[#7AB7B4]/5 hover:bg-[#7AB7B4]/10 rounded-lg transition-all duration-200"
                            title="View Details"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleEdit(agent)}
                            className="p-2 text-emerald-600 hover:text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-all duration-200"
                            title="Edit Agent"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(agent)}
                            className="p-2 text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg transition-all duration-200"
                            title="Delete Agent"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="px-6 py-4 border-t border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-between">
              <div className="text-sm text-[#5A6872]">
                Showing <span className="font-medium text-[#0A2E36]">{((currentPage - 1) * itemsPerPage) + 1}</span> to{' '}
                <span className="font-medium text-[#0A2E36]">
                  {Math.min(currentPage * itemsPerPage, filteredAgents.length)}
                </span> of{' '}
                <span className="font-medium text-[#0A2E36]">{filteredAgents.length}</span> agents
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="p-2 border border-[#E2E8F0] bg-white rounded-lg hover:bg-[#F8FAFC] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                >
                  <ChevronLeft className="h-5 w-5 text-[#7AB7B4]" />
                </button>
                <div className="flex items-center space-x-1">
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`px-3 py-1.5 rounded-lg font-medium transition-all duration-200 ${
                        currentPage === i + 1
                          ? 'bg-gradient-to-r from-[#7AB7B4] to-[#5FA3A0] text-white shadow-lg shadow-[#7AB7B4]/20'
                          : 'bg-white text-[#0A2E36] hover:bg-[#F8FAFC] border border-[#E2E8F0]'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="p-2 border border-[#E2E8F0] bg-white rounded-lg hover:bg-[#F8FAFC] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                >
                  <ChevronRight className="h-5 w-5 text-[#7AB7B4]" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Agent Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4">
            <div className="fixed inset-0 bg-black/50" onClick={() => setIsModalOpen(false)}></div>
            <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-3xl p-6 max-h-[90vh] overflow-y-auto animate-slideIn">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-[#0A2E36]">
                  {selectedAgent ? 'Edit Agent Profile' : 'Add New Sales Agent'}
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-[#5A6872] hover:text-[#0A2E36] bg-[#F8FAFC] hover:bg-[#E2E8F0] p-2 rounded-lg transition-all duration-200"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-[#0A2E36] mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#7AB7B4]" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7AB7B4] focus:border-transparent text-[#0A2E36] placeholder-[#94A3B8]"
                        placeholder="John Smith"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#0A2E36] mb-2">
                      Agent Code *
                    </label>
                    <input
                      type="text"
                      name="code"
                      value={formData.code}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7AB7B4] focus:border-transparent text-[#0A2E36] placeholder-[#94A3B8]"
                      placeholder="AG-001"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#0A2E36] mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#7AB7B4]" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7AB7B4] focus:border-transparent text-[#0A2E36] placeholder-[#94A3B8]"
                        placeholder="agent@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#0A2E36] mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#7AB7B4]" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7AB7B4] focus:border-transparent text-[#0A2E36] placeholder-[#94A3B8]"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>
                </div>

                {/* Agent Type and Territory */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-[#0A2E36] mb-2">
                      Agent Type *
                    </label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7AB7B4] focus:border-transparent text-[#0A2E36] appearance-none"
                    >
                      {agentTypes.map(type => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#0A2E36] mb-2">
                      Territory
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#7AB7B4]" />
                      <input
                        type="text"
                        name="territory"
                        value={formData.territory}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7AB7B4] focus:border-transparent text-[#0A2E36] placeholder-[#94A3B8]"
                        placeholder="Downtown, Uptown, etc."
                      />
                    </div>
                  </div>
                </div>

                {/* Commission and Target */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-[#0A2E36] mb-2">
                      Commission Rate (%)
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#7AB7B4]" />
                      <input
                        type="number"
                        name="commission"
                        value={formData.commission}
                        onChange={handleInputChange}
                        min="0"
                        max="100"
                        step="0.1"
                        className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7AB7B4] focus:border-transparent text-[#0A2E36] placeholder-[#94A3B8]"
                        placeholder="5"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#0A2E36] mb-2">
                      Monthly Target ($)
                    </label>
                    <div className="relative">
                      <Target className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#7AB7B4]" />
                      <input
                        type="number"
                        name="targetAmount"
                        value={formData.targetAmount}
                        onChange={handleInputChange}
                        min="0"
                        step="1000"
                        className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7AB7B4] focus:border-transparent text-[#0A2E36] placeholder-[#94A3B8]"
                        placeholder="10000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#0A2E36] mb-2">
                      Join Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#7AB7B4]" />
                      <input
                        type="date"
                        name="joinDate"
                        value={formData.joinDate}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7AB7B4] focus:border-transparent text-[#0A2E36]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#0A2E36] mb-2">
                      Status
                    </label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7AB7B4] focus:border-transparent text-[#0A2E36] appearance-none"
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="pending">Pending</option>
                      <option value="suspended">Suspended</option>
                    </select>
                  </div>
                </div>

                {/* Address */}
                <div className="border-t border-[#E2E8F0] pt-5">
                  <h3 className="text-lg font-semibold text-[#0A2E36] mb-4 flex items-center">
                    <MapPin className="h-5 w-5 mr-2 text-[#7AB7B4]" />
                    Address Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold text-[#0A2E36] mb-2">
                        Street Address
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7AB7B4] focus:border-transparent text-[#0A2E36] placeholder-[#94A3B8]"
                        placeholder="123 Main Street"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#0A2E36] mb-2">
                        City
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7AB7B4] focus:border-transparent text-[#0A2E36] placeholder-[#94A3B8]"
                        placeholder="New York"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#0A2E36] mb-2">
                        State
                      </label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7AB7B4] focus:border-transparent text-[#0A2E36] placeholder-[#94A3B8]"
                        placeholder="NY"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#0A2E36] mb-2">
                        Country
                      </label>
                      <input
                        type="text"
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7AB7B4] focus:border-transparent text-[#0A2E36] placeholder-[#94A3B8]"
                        placeholder="USA"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#0A2E36] mb-2">
                        Postal Code
                      </label>
                      <input
                        type="text"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7AB7B4] focus:border-transparent text-[#0A2E36] placeholder-[#94A3B8]"
                        placeholder="10001"
                      />
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-semibold text-[#0A2E36] mb-2">
                    Notes
                  </label>
                  <textarea
                    name="notes"
                    rows={3}
                    value={formData.notes}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7AB7B4] focus:border-transparent text-[#0A2E36] placeholder-[#94A3B8] resize-none"
                    placeholder="Additional notes about this agent's experience, specialties, or requirements..."
                  />
                </div>

                {/* Form Actions */}
                <div className="flex justify-end space-x-3 pt-5 border-t border-[#E2E8F0]">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-5 py-2.5 border border-[#E2E8F0] bg-white text-[#5A6872] rounded-lg hover:bg-[#F8FAFC] transition-all duration-300 font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-gradient-to-r from-[#7AB7B4] to-[#5FA3A0] text-white rounded-lg hover:from-[#5FA3A0] hover:to-[#4A8C89] transition-all duration-300 shadow-lg shadow-[#7AB7B4]/20 font-medium"
                  >
                    {selectedAgent ? 'Update Agent' : 'Create Agent'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Agents;