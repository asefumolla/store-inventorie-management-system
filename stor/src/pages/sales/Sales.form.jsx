import React from 'react';
import { 
  X,
  Store,
  Calendar,
  Users,
  User,
  Phone,
  Mail,
  Package,
  Plus,
  Trash2,
  CreditCard,
  CheckCircle,
  AlertCircle,
  ShoppingBag
} from 'lucide-react';

const SalesForm = ({
  isOpen,
  onClose,
  onSubmit,
  formData,
  setFormData,
  selectedSale,
  stores,
  customers,
  products
}) => {
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { 
        productId: '', 
        quantity: 1, 
        unitPrice: 0, 
        discount: 0,
        total: 0 
      }]
    }));
  };

  const handleRemoveItem = (index) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index)
    }));
  };

  const handleItemChange = (index, field, value) => {
    setFormData(prev => {
      const newItems = [...prev.items];
      newItems[index] = { ...newItems[index], [field]: value };
      
      // Calculate total for this item
      const quantity = parseFloat(newItems[index].quantity) || 0;
      const unitPrice = parseFloat(newItems[index].unitPrice) || 0;
      const discount = parseFloat(newItems[index].discount) || 0;
      newItems[index].total = (quantity * unitPrice) - discount;
      
      return { ...prev, items: newItems };
    });
  };

  const calculateTotals = () => {
    const subtotal = formData.items.reduce((sum, item) => sum + (item.total || 0), 0);
    const taxRate = 0.08; // 8% tax
    const taxAmount = subtotal * taxRate;
    const totalAmount = subtotal + taxAmount;
    
    return {
      subtotal: subtotal.toFixed(2),
      taxAmount: taxAmount.toFixed(2),
      totalAmount: totalAmount.toFixed(2),
    };
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4">
        <div 
          className="fixed inset-0 bg-[#1E3A5F] bg-opacity-30 backdrop-blur-sm" 
          onClick={onClose}
        ></div>
        
        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl p-6 max-h-[90vh] overflow-y-auto animate-slideIn">
          <div className="flex justify-between items-center mb-6 sticky top-0 bg-white pb-4 border-b border-[#E2E8F0]">
            <h2 className="text-xl font-bold bg-gradient-to-r from-[#1E3A5F] to-[#0F2C40] bg-clip-text text-transparent">
              {selectedSale ? 'Edit Sale' : 'Create New Sale'}
            </h2>
            <button
              onClick={onClose}
              className="text-[#64748B] hover:text-[#1E293B] bg-[#F1F5F9] hover:bg-[#E2E8F0] p-2 rounded-lg transition-all duration-200"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          
          <form onSubmit={onSubmit} className="space-y-6">
            {/* Store Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#475569] mb-2">
                  Store <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Store className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
                  <select
                    name="storeId"
                    value={formData.storeId}
                    onChange={handleInputChange}
                    required
                    className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent outline-none text-[#1E293B] appearance-none"
                  >
                    <option value="">Select Store</option>
                    {stores.map(store => (
                      <option key={store.id} value={store.id}>
                        {store.name} - {store.location}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#475569] mb-2">
                  Sale Date <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
                  <input
                    type="date"
                    name="saleDate"
                    value={formData.saleDate}
                    onChange={handleInputChange}
                    required
                    className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent outline-none text-[#1E293B]"
                  />
                </div>
              </div>
            </div>

            {/* Customer Information */}
            <div className="border border-[#E2E8F0] rounded-xl p-5 bg-gradient-to-br from-[#F8FAFC] to-white">
              <h3 className="text-lg font-semibold text-[#1E293B] mb-4 flex items-center">
                <Users className="h-5 w-5 mr-2 text-[#1E3A5F]" />
                Customer Information
              </h3>
              
              <div className="flex space-x-4 mb-4">
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, customerType: 'existing' }))}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    formData.customerType === 'existing'
                      ? 'bg-gradient-to-r from-[#1E3A5F] to-[#0F2C40] text-white shadow-lg shadow-[#1E3A5F]/20'
                      : 'bg-white text-[#475569] border border-[#E2E8F0] hover:bg-[#F8FAFC]'
                  }`}
                >
                  Existing Customer
                </button>
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, customerType: 'new' }))}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    formData.customerType === 'new'
                      ? 'bg-gradient-to-r from-[#1E3A5F] to-[#0F2C40] text-white shadow-lg shadow-[#1E3A5F]/20'
                      : 'bg-white text-[#475569] border border-[#E2E8F0] hover:bg-[#F8FAFC]'
                  }`}
                >
                  New Customer
                </button>
              </div>

              {formData.customerType === 'existing' ? (
                <div>
                  <label className="block text-sm font-semibold text-[#475569] mb-2">
                    Select Customer <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
                    <select
                      name="customerId"
                      value={formData.customerId}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent outline-none text-[#1E293B] appearance-none"
                    >
                      <option value="">Select Customer</option>
                      {customers.map(customer => (
                        <option key={customer.id} value={customer.id}>
                          {customer.name} - {customer.phone}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#475569] mb-2">
                      Customer Name <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
                      <input
                        type="text"
                        name="customerName"
                        value={formData.customerName}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent outline-none text-[#1E293B] placeholder-[#94A3B8]"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#475569] mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
                      <input
                        type="tel"
                        name="customerPhone"
                        value={formData.customerPhone}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent outline-none text-[#1E293B] placeholder-[#94A3B8]"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-[#475569] mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
                      <input
                        type="email"
                        name="customerEmail"
                        value={formData.customerEmail}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent outline-none text-[#1E293B] placeholder-[#94A3B8]"
                        placeholder="customer@example.com"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sale Items */}
            <div className="border border-[#E2E8F0] rounded-xl p-5 bg-gradient-to-br from-[#F8FAFC] to-white">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-[#1E293B] flex items-center">
                  <Package className="h-5 w-5 mr-2 text-[#1E3A5F]" />
                  Sale Items
                </h3>
                <button
                  type="button"
                  onClick={handleAddItem}
                  className="flex items-center px-4 py-2 bg-gradient-to-r from-[#1E3A5F] to-[#0F2C40] text-white rounded-lg hover:from-[#0F2C40] hover:to-[#0A1F2F] transition-all duration-300 shadow-md shadow-[#1E3A5F]/20 text-sm font-medium"
                >
                  <Plus className="h-4 w-4 mr-1.5" />
                  Add Item
                </button>
              </div>

              {formData.items.length === 0 ? (
                <div className="text-center py-12 text-[#64748B]">
                  <ShoppingBag className="h-16 w-16 mx-auto text-[#94A3B8] mb-3" />
                  <p className="font-medium text-lg">No items added</p>
                  <p className="text-sm mt-1">Click "Add Item" to add products to this sale</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {formData.items.map((item, index) => {
                    const product = products.find(p => p.id === item.productId);
                    return (
                      <div key={index} className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-4 hover:shadow-md transition-shadow duration-200">
                        <div className="grid grid-cols-12 gap-4">
                          <div className="col-span-4">
                            <label className="block text-xs font-medium text-[#64748B] mb-1.5">
                              Product <span className="text-rose-500">*</span>
                            </label>
                            <select
                              value={item.productId}
                              onChange={(e) => handleItemChange(index, 'productId', e.target.value)}
                              className="w-full px-3 py-2 border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent outline-none text-sm bg-white text-[#1E293B]"
                              required
                            >
                              <option value="">Select Product</option>
                              {products.map(product => (
                                <option key={product.id} value={product.id}>
                                  {product.name} - ${product.price}
                                </option>
                              ))}
                            </select>
                          </div>
                          
                          <div className="col-span-2">
                            <label className="block text-xs font-medium text-[#64748B] mb-1.5">
                              Quantity <span className="text-rose-500">*</span>
                            </label>
                            <input
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                              className="w-full px-3 py-2 border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent outline-none text-sm bg-white text-[#1E293B]"
                              required
                            />
                          </div>
                          
                          <div className="col-span-2">
                            <label className="block text-xs font-medium text-[#64748B] mb-1.5">
                              Unit Price <span className="text-rose-500">*</span>
                            </label>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#64748B] text-sm">
                                $
                              </span>
                              <input
                                type="number"
                                step="0.01"
                                min="0"
                                value={item.unitPrice}
                                onChange={(e) => handleItemChange(index, 'unitPrice', e.target.value)}
                                className="w-full pl-7 pr-3 py-2 border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent outline-none text-sm bg-white text-[#1E293B]"
                                required
                              />
                            </div>
                          </div>
                          
                          <div className="col-span-2">
                            <label className="block text-xs font-medium text-[#64748B] mb-1.5">
                              Discount
                            </label>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#64748B] text-sm">
                                $
                              </span>
                              <input
                                type="number"
                                step="0.01"
                                min="0"
                                value={item.discount || 0}
                                onChange={(e) => handleItemChange(index, 'discount', e.target.value)}
                                className="w-full pl-7 pr-3 py-2 border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent outline-none text-sm bg-white text-[#1E293B]"
                              />
                            </div>
                          </div>
                          
                          <div className="col-span-1 flex items-end justify-end">
                            <button
                              type="button"
                              onClick={() => handleRemoveItem(index)}
                              className="text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 p-2 rounded-lg transition-all duration-200"
                              title="Remove Item"
                            >
                              <Trash2 className="h-5 w-5" />
                            </button>
                          </div>
                          
                          <div className="col-span-12 mt-3 pt-3 border-t border-[#E2E8F0] flex justify-between items-center">
                            <div className="flex items-center">
                              <span className="text-sm font-medium text-[#64748B]">Item Total:</span>
                              <span className="ml-2 text-lg font-bold text-[#1E3A5F]">
                                ${(item.total || 0).toFixed(2)}
                              </span>
                            </div>
                            {product && (
                              <span className="text-xs text-[#64748B]">
                                Available: {product.stock} {product.unit}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  
                  {/* Totals */}
                  <div className="bg-gradient-to-r from-[#1E3A5F]/5 to-[#0F2C40]/5 rounded-xl p-5">
                    <div className="flex justify-end">
                      <div className="text-right space-y-2 w-72">
                        <div className="flex justify-between text-sm">
                          <span className="text-[#64748B]">Subtotal:</span>
                          <span className="font-medium text-[#1E293B]">${calculateTotals().subtotal}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-[#64748B]">Tax (8%):</span>
                          <span className="font-medium text-[#1E293B]">${calculateTotals().taxAmount}</span>
                        </div>
                        <div className="flex justify-between pt-3 border-t border-[#E2E8F0]">
                          <span className="text-base font-semibold text-[#1E293B]">Total:</span>
                          <span className="text-2xl font-bold text-[#1E3A5F]">
                            ${calculateTotals().totalAmount}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Payment Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#475569] mb-2">
                  Payment Method <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
                  <select
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={handleInputChange}
                    required
                    className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent outline-none text-[#1E293B] appearance-none"
                  >
                    <option value="cash">Cash</option>
                    <option value="credit_card">Credit Card</option>
                    <option value="debit_card">Debit Card</option>
                    <option value="mobile_payment">Mobile Payment</option>
                    <option value="bank_transfer">Bank Transfer</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#475569] mb-2">
                  Payment Status <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <CheckCircle className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
                  <select
                    name="paymentStatus"
                    value={formData.paymentStatus}
                    onChange={handleInputChange}
                    required
                    className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent outline-none text-[#1E293B] appearance-none"
                  >
                    <option value="paid">Paid</option>
                    <option value="pending">Pending</option>
                    <option value="partial">Partial Payment</option>
                    <option value="refunded">Refunded</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#475569] mb-2">
                  Order Status <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <AlertCircle className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    required
                    className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent outline-none text-[#1E293B] appearance-none"
                  >
                    <option value="completed">Completed</option>
                    <option value="processing">Processing</option>
                    <option value="pending">Pending</option>
                    <option value="refunded">Refunded</option>
                  </select>
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-[#475569] mb-2">
                  Notes
                </label>
                <textarea
                  name="notes"
                  rows={2}
                  value={formData.notes}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent outline-none text-[#1E293B] placeholder-[#94A3B8] resize-none"
                  placeholder="Additional notes about this sale..."
                />
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex justify-end space-x-3 pt-6 border-t border-[#E2E8F0] sticky bottom-0 bg-white pb-2">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 border border-[#E2E8F0] bg-white text-[#475569] rounded-lg hover:bg-[#F8FAFC] transition-all duration-300 font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={formData.items.length === 0 || !formData.storeId}
                className="px-5 py-2.5 bg-gradient-to-r from-[#1E3A5F] to-[#0F2C40] text-white rounded-lg hover:from-[#0F2C40] hover:to-[#0A1F2F] transition-all duration-300 shadow-lg shadow-[#1E3A5F]/20 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              >
                {selectedSale ? 'Update Sale' : 'Create Sale'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SalesForm;