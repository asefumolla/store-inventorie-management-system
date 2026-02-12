import React, { useState } from 'react';
import { Upload, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { dummyDataService } from '../../data/dummyData';

const ProductForm = ({ product, categories = [], onSubmitSuccess, onCancel }) => {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [imagePreview, setImagePreview] = useState(product?.image || '');
  const [formData, setFormData] = useState({
    name: product?.name || '',
    sku: product?.sku || product?.code || '',
    category: product?.category || product?.categoryId || '',
    description: product?.description || '',
    price: product?.price || '',
    cost: product?.cost || '',
    stock: product?.stock || '',
    minStock: product?.minStock || '',
    maxStock: product?.maxStock || '',
    unit: product?.unit || 'pcs',
    weight: product?.weight || '',
    dimensions: product?.dimensions || '',
    status: product?.status || 'active',
    notes: product?.notes || '',
    image: product?.image || ''
  });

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

  // Resize image function - FULL SIZE (1920x1080)
  const resizeImage = (file, maxWidth = 1920, maxHeight = 1080) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (e) => {
        const img = new Image();
        img.src = e.target.result;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          // Calculate new dimensions - keep original aspect ratio
          if (width > height) {
            if (width > maxWidth) {
              height *= maxWidth / width;
              width = maxWidth;
            }
          } else {
            if (height > maxHeight) {
              width *= maxHeight / height;
              height = maxHeight;
            }
          }

          canvas.width = width;
          canvas.height = height;
          
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          
          // Get resized image as base64 with MAXIMUM quality
          const resizedBase64 = canvas.toDataURL('image/jpeg', 1.0);
          resolve(resizedBase64);
        };
        img.onerror = reject;
      };
      reader.onerror = reject;
    });
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file size (20MB limit for full size images)
      if (file.size > 20 * 1024 * 1024) {
        setErrors(prev => ({
          ...prev,
          image: 'Image size must be less than 20MB'
        }));
        return;
      }
      
      // Check file type
      const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        setErrors(prev => ({
          ...prev,
          image: 'Only JPEG, PNG, GIF, and WebP images are allowed'
        }));
        return;
      }
      
      try {
        // Resize image to 1920x1080 max with 100% quality
        const resizedImage = await resizeImage(file, 1920, 1080);
        setImagePreview(resizedImage);
        setFormData(prev => ({
          ...prev,
          image: resizedImage
        }));
        
        if (errors.image) {
          setErrors(prev => ({
            ...prev,
            image: undefined
          }));
        }
      } catch (error) {
        console.error('Error resizing image:', error);
        setErrors(prev => ({
          ...prev,
          image: 'Failed to process image'
        }));
      }
    }
  };

  const removeImage = () => {
    setImagePreview('');
    setFormData(prev => ({
      ...prev,
      image: ''
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name?.trim()) newErrors.name = 'Product name is required';
    if (!formData.sku?.trim()) newErrors.sku = 'SKU is required';
    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.price || parseFloat(formData.price) <= 0) {
      newErrors.price = 'Valid price is required';
    }
    if (!formData.stock || parseInt(formData.stock) < 0) {
      newErrors.stock = 'Valid stock quantity is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    setLoading(true);
    try {
      // Prepare product data
      const productData = {
        id: product?.id || `prod${Date.now()}`,
        name: formData.name,
        sku: formData.sku,
        category: formData.category,
        categoryName: categories.find(c => c.id === formData.category)?.name || '',
        description: formData.description || '',
        price: parseFloat(formData.price) || 0,
        cost: parseFloat(formData.cost) || 0,
        stock: parseInt(formData.stock) || 0,
        minStock: parseInt(formData.minStock) || 0,
        maxStock: parseInt(formData.maxStock) || 0,
        unit: formData.unit || 'pcs',
        weight: parseFloat(formData.weight) || 0,
        dimensions: formData.dimensions || '',
        status: formData.status || 'active',
        notes: formData.notes || '',
        image: formData.image || ''
      };

      if (product) {
        dummyDataService.updateProduct(product.id, productData);
        toast.success('Product updated successfully');
      } else {
        dummyDataService.createProduct(productData);
        toast.success('Product created successfully');
      }
      
      onSubmitSuccess();
    } catch (error) {
      console.error('Form submission error:', error);
      toast.error('Failed to save product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Image Upload - FULL SCREEN LARGE PREVIEW */}
      <div className="bg-gray-50 p-8 rounded-2xl border-2 border-gray-200">
        <label className="block text-2xl font-bold text-gray-900 mb-6">
          Product Image
        </label>
        <div className="flex flex-col items-center space-y-8">
          <div className="flex-shrink-0 w-full max-w-4xl">
            {imagePreview ? (
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-auto rounded-2xl object-contain border-4 border-gray-300 shadow-2xl"
                  style={{ maxHeight: '600px' }}
                />
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute -top-4 -right-4 bg-red-600 text-white rounded-full p-3 hover:bg-red-700 shadow-xl transition-all duration-200"
                >
                  <X className="h-8 w-8" />
                </button>
              </div>
            ) : (
              <div className="w-full h-96 border-4 border-dashed border-gray-400 rounded-2xl flex flex-col items-center justify-center bg-white hover:bg-gray-100 transition-colors cursor-pointer shadow-xl">
                <Upload className="h-24 w-24 text-gray-500 mb-4" />
                <span className="text-2xl font-medium text-gray-600">No image uploaded</span>
                <span className="text-lg text-gray-500 mt-2">Click the button below to upload</span>
              </div>
            )}
          </div>
          <div className="flex flex-col items-center w-full">
            <input
              type="file"
              id="product-image"
              accept="image/jpeg,image/png,image/gif,image/webp"
              onChange={handleImageChange}
              className="hidden"
            />
            <label
              htmlFor="product-image"
              className="cursor-pointer inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 text-lg font-bold transition-all duration-200 shadow-lg transform hover:scale-105"
            >
              <Upload className="h-6 w-6 mr-3" />
              {imagePreview ? 'Change High Resolution Image' : 'Upload High Resolution Image'}
            </label>
            <p className="text-base text-gray-600 mt-4">
              JPEG, PNG, GIF, WebP (max 20MB) • Auto-resized to 1920x1080 • 100% quality
            </p>
            {formData.image && (
              <p className="text-base text-green-600 mt-3 font-semibold flex items-center">
                <span className="w-3 h-3 bg-green-600 rounded-full mr-2"></span>
                ✓ Full HD image ready for display
              </p>
            )}
          </div>
        </div>
        {errors.image && (
          <p className="mt-4 text-lg text-red-600 font-medium text-center">{errors.image}</p>
        )}
      </div>

      {/* Basic Information */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Basic Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-base font-medium text-gray-700 mb-2">
              Product Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-4 py-3 border-2 ${errors.name ? 'border-red-300' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-lg`}
              placeholder="Enter product name"
              required
            />
            {errors.name && (
              <p className="mt-2 text-base text-red-600">{errors.name}</p>
            )}
          </div>

          <div>
            <label className="block text-base font-medium text-gray-700 mb-2">
              SKU *
            </label>
            <input
              type="text"
              name="sku"
              value={formData.sku}
              onChange={handleChange}
              className={`w-full px-4 py-3 border-2 ${errors.sku ? 'border-red-300' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-lg`}
              placeholder="e.g., PROD-001"
              required
            />
            {errors.sku && (
              <p className="mt-2 text-base text-red-600">{errors.sku}</p>
            )}
          </div>

          <div>
            <label className="block text-base font-medium text-gray-700 mb-2">
              Category *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={`w-full px-4 py-3 border-2 ${errors.category ? 'border-red-300' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-lg bg-white`}
              required
            >
              <option value="">Select Category</option>
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="mt-2 text-base text-red-600">{errors.category}</p>
            )}
          </div>

          <div>
            <label className="block text-base font-medium text-gray-700 mb-2">
              Unit
            </label>
            <select
              name="unit"
              value={formData.unit}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-lg bg-white"
            >
              <option value="pcs">Pieces</option>
              <option value="kg">Kilograms</option>
              <option value="g">Grams</option>
              <option value="l">Liters</option>
              <option value="ml">Milliliters</option>
              <option value="box">Box</option>
              <option value="pack">Pack</option>
              <option value="set">Set</option>
            </select>
          </div>
        </div>
      </div>

      {/* Pricing & Stock */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Pricing & Stock</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-base font-medium text-gray-700 mb-2">
              Selling Price *
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 text-xl">
                $
              </span>
              <input
                type="number"
                name="price"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={handleChange}
                className={`w-full pl-12 pr-4 py-3 border-2 ${errors.price ? 'border-red-300' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-lg`}
                placeholder="0.00"
                required
              />
            </div>
            {errors.price && (
              <p className="mt-2 text-base text-red-600">{errors.price}</p>
            )}
          </div>

          <div>
            <label className="block text-base font-medium text-gray-700 mb-2">
              Cost Price
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 text-xl">
                $
              </span>
              <input
                type="number"
                name="cost"
                step="0.01"
                min="0"
                value={formData.cost}
                onChange={handleChange}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-lg"
                placeholder="0.00"
              />
            </div>
          </div>

          <div>
            <label className="block text-base font-medium text-gray-700 mb-2">
              Current Stock *
            </label>
            <input
              type="number"
              name="stock"
              min="0"
              value={formData.stock}
              onChange={handleChange}
              className={`w-full px-4 py-3 border-2 ${errors.stock ? 'border-red-300' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-lg`}
              placeholder="0"
              required
            />
            {errors.stock && (
              <p className="mt-2 text-base text-red-600">{errors.stock}</p>
            )}
          </div>
        </div>
      </div>

      {/* Stock Management */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Stock Management</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-base font-medium text-gray-700 mb-2">
              Minimum Stock Level
            </label>
            <input
              type="number"
              name="minStock"
              min="0"
              value={formData.minStock}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-lg"
              placeholder="e.g., 10"
            />
            <p className="text-sm text-gray-600 mt-2">
              Get notified when stock falls below this level
            </p>
          </div>

          <div>
            <label className="block text-base font-medium text-gray-700 mb-2">
              Maximum Stock Level
            </label>
            <input
              type="number"
              name="maxStock"
              min="0"
              value={formData.maxStock}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-lg"
              placeholder="e.g., 1000"
            />
            <p className="text-sm text-gray-600 mt-2">
              Maximum capacity for this product
            </p>
          </div>
        </div>
      </div>

      {/* Additional Information */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Additional Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-base font-medium text-gray-700 mb-2">
              Weight (kg)
            </label>
            <input
              type="number"
              name="weight"
              step="0.01"
              min="0"
              value={formData.weight}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-lg"
              placeholder="e.g., 1.5"
            />
          </div>

          <div>
            <label className="block text-base font-medium text-gray-700 mb-2">
              Dimensions (L x W x H)
            </label>
            <input
              type="text"
              name="dimensions"
              value={formData.dimensions}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-lg"
              placeholder="e.g., 10x5x15 cm"
            />
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Description</h3>
        <textarea
          name="description"
          rows={6}
          value={formData.description}
          onChange={handleChange}
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-lg"
          placeholder="Describe the product in detail..."
        />
      </div>

      {/* Status */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-lg bg-white"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="out_of_stock">Out of Stock</option>
              <option value="discontinued">Discontinued</option>
            </select>
          </div>
        </div>
      </div>

      {/* Notes */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Additional Notes</h3>
        <textarea
          name="notes"
          rows={4}
          value={formData.notes}
          onChange={handleChange}
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-lg"
          placeholder="Any additional information..."
        />
      </div>

      {/* Form Actions */}
      <div className="flex justify-end space-x-4 pt-8 border-t-2 border-gray-200">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="px-8 py-4 border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition-colors disabled:opacity-50 text-lg font-medium"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all disabled:opacity-50 flex items-center text-lg font-bold shadow-lg transform hover:scale-105"
        >
          {loading ? (
            <>
              <span className="animate-spin rounded-full h-6 w-6 border-4 border-white border-t-transparent mr-3"></span>
              Saving...
            </>
          ) : (
            product ? 'Update Product' : 'Create Product'
          )}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;