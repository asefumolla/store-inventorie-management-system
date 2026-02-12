import React, { useState, useEffect } from 'react';
import { Package, Store, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { dummyDataService } from '../../data/dummyData';

const RequestForm = ({ request, onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    productId: '',
    storeId: '',
    quantity: '',
    notes: '',
    urgency: 'normal'
  });
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [stores, setStores] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchData();
    if (request) {
      setFormData({
        productId: request.productId || '',
        storeId: request.storeId || '',
        quantity: request.quantity || '',
        notes: request.notes || '',
        urgency: request.urgency || 'normal'
      });
    }
  }, [request]);

  const fetchData = () => {
    try {
      const productsData = dummyDataService.getProducts();
      const storesData = dummyDataService.getStores();
      
      setProducts(productsData);
      setStores(storesData);
    } catch (error) {
      toast.error('Failed to fetch data');
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.productId) newErrors.productId = 'Product is required';
    if (!formData.storeId) newErrors.storeId = 'Store is required';
    if (!formData.quantity || parseInt(formData.quantity) <= 0) {
      newErrors.quantity = 'Valid quantity is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    setLoading(true);
    try {
      const selectedProduct = products.find(p => p.id === formData.productId);
      const selectedStore = stores.find(s => s.id === formData.storeId);
      
      const requestData = {
        ...formData,
        quantity: parseInt(formData.quantity),
        productName: selectedProduct?.name,
        storeName: selectedStore?.name,
        requestDate: new Date().toISOString().split('T')[0],
        status: 'pending',
        isSeen: false
      };

      if (request) {
        dummyDataService.updateRequest(request.id, requestData);
        toast.success('Request updated successfully');
      } else {
        dummyDataService.createRequest(requestData);
        toast.success('Request created successfully');
      }
      onSuccess();
    } catch (error) {
      toast.error('Failed to save request');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const urgencyOptions = [
    { value: 'low', label: 'Low' },
    { value: 'normal', label: 'Normal' },
    { value: 'high', label: 'High' },
    { value: 'critical', label: 'Critical' }
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Product Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Product *
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Package className="h-5 w-5 text-gray-400" />
          </div>
          <select
            name="productId"
            value={formData.productId}
            onChange={handleChange}
            disabled={!!request}
            className={`w-full pl-10 pr-3 py-2 border ${errors.productId ? 'border-red-300' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none ${!!request ? 'bg-gray-100' : ''}`}
            required
          >
            <option value="">Select a product</option>
            {products.map(product => (
              <option key={product.id} value={product.id}>
                {product.name} - Stock: {product.stock || 0}
              </option>
            ))}
          </select>
        </div>
        {errors.productId && (
          <p className="mt-1 text-sm text-red-600">{errors.productId}</p>
        )}
      </div>

      {/* Store Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Store *
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Store className="h-5 w-5 text-gray-400" />
          </div>
          <select
            name="storeId"
            value={formData.storeId}
            onChange={handleChange}
            disabled={!!request}
            className={`w-full pl-10 pr-3 py-2 border ${errors.storeId ? 'border-red-300' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none ${!!request ? 'bg-gray-100' : ''}`}
            required
          >
            <option value="">Select a store</option>
            {stores.map(store => (
              <option key={store.id} value={store.id}>
                {store.name} - {store.location}
              </option>
            ))}
          </select>
        </div>
        {errors.storeId && (
          <p className="mt-1 text-sm text-red-600">{errors.storeId}</p>
        )}
      </div>

      {/* Quantity and Urgency */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Quantity *
          </label>
          <input
            type="number"
            name="quantity"
            min="1"
            value={formData.quantity}
            onChange={handleChange}
            className={`w-full px-3 py-2 border ${errors.quantity ? 'border-red-300' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none`}
            placeholder="Enter quantity"
            required
          />
          {errors.quantity && (
            <p className="mt-1 text-sm text-red-600">{errors.quantity}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Urgency Level
          </label>
          <select
            name="urgency"
            value={formData.urgency}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            required
          >
            {urgencyOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Notes */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Notes (Optional)
        </label>
        <textarea
          name="notes"
          rows={3}
          value={formData.notes}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          placeholder="Additional information about this request..."
        />
      </div>

      {/* Form Actions */}
      <div className="flex justify-end space-x-3 pt-6 border-t">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          {loading ? 'Saving...' : (request ? 'Update Request' : 'Create Request')}
        </button>
      </div>
    </form>
  );
};

export default RequestForm;