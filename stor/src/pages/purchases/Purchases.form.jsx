import React, { useState, useEffect } from 'react';
import { Package, Plus } from 'lucide-react';

const PurchaseForm = ({ 
  isOpen, 
  onClose, 
  onSave, 
  purchase, 
  suppliers, 
  warehouses 
}) => {
  const [formData, setFormData] = useState({
    supplierId: '',
    warehouseId: '',
    purchaseDate: new Date().toISOString().split('T')[0],
    expectedDelivery: '',
    paymentTerms: 'net_30',
    shippingMethod: 'standard',
    notes: '',
    items: []
  });

  useEffect(() => {
    if (purchase) {
      setFormData({
        supplierId: purchase.supplierId || '',
        warehouseId: purchase.warehouseId || '',
        purchaseDate: purchase.purchaseDate || new Date().toISOString().split('T')[0],
        expectedDelivery: purchase.expectedDelivery || '',
        paymentTerms: purchase.paymentTerms || 'net_30',
        shippingMethod: purchase.shippingMethod || 'standard',
        notes: purchase.notes || '',
        items: purchase.items || []
      });
    } else {
      resetForm();
    }
  }, [purchase]);

  const resetForm = () => {
    setFormData({
      supplierId: '',
      warehouseId: '',
      purchaseDate: new Date().toISOString().split('T')[0],
      expectedDelivery: '',
      paymentTerms: 'net_30',
      shippingMethod: 'standard',
      notes: '',
      items: []
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { productId: '', quantity: 1, unitPrice: 0 }]
    }));
  };

  const handleRemoveItem = (index) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index)
    }));
  };

  const handleItemChange = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const calculateTotal = () => {
    return formData.items.reduce((sum, item) => {
      const quantity = parseInt(item.quantity) || 0;
      const price = parseFloat(item.unitPrice) || 0;
      return sum + (quantity * price);
    }, 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const totalAmount = calculateTotal();
    
    const purchaseData = {
      ...formData,
      totalAmount,
      items: formData.items.map(item => ({
        ...item,
        total: (parseInt(item.quantity) || 0) * (parseFloat(item.unitPrice) || 0)
      }))
    };

    onSave(purchaseData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4">
        <div 
          className="fixed inset-0 bg-[#0B4F6C] bg-opacity-30 backdrop-blur-sm" 
          onClick={onClose}
        ></div>
        
        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl p-6 animate-slideIn">
          <h2 className="text-xl font-bold bg-gradient-to-r from-[#0B4F6C] to-[#1B7A9E] bg-clip-text text-transparent mb-4">
            {purchase ? 'Edit Purchase Order' : 'Create New Purchase Order'}
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#475569] mb-2">
                  Supplier *
                </label>
                <select
                  name="supplierId"
                  value={formData.supplierId}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C] focus:border-transparent bg-white text-[#1E293B]"
                >
                  <option value="">Select Supplier</option>
                  {suppliers.map(supplier => (
                    <option key={supplier.id} value={supplier.id}>
                      {supplier.name} - {supplier.contactPerson}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#475569] mb-2">
                  Warehouse *
                </label>
                <select
                  name="warehouseId"
                  value={formData.warehouseId}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C] focus:border-transparent bg-white text-[#1E293B]"
                >
                  <option value="">Select Warehouse</option>
                  {warehouses.map(warehouse => (
                    <option key={warehouse.id} value={warehouse.id}>
                      {warehouse.name} ({warehouse.code})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#475569] mb-2">
                  Purchase Date *
                </label>
                <input
                  type="date"
                  name="purchaseDate"
                  value={formData.purchaseDate}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C] focus:border-transparent bg-white text-[#1E293B]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#475569] mb-2">
                  Expected Delivery
                </label>
                <input
                  type="date"
                  name="expectedDelivery"
                  value={formData.expectedDelivery}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C] focus:border-transparent bg-white text-[#1E293B]"
                />
              </div>
            </div>

            {/* Items */}
            <div className="border border-[#E2E8F0] rounded-xl p-4 bg-gradient-to-br from-[#F8FAFC] to-white">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-[#1E293B]">Purchase Items</h3>
                <button
                  type="button"
                  onClick={handleAddItem}
                  className="flex items-center px-3 py-1 text-sm bg-[#0B4F6C] text-white rounded-lg hover:bg-[#1B7A9E] transition-colors duration-300"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Add Item
                </button>
              </div>

              {formData.items.length === 0 ? (
                <div className="text-center py-8 text-[#64748B]">
                  <Package className="h-12 w-12 mx-auto text-[#94A3B8] mb-2" />
                  <p className="font-medium">No items added</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {formData.items.map((item, index) => (
                    <div key={index} className="grid grid-cols-12 gap-4 p-4 bg-white rounded-lg shadow-sm border border-[#E2E8F0]">
                      <div className="col-span-5">
                        <input
                          type="text"
                          placeholder="Product ID"
                          value={item.productId}
                          onChange={(e) => handleItemChange(index, 'productId', e.target.value)}
                          className="w-full px-3 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C] focus:border-transparent bg-white text-[#1E293B] placeholder-[#94A3B8]"
                          required
                        />
                      </div>
                      
                      <div className="col-span-2">
                        <input
                          type="number"
                          placeholder="Quantity"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                          className="w-full px-3 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C] focus:border-transparent bg-white text-[#1E293B] placeholder-[#94A3B8]"
                          required
                        />
                      </div>
                      
                      <div className="col-span-2">
                        <input
                          type="number"
                          placeholder="Unit Price"
                          min="0"
                          step="0.01"
                          value={item.unitPrice}
                          onChange={(e) => handleItemChange(index, 'unitPrice', e.target.value)}
                          className="w-full px-3 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C] focus:border-transparent bg-white text-[#1E293B] placeholder-[#94A3B8]"
                          required
                        />
                      </div>
                      
                      <div className="col-span-2">
                        <div className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                          <p className="font-semibold text-[#0B4F6C]">
                            ${((item.quantity || 0) * (item.unitPrice || 0)).toFixed(2)}
                          </p>
                        </div>
                      </div>
                      
                      <div className="col-span-1 flex items-center">
                        <button
                          type="button"
                          onClick={() => handleRemoveItem(index)}
                          className="text-[#EF4444] hover:text-[#DC2626] transition-colors duration-200 font-medium text-sm bg-[#EF4444]/5 hover:bg-[#EF4444]/10 px-3 py-2 rounded-lg"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  <div className="flex justify-end p-4 bg-gradient-to-r from-[#0B4F6C]/5 to-[#1B7A9E]/5 rounded-lg">
                    <div className="text-right">
                      <p className="text-sm font-medium text-[#64748B]">Total Amount</p>
                      <p className="text-2xl font-bold text-[#0B4F6C]">
                        ${calculateTotal().toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Additional Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#475569] mb-2">
                  Payment Terms
                </label>
                <select
                  name="paymentTerms"
                  value={formData.paymentTerms}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C] focus:border-transparent bg-white text-[#1E293B]"
                >
                  <option value="net_30">Net 30 Days</option>
                  <option value="net_60">Net 60 Days</option>
                  <option value="due_on_receipt">Due on Receipt</option>
                  <option value="prepaid">Prepaid</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#475569] mb-2">
                  Shipping Method
                </label>
                <select
                  name="shippingMethod"
                  value={formData.shippingMethod}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C] focus:border-transparent bg-white text-[#1E293B]"
                >
                  <option value="standard">Standard Shipping</option>
                  <option value="express">Express Shipping</option>
                  <option value="pickup">Pickup</option>
                  <option value="drop_ship">Drop Ship</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-[#475569] mb-2">
                  Notes
                </label>
                <textarea
                  name="notes"
                  rows={3}
                  value={formData.notes}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C] focus:border-transparent bg-white text-[#1E293B] placeholder-[#94A3B8]"
                  placeholder="Additional notes..."
                />
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex justify-end space-x-3 pt-6 border-t border-[#E2E8F0]">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-[#E2E8F0] text-[#475569] rounded-lg hover:bg-[#F8FAFC] transition-colors duration-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={formData.items.length === 0 || !formData.supplierId || !formData.warehouseId}
                className="px-4 py-2 bg-gradient-to-r from-[#0B4F6C] to-[#1B7A9E] text-white rounded-lg hover:from-[#0A405A] hover:to-[#156880] transition-all duration-300 shadow-lg shadow-[#0B4F6C]/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {purchase ? 'Update Purchase Order' : 'Create Purchase Order'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PurchaseForm;