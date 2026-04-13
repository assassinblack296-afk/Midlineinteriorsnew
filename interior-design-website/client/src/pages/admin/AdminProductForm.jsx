import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Upload, 
  X, 
  Plus,
  AlertCircle,
  Star
} from 'lucide-react';
import { useProduct, useCreateProduct, useUpdateProduct } from '../../hooks/useProducts';
import { useCategories } from '../../hooks/useProducts';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import toast from 'react-hot-toast';
import { cn } from '../../utils/helpers';

const categoryOptions = [
  'Kitchen', 'Wardrobe', 'Living Room', 'Bedroom', 
  'Dining Room', 'Bathroom', 'Office', 'Other'
];

const statusOptions = ['active', 'inactive', 'draft'];

export default function AdminProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const { data: product, isLoading: productLoading } = useProduct(id);
  const { data: categoriesData } = useCategories();
  const createMutation = useCreateProduct();
  const updateMutation = useUpdateProduct();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    status: 'active',
    featured: false,
    tags: [],
    specifications: {},
    images: [],
  });

  const [newImages, setNewImages] = useState([]);
  const [tagInput, setTagInput] = useState('');
  const [specKey, setSpecKey] = useState('');
  const [specValue, setSpecValue] = useState('');
  const [previewUrls, setPreviewUrls] = useState([]);

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || '',
        description: product.description || '',
        category: product.category || '',
        price: product.price ? (product.price / 100000).toString() : '',
        status: product.status || 'active',
        featured: product.featured || false,
        tags: product.tags || [],
        specifications: product.specifications || {},
        images: product.images || [],
      });
    }
  }, [product]);

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length + formData.images.length + newImages.length > 10) {
      toast.error('Maximum 10 images allowed');
      return;
    }
    setNewImages(prev => [...prev, ...files]);
    const newPreviews = files.map(file => URL.createObjectURL(file));
    setPreviewUrls(prev => [...prev, ...newPreviews]);
  };

  const removeExistingImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const removeNewImage = (index) => {
    setNewImages(prev => prev.filter((_, i) => i !== index));
    URL.revokeObjectURL(previewUrls[index]);
    setPreviewUrls(prev => prev.filter((_, i) => i !== index));
  };

  const addTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }));
      setTagInput('');
    }
  };

  const removeTag = (tag) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(t => t !== tag)
    }));
  };

  const addSpecification = () => {
    if (specKey.trim() && specValue.trim()) {
      setFormData(prev => ({
        ...prev,
        specifications: {
          ...prev.specifications,
          [specKey.trim()]: specValue.trim()
        }
      }));
      setSpecKey('');
      setSpecValue('');
    }
  };

  const removeSpecification = (key) => {
    setFormData(prev => {
      const newSpecs = { ...prev.specifications };
      delete newSpecs[key];
      return { ...prev, specifications: newSpecs };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.images.length + newImages.length === 0) {
      toast.error('Please add at least one image');
      return;
    }

    const submitData = {
      ...formData,
      price: formData.price ? parseFloat(formData.price) * 100000 : null,
      imagesToRemove: isEditing ? product.images.filter(img => !formData.images.includes(img)) : undefined,
      newImages: newImages.length > 0 ? newImages : undefined,
    };

    try {
      if (isEditing) {
        await updateMutation.mutateAsync({ id, data: submitData });
      } else {
        await createMutation.mutateAsync(submitData);
      }
      navigate('/admin/products');
    } catch (error) {
      console.error('Submit error:', error);
    }
  };

  if (isEditing && productLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-8">
        <button
          onClick={() => navigate('/admin/products')}
          className="p-2 hover:bg-secondary-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-secondary-600" />
        </button>
        <div>
          <h1 className="text-2xl font-serif font-bold text-secondary-900">
            {isEditing ? 'Edit Product' : 'Add New Product'}
          </h1>
          <p className="text-secondary-500 text-sm">
            {isEditing ? 'Update product details' : 'Create a new interior design project'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <div className="bg-white rounded-xl p-6 shadow-card">
          <h2 className="text-lg font-serif font-semibold text-secondary-900 mb-6">Basic Information</h2>
          
          <div className="space-y-6">
            <div>
              <label className="input-label">Product Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="input-field"
                placeholder="e.g., Modern Modular Kitchen"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="input-label">Category *</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  required
                  className="input-field"
                >
                  <option value="">Select category</option>
                  {categoryOptions.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="input-label">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="input-field"
                >
                  {statusOptions.map(status => (
                    <option key={status} value={status}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="input-label">Price (in Lakhs)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="input-field"
                  placeholder="e.g., 5.5"
                />
                <p className="text-xs text-secondary-500 mt-1">Leave empty if not applicable</p>
              </div>

              <div className="flex items-center">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="sr-only"
                  />
                  <div className={cn(
                    'w-12 h-6 rounded-full transition-colors mr-3',
                    formData.featured ? 'bg-primary-600' : 'bg-secondary-300'
                  )}>
                    <div className={cn(
                      'w-5 h-5 bg-white rounded-full shadow-md transition-transform mt-0.5 ml-0.5',
                      formData.featured ? 'translate-x-6' : 'translate-x-0'
                    )} />
                  </div>
                  <span className="text-secondary-700">Featured on homepage</span>
                </label>
              </div>
            </div>

            <div>
              <label className="input-label">Description *</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                rows={5}
                className="input-field resize-none"
                placeholder="Describe the project, materials used, design concept, etc."
              />
            </div>
          </div>
        </div>

        {/* Images */}
        <div className="bg-white rounded-xl p-6 shadow-card">
          <h2 className="text-lg font-serif font-semibold text-secondary-900 mb-6">
            Images * ({formData.images.length + newImages.length}/10)
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-4">
            {/* Existing Images */}
            {formData.images.map((image, index) => (
              <div key={`existing-${index}`} className="relative aspect-square rounded-lg overflow-hidden group">
                <img src={image} alt="" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeExistingImage(index)}
                  className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}

            {/* New Images */}
            {previewUrls.map((url, index) => (
              <div key={`new-${index}`} className="relative aspect-square rounded-lg overflow-hidden group">
                <img src={url} alt="" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeNewImage(index)}
                  className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-2 left-2 px-2 py-1 bg-yellow-500 text-white text-xs rounded">
                  New
                </div>
              </div>
            ))}

            {/* Upload Button */}
            {formData.images.length + newImages.length < 10 && (
              <label className="aspect-square rounded-lg border-2 border-dashed border-secondary-300 flex flex-col items-center justify-center cursor-pointer hover:border-primary-500 hover:bg-primary-50 transition-colors">
                <Upload className="w-8 h-8 text-secondary-400 mb-2" />
                <span className="text-sm text-secondary-500">Upload</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            )}
          </div>
          <p className="text-sm text-secondary-500">
            Upload up to 10 images. First image will be the cover. Drag and drop supported.
          </p>
        </div>

        {/* Tags */}
        <div className="bg-white rounded-xl p-6 shadow-card">
          <h2 className="text-lg font-serif font-semibold text-secondary-900 mb-6">Tags</h2>
          
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {formData.tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm flex items-center">
                {tag}
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="ml-2 hover:text-primary-900"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
              className="input-field flex-1"
              placeholder="Add a tag (e.g., Modern, Luxury, Eco-friendly)"
            />
            <Button type="button" variant="secondary" onClick={addTag}>
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Specifications */}
        <div className="bg-white rounded-xl p-6 shadow-card">
          <h2 className="text-lg font-serif font-semibold text-secondary-900 mb-6">Specifications</h2>
          
          <div className="space-y-3 mb-4">
            {Object.entries(formData.specifications).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between bg-secondary-50 p-3 rounded-lg">
                <div>
                  <span className="font-medium text-secondary-900">{key}</span>
                  <span className="text-secondary-500 mx-2">:</span>
                  <span className="text-secondary-700">{value}</span>
                </div>
                <button
                  type="button"
                  onClick={() => removeSpecification(key)}
                  className="p-1 text-red-500 hover:bg-red-50 rounded"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={specKey}
              onChange={(e) => setSpecKey(e.target.value)}
              placeholder="Property (e.g., Material)"
              className="input-field"
            />
            <div className="flex gap-2">
              <input
                type="text"
                value={specValue}
                onChange={(e) => setSpecValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSpecification())}
                placeholder="Value (e.g., Teak Wood)"
                className="input-field flex-1"
              />
              <Button type="button" variant="secondary" onClick={addSpecification}>
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center justify-end space-x-4">
          <Button
            type="button"
            variant="ghost"
            onClick={() => navigate('/admin/products')}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={createMutation.isLoading || updateMutation.isLoading}
          >
            {isEditing ? 'Update Product' : 'Create Product'}
          </Button>
        </div>
      </form>
    </div>
  );
}
