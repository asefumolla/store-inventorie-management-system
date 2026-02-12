import React, { useState, useEffect } from 'react';
import { Plus, ShoppingCart, Truck, Package, DollarSign, Calendar, Filter, Eye } from 'lucide-react';
import toast from 'react-hot-toast';
import { dummyDataService } from '../../data/dummyData';
import PurchaseForm from './Purchases.form';

const Purchases = () => {
  const [purchases, setPurchases] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPurchase, setSelectedPurchase] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchPurchases();
    fetchSuppliers();
    fetchWarehouses();
  }, [searchTerm]);

  const fetchPurchases = async () => {
    setLoading(true);
    try {
      let data;
      if (searchTerm) {
        data = dummyDataService.searchPurchases(searchTerm);
      } else {
        data = dummyDataService.getPurchases();
      }
      setPurchases(data);
    } catch (error) {
      console.error('Error fetching purchases:', error);
      toast.error('Failed to load purchases');
    } finally {
      setLoading(false);
    }
  };

  const fetchSuppliers = async () => {
    try {
      const data = dummyDataService.getSuppliers();
      setSuppliers(data.filter(s => s.status === 'active'));
    } catch (error) {
      console.error('Error fetching suppliers:', error);
    }
  };

  const fetchWarehouses = async () => {
    try {
      const data = dummyDataService.getWarehouses();
      setWarehouses(data.filter(w => w.status === 'active'));
    } catch (error) {
      console.error('Error fetching warehouses:', error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchPurchases();
  };

  const handleView = (purchase) => {
    toast.success(`Viewing purchase order: ${purchase.poNumber}`);
  };

  const handleCreate = () => {
    setSelectedPurchase(null);
    setIsModalOpen(true);
  };

  const handleEdit = (purchase) => {
    setSelectedPurchase(purchase);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedPurchase(null);
  };

  const handleSave = async (purchaseData) => {
    try {
      if (selectedPurchase) {
        dummyDataService.updatePurchase(selectedPurchase.id, purchaseData);
        toast.success('Purchase order updated successfully');
      } else {
        dummyDataService.createPurchase(purchaseData);
        toast.success('Purchase order created successfully');
      }
      
      setIsModalOpen(false);
      setSelectedPurchase(null);
      fetchPurchases();
    } catch (error) {
      console.error('Error saving purchase:', error);
      toast.error('Failed to save purchase order');
    }
  };

  const calculatePurchaseStats = () => {
    if (!Array.isArray(purchases) || purchases.length === 0) {
      return {
        totalPurchases: 0,
        totalAmount: '0.00',
        monthlyPurchases: 0,
        monthlyAmount: '0.00',
        pendingPurchases: 0,
      };
    }

    try {
      const today = new Date();
      const thisMonth = today.getMonth();
      const thisYear = today.getFullYear();
      
      const monthlyPurchases = purchases.filter(p => {
        const purchaseDate = new Date(p.purchaseDate);
        return purchaseDate.getMonth() === thisMonth && 
               purchaseDate.getFullYear() === thisYear;
      });
      
      const totalAmount = purchases.reduce((sum, p) => sum + (p.totalAmount || 0), 0);
      const monthlyAmount = monthlyPurchases.reduce((sum, p) => sum + (p.totalAmount || 0), 0);
      const pendingPurchases = purchases.filter(p => p.status === 'pending' || p.status === 'Pending').length;
      
      return {
        totalPurchases: purchases.length,
        totalAmount: totalAmount.toFixed(2),
        monthlyPurchases: monthlyPurchases.length,
        monthlyAmount: monthlyAmount.toFixed(2),
        pendingPurchases,
      };
    } catch (error) {
      console.error('Error calculating purchase stats:', error);
      return {
        totalPurchases: 0,
        totalAmount: '0.00',
        monthlyPurchases: 0,
        monthlyAmount: '0.00',
        pendingPurchases: 0,
      };
    }
  };

  const stats = calculatePurchaseStats();

  return (
    <div className="space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-2xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="bg-gradient-to-r from-[#0B4F6C] to-[#1B7A9E] bg-clip-text">
          <h1 className="text-2xl font-bold text-transparent">Purchase Orders</h1>
          <p className="text-[#2C3E50]">Manage supplier purchases and inventory</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={handleCreate}
            className="flex items-center px-4 py-2 bg-gradient-to-r from-[#0B4F6C] to-[#1B7A9E] text-white rounded-lg hover:from-[#0A405A] hover:to-[#156880] transition-all duration-300 shadow-lg shadow-[#0B4F6C]/20"
          >
            <Plus className="h-5 w-5 mr-2" />
            New Purchase
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-4 border border-white/20">
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#6B7F8C]" />
            <input
              type="text"
              placeholder="Search by PO number, supplier, or status..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C] focus:border-transparent placeholder-[#94A3B8] text-[#1E293B]"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-[#0B4F6C] text-white rounded-lg hover:bg-[#1B7A9E] transition-colors duration-300"
          >
            Search
          </button>
          {searchTerm && (
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                fetchPurchases();
              }}
              className="px-4 py-2 border border-[#E2E8F0] text-[#475569] rounded-lg hover:bg-[#F8FAFC] transition-colors duration-300"
            >
              Clear
            </button>
          )}
        </form>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-[#0B4F6C] transform hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#64748B]">Total Purchases</p>
              <p className="text-2xl font-bold text-[#1E293B]">{stats.totalPurchases}</p>
            </div>
            <div className="w-12 h-12 bg-[#0B4F6C]/10 rounded-lg flex items-center justify-center">
              <ShoppingCart className="h-6 w-6 text-[#0B4F6C]" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-[#10B981] transform hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#64748B]">Total Amount</p>
              <p className="text-2xl font-bold text-[#1E293B]">${stats.totalAmount}</p>
            </div>
            <div className="w-12 h-12 bg-[#10B981]/10 rounded-lg flex items-center justify-center">
              <DollarSign className="h-6 w-6 text-[#10B981]" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-[#8B5CF6] transform hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#64748B]">This Month</p>
              <p className="text-2xl font-bold text-[#1E293B]">{stats.monthlyPurchases}</p>
              <p className="text-sm font-semibold text-[#8B5CF6] mt-1">${stats.monthlyAmount}</p>
            </div>
            <div className="w-12 h-12 bg-[#8B5CF6]/10 rounded-lg flex items-center justify-center">
              <Calendar className="h-6 w-6 text-[#8B5CF6]" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-[#F59E0B] transform hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#64748B]">Pending Orders</p>
              <p className="text-2xl font-bold text-[#1E293B]">{stats.pendingPurchases}</p>
            </div>
            <div className="w-12 h-12 bg-[#F59E0B]/10 rounded-lg flex items-center justify-center">
              <Package className="h-6 w-6 text-[#F59E0B]" />
            </div>
          </div>
        </div>
      </div>

      {/* Purchases Table */}
      {loading ? (
        <div className="text-center py-12 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0B4F6C] mx-auto"></div>
          <p className="mt-4 text-[#64748B] font-medium">Loading purchases...</p>
        </div>
      ) : (
        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden border border-white/20">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-[#F8FAFC] to-[#F1F5F9] border-b border-[#E2E8F0]">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    PO Number
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Supplier
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Items
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Payment
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {purchases.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="px-6 py-12 text-center text-[#64748B]">
                      <ShoppingCart className="h-12 w-12 mx-auto text-[#94A3B8] mb-2" />
                      <p className="font-medium">No purchase orders found</p>
                    </td>
                  </tr>
                ) : (
                  purchases.map((purchase) => (
                    <tr key={purchase.id} className="hover:bg-[#F8FAFC] transition-colors duration-200">
                      <td className="px-6 py-4">
                        <p className="font-semibold text-[#0B4F6C]">{purchase.poNumber}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-medium text-[#1E293B]">{purchase.supplierName}</p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <Package className="h-4 w-4 text-[#64748B] mr-2" />
                          <span className="text-sm text-[#475569]">
                            {purchase.items?.length || 0} items
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-bold text-[#1E293B]">
                          ${purchase.totalAmount?.toFixed(2)}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 text-[#64748B] mr-2" />
                          <span className="text-sm text-[#475569]">
                            {new Date(purchase.purchaseDate).toLocaleDateString()}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          purchase.status === 'completed' || purchase.status === 'delivered'
                            ? 'bg-[#10B981]/10 text-[#10B981] ring-1 ring-[#10B981]/20'
                            : purchase.status === 'shipped'
                            ? 'bg-[#8B5CF6]/10 text-[#8B5CF6] ring-1 ring-[#8B5CF6]/20'
                            : purchase.status === 'pending'
                            ? 'bg-[#F59E0B]/10 text-[#F59E0B] ring-1 ring-[#F59E0B]/20'
                            : 'bg-[#64748B]/10 text-[#64748B] ring-1 ring-[#64748B]/20'
                        }`}>
                          {purchase.status?.charAt(0).toUpperCase() + purchase.status?.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          purchase.paymentStatus === 'paid'
                            ? 'bg-[#10B981]/10 text-[#10B981] ring-1 ring-[#10B981]/20'
                            : purchase.paymentStatus === 'partial'
                            ? 'bg-[#F59E0B]/10 text-[#F59E0B] ring-1 ring-[#F59E0B]/20'
                            : 'bg-[#EF4444]/10 text-[#EF4444] ring-1 ring-[#EF4444]/20'
                        }`}>
                          {purchase.paymentStatus?.charAt(0).toUpperCase() + purchase.paymentStatus?.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => handleView(purchase)}
                          className="text-[#0B4F6C] hover:text-[#1B7A9E] transition-colors duration-200 bg-[#0B4F6C]/5 hover:bg-[#0B4F6C]/10 p-2 rounded-lg"
                        >
                          <Eye className="h-5 w-5" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Purchase Form Modal */}
      <PurchaseForm
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSave={handleSave}
        purchase={selectedPurchase}
        suppliers={suppliers}
        warehouses={warehouses}
      />
    </div>
  );
};

export default Purchases;