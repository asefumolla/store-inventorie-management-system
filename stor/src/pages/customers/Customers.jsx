import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Edit2, 
  Trash2, 
  Search, 
  User, 
  Phone, 
  Mail, 
  MapPin,
  Briefcase,
  Users,
  ChevronLeft,
  ChevronRight,
  X,
  Star,
  Clock,
  Calendar
} from 'lucide-react';
import toast from 'react-hot-toast';
import { dummyDataService } from '../../data/dummyData';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [typeFilter, setTypeFilter] = useState('all');
  const itemsPerPage = 10;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    customerType: 'individual',
  });

  useEffect(() => {
    fetchCustomers();
  }, [searchQuery, typeFilter]);

  const fetchCustomers = async () => {
    setLoading(true);
    try {
      let data = dummyDataService.getCustomers();
      
      // Apply search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        data = data.filter(customer => 
          customer.name?.toLowerCase().includes(query) ||
          customer.email?.toLowerCase().includes(query) ||
          customer.phone?.toLowerCase().includes(query) ||
          customer.city?.toLowerCase().includes(query)
        );
      }
      
      // Apply type filter
      if (typeFilter !== 'all') {
        data = data.filter(customer => customer.customerType === typeFilter);
      }
      
      setCustomers(data);
    } catch (error) {
      console.error('Error fetching customers:', error);
      toast.error('Failed to load customers');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchCustomers();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    try {
      if (editingCustomer) {
        dummyDataService.updateCustomer(editingCustomer.id, formData);
        toast.success('Customer updated successfully');
      } else {
        dummyDataService.createCustomer(formData);
        toast.success('Customer created successfully');
      }
      
      setShowModal(false);
      setEditingCustomer(null);
      setFormData({
        name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        customerType: 'individual',
      });
      
      fetchCustomers();
    } catch (error) {
      console.error('Error:', error);
      toast.error('Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this customer?')) return;
    
    try {
      dummyDataService.deleteCustomer(id);
      toast.success('Customer deleted successfully');
      fetchCustomers();
    } catch (error) {
      console.error('Delete error:', error);
      toast.error('Delete failed');
    }
  };

  const handleEdit = (customer) => {
    setEditingCustomer(customer);
    setFormData({
      name: customer.name || '',
      email: customer.email || '',
      phone: customer.phone || '',
      address: customer.address || '',
      city: customer.city || '',
      state: customer.state || '',
      zipCode: customer.zipCode || '',
      customerType: customer.customerType || 'individual',
    });
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Pagination
  const totalPages = Math.ceil(customers.length / itemsPerPage);
  const paginatedCustomers = customers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Calculate stats
  const stats = {
    total: customers.length,
    individual: customers.filter(c => c.customerType === 'individual').length,
    business: customers.filter(c => c.customerType === 'business').length,
  };

  return (
    <div className="space-y-6 bg-gradient-to-br from-[#F8F7FF] to-[#F3F0FF] p-6 rounded-2xl min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="bg-gradient-to-r from-[#483285] to-[#352363] bg-clip-text">
          <h1 className="text-2xl font-bold text-transparent">Customer Relationships</h1>
          <p className="text-[#5F4B8C]">Manage and nurture your customer connections</p>
        </div>
        <button
          onClick={() => {
            setEditingCustomer(null);
            setFormData({
              name: '',
              email: '',
              phone: '',
              address: '',
              city: '',
              state: '',
              zipCode: '',
              customerType: 'individual',
            });
            setShowModal(true);
          }}
          className="flex items-center px-4 py-2.5 bg-gradient-to-r from-[#483285] to-[#352363] text-white rounded-lg hover:from-[#352363] hover:to-[#2A1C4F] transition-all duration-300 shadow-lg shadow-[#483285]/20"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Customer
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 border-l-4 border-[#483285] transform hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#64748B]">Total Customers</p>
              <p className="text-2xl font-bold text-[#1E293B]">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-[#483285]/10 rounded-lg flex items-center justify-center">
              <Users className="h-6 w-6 text-[#483285]" />
            </div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 border-l-4 border-[#38A169] transform hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#64748B]">Individual</p>
              <p className="text-2xl font-bold text-[#1E293B]">{stats.individual}</p>
            </div>
            <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center">
              <User className="h-6 w-6 text-emerald-600" />
            </div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 border-l-4 border-[#805AD5] transform hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#64748B]">Business</p>
              <p className="text-2xl font-bold text-[#1E293B]">{stats.business}</p>
            </div>
            <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
              <Briefcase className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-5 border border-white/20">
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative md:col-span-2">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#8A7B9C]" />
              <input
                type="search"
                placeholder="Search by name, email, phone, or city..."
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E9E5F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#483285] focus:border-transparent placeholder-[#8A7B9C] text-[#1E293B]"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Type Filter */}
            <div className="relative">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full px-4 py-2.5 bg-white border border-[#E9E5F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#483285] focus:border-transparent text-[#1E293B] appearance-none"
              >
                <option value="all">All Customer Types</option>
                <option value="individual">Individual</option>
                <option value="business">Business</option>
              </select>
            </div>

            {/* Clear Filters */}
            <div>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setTypeFilter('all');
                  setCurrentPage(1);
                  fetchCustomers();
                }}
                className="w-full px-4 py-2.5 border border-[#E9E5F0] bg-white text-[#5F4B8C] rounded-lg hover:bg-[#F8F7FF] transition-all duration-300 font-medium flex items-center justify-center"
              >
                <X className="h-4 w-4 mr-2" />
                Clear Filters
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Customers List */}
      {loading ? (
        <div className="text-center py-12 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#483285] mx-auto"></div>
          <p className="mt-4 text-[#5F4B8C] font-medium">Loading customer profiles...</p>
        </div>
      ) : (
        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden border border-white/20">
          {customers.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-[#483285]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-10 w-10 text-[#483285]" />
              </div>
              <p className="text-lg font-medium text-[#1E293B]">No customers found</p>
              <p className="text-sm text-[#5F4B8C] mt-1">Get started by adding your first customer</p>
              <button
                onClick={() => {
                  setEditingCustomer(null);
                  setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    address: '',
                    city: '',
                    state: '',
                    zipCode: '',
                    customerType: 'individual',
                  });
                  setShowModal(true);
                }}
                className="mt-6 px-4 py-2.5 bg-gradient-to-r from-[#483285] to-[#352363] text-white rounded-lg hover:from-[#352363] hover:to-[#2A1C4F] transition-all duration-300 shadow-lg shadow-[#483285]/20 inline-flex items-center"
              >
                <Plus className="h-5 w-5 mr-2" />
                Add Your First Customer
              </button>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-[#E9E5F0]">
                  <thead className="bg-gradient-to-r from-[#F8F7FF] to-[#F3F0FF]">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-[#5F4B8C] uppercase tracking-wider">
                        Customer
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-[#5F4B8C] uppercase tracking-wider">
                        Contact
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-[#5F4B8C] uppercase tracking-wider">
                        Location
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-[#5F4B8C] uppercase tracking-wider">
                        Type
                      </th>
                      <th className="px-6 py-4 text-right text-xs font-semibold text-[#5F4B8C] uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-[#E9E5F0]">
                    {paginatedCustomers.map((customer) => (
                      <tr key={customer.id} className="hover:bg-[#F8F7FF] transition-colors duration-200">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="h-10 w-10 bg-gradient-to-br from-[#483285] to-[#5F4B8C] rounded-full flex items-center justify-center shadow-md shadow-[#483285]/20">
                              <User className="h-5 w-5 text-white" />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-semibold text-[#1E293B]">{customer.name}</div>
                              <div className="text-xs text-[#5F4B8C]">ID: {customer.id}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="space-y-1">
                            <div className="flex items-center text-sm text-[#1E293B]">
                              <Phone className="h-3.5 w-3.5 text-[#8A7B9C] mr-2" />
                              {customer.phone}
                            </div>
                            <div className="flex items-center text-sm text-[#1E293B]">
                              <Mail className="h-3.5 w-3.5 text-[#8A7B9C] mr-2" />
                              {customer.email}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center text-sm text-[#1E293B]">
                            <MapPin className="h-3.5 w-3.5 text-[#8A7B9C] mr-2 flex-shrink-0" />
                            <span>
                              {customer.city && customer.state 
                                ? `${customer.city}, ${customer.state}`
                                : customer.address || 'No location'}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-3 py-1.5 text-xs font-medium rounded-full ${
                            customer.customerType === 'business' 
                              ? 'bg-purple-50 text-purple-700 ring-1 ring-purple-600/20' 
                              : 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20'
                          }`}>
                            {customer.customerType === 'business' ? (
                              <div className="flex items-center">
                                <Briefcase className="h-3 w-3 mr-1" />
                                Business
                              </div>
                            ) : (
                              <div className="flex items-center">
                                <User className="h-3 w-3 mr-1" />
                                Individual
                              </div>
                            )}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right">
                          <div className="flex items-center justify-end space-x-2">
                            <button
                              onClick={() => handleEdit(customer)}
                              className="p-2 text-[#483285] hover:text-[#352363] bg-[#483285]/5 hover:bg-[#483285]/10 rounded-lg transition-all duration-200"
                              title="Edit Customer"
                            >
                              <Edit2 className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(customer.id)}
                              className="p-2 text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg transition-all duration-200"
                              title="Delete Customer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="px-6 py-4 border-t border-[#E9E5F0] bg-[#F8F7FF] flex items-center justify-between">
                  <div className="text-sm text-[#5F4B8C]">
                    Showing <span className="font-medium text-[#483285]">{((currentPage - 1) * itemsPerPage) + 1}</span> to{' '}
                    <span className="font-medium text-[#483285]">
                      {Math.min(currentPage * itemsPerPage, customers.length)}
                    </span> of{' '}
                    <span className="font-medium text-[#483285]">{customers.length}</span> customers
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      disabled={currentPage === 1}
                      className="p-2 border border-[#E9E5F0] bg-white rounded-lg hover:bg-[#F8F7FF] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                    >
                      <ChevronLeft className="h-5 w-5 text-[#5F4B8C]" />
                    </button>
                    <div className="flex items-center space-x-1">
                      {[...Array(totalPages)].map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setCurrentPage(i + 1)}
                          className={`px-3 py-1.5 rounded-lg font-medium transition-all duration-200 ${
                            currentPage === i + 1
                              ? 'bg-gradient-to-r from-[#483285] to-[#352363] text-white shadow-lg shadow-[#483285]/20'
                              : 'bg-white text-[#5F4B8C] hover:bg-[#F8F7FF] border border-[#E9E5F0]'
                          }`}
                        >
                          {i + 1}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                      disabled={currentPage === totalPages}
                      className="p-2 border border-[#E9E5F0] bg-white rounded-lg hover:bg-[#F8F7FF] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                    >
                      <ChevronRight className="h-5 w-5 text-[#5F4B8C]" />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4">
            <div className="fixed inset-0 bg-[#483285] bg-opacity-30 backdrop-blur-sm" onClick={() => setShowModal(false)}></div>
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-6 animate-slideIn">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold bg-gradient-to-r from-[#483285] to-[#352363] bg-clip-text text-transparent">
                  {editingCustomer ? 'Edit Customer Profile' : 'Add New Customer'}
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-[#8A7B9C] hover:text-[#483285] bg-[#F8F7FF] hover:bg-[#F3F0FF] p-2 rounded-lg transition-all duration-200"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-[#483285] mb-2">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#8A7B9C]" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E9E5F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#483285] focus:border-transparent text-[#1E293B] placeholder-[#8A7B9C]"
                      placeholder="Enter customer name"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-[#483285] mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#8A7B9C]" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E9E5F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#483285] focus:border-transparent text-[#1E293B] placeholder-[#8A7B9C]"
                        placeholder="customer@email.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-[#483285] mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#8A7B9C]" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E9E5F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#483285] focus:border-transparent text-[#1E293B] placeholder-[#8A7B9C]"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-[#483285] mb-2">
                    Street Address
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#8A7B9C]" />
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E9E5F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#483285] focus:border-transparent text-[#1E293B] placeholder-[#8A7B9C]"
                      placeholder="Street address"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-[#483285] mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2.5 bg-white border border-[#E9E5F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#483285] focus:border-transparent text-[#1E293B] placeholder-[#8A7B9C]"
                      placeholder="City"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-[#483285] mb-2">
                      State
                    </label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2.5 bg-white border border-[#E9E5F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#483285] focus:border-transparent text-[#1E293B] placeholder-[#8A7B9C]"
                      placeholder="State"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-[#483285] mb-2">
                      ZIP Code
                    </label>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2.5 bg-white border border-[#E9E5F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#483285] focus:border-transparent text-[#1E293B] placeholder-[#8A7B9C]"
                      placeholder="ZIP"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-[#483285] mb-2">
                    Customer Type
                  </label>
                  <div className="flex space-x-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="customerType"
                        value="individual"
                        checked={formData.customerType === 'individual'}
                        onChange={handleInputChange}
                        className="w-4 h-4 text-[#483285] border-[#E9E5F0] focus:ring-[#483285]"
                      />
                      <span className="ml-2 text-sm text-[#1E293B]">Individual</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="customerType"
                        value="business"
                        checked={formData.customerType === 'business'}
                        onChange={handleInputChange}
                        className="w-4 h-4 text-[#483285] border-[#E9E5F0] focus:ring-[#483285]"
                      />
                      <span className="ml-2 text-sm text-[#1E293B]">Business</span>
                    </label>
                  </div>
                </div>
                
                <div className="flex justify-end space-x-3 pt-5 border-t border-[#E9E5F0]">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-5 py-2.5 border border-[#E9E5F0] bg-white text-[#5F4B8C] rounded-lg hover:bg-[#F8F7FF] transition-all duration-300 font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-gradient-to-r from-[#483285] to-[#352363] text-white rounded-lg hover:from-[#352363] hover:to-[#2A1C4F] transition-all duration-300 shadow-lg shadow-[#483285]/20 font-medium"
                  >
                    {editingCustomer ? 'Update Customer' : 'Create Customer'}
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

export default Customers;