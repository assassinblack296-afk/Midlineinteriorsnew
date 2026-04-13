import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Share2, 
  Heart, 
  Phone, 
  Calendar,
  User,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import { useProduct } from '../../hooks/useProducts';
import ImageGallery from '../../components/common/ImageGallery';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getCategoryColor, formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const { data: product, isLoading, error } = useProduct(id);

  useEffect(() => {
    if (product) {
      document.title = `${product.name} | Luxe Interiors`;
    }
  }, [product]);

  useEffect(() => {
    if (error) {
      toast.error('Product not found');
      navigate('/products');
    }
  }, [error, navigate]);

  const handleShare = async () => {
    try {
      await navigator.share({
        title: product?.name,
        text: product?.description,
        url: window.location.href,
      });
    } catch {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="xl" />
      </div>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-secondary-50 border-b border-secondary-200">
        <div className="container-custom py-4">
          <div className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-secondary-500 hover:text-primary-600 transition-colors">
              Home
            </Link>
            <ArrowRight className="w-4 h-4 text-secondary-400" />
            <Link to="/products" className="text-secondary-500 hover:text-primary-600 transition-colors">
              Projects
            </Link>
            <ArrowRight className="w-4 h-4 text-secondary-400" />
            <span className="text-secondary-900">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Back Button - Mobile */}
      <div className="container-custom py-4 lg:hidden">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-secondary-600 hover:text-primary-600 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Projects
        </button>
      </div>

      {/* Main Content */}
      <section className="py-8 md:py-12">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ImageGallery images={product.images} productName={product.name} />
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-6"
            >
              {/* Category & Actions */}
              <div className="flex items-center justify-between">
                <span className={`px-4 py-1.5 rounded-full text-sm font-medium ${getCategoryColor(product.category)}`}>
                  {product.category}
                </span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleShare}
                    className="p-2 text-secondary-500 hover:text-primary-600 hover:bg-primary-50 rounded-full transition-colors"
                  >
                    <Share2 className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-secondary-500 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-secondary-900">
                {product.name}
              </h1>

              {/* Description */}
              <p className="text-secondary-600 text-lg leading-relaxed">
                {product.description}
              </p>

              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-6 py-4 border-y border-secondary-200">
                <div className="flex items-center text-secondary-600">
                  <Calendar className="w-5 h-5 mr-2 text-primary-500" />
                  <span className="text-sm">{formatDate(product.createdAt)}</span>
                </div>
                <div className="flex items-center text-secondary-600">
                  <User className="w-5 h-5 mr-2 text-primary-500" />
                  <span className="text-sm">{product.createdBy?.name || 'Luxe Interiors Team'}</span>
                </div>
                {product.price && (
                  <div className="flex items-center text-primary-600 font-semibold">
                    <span className="text-lg">
                      Starting from ₹{(product.price / 100000).toFixed(2)} Lakh
                    </span>
                  </div>
                )}
              </div>

              {/* Features */}
              {product.tags && product.tags.length > 0 && (
                <div>
                  <h3 className="text-lg font-serif font-semibold text-secondary-900 mb-3">
                    Features
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-secondary-100 text-secondary-700 rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Specifications */}
              {product.specifications && Object.keys(product.specifications).length > 0 && (
                <div>
                  <h3 className="text-lg font-serif font-semibold text-secondary-900 mb-3">
                    Specifications
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="bg-secondary-50 rounded-lg p-3">
                        <p className="text-xs text-secondary-500 uppercase">{key}</p>
                        <p className="text-sm font-medium text-secondary-900">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA */}
              <div className="space-y-3 pt-4">
                <Link
                  to="/contact"
                  className="flex items-center justify-center w-full px-8 py-4 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-colors group"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Get Free Quote
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <p className="text-center text-sm text-secondary-500">
                  Free consultation • No obligation • Expert advice
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-16 bg-secondary-50 border-t border-secondary-200">
        <div className="container-custom">
          <h2 className="text-2xl font-serif font-bold text-secondary-900 mb-8">
            More {product.category} Projects
          </h2>
          <Link
            to={`/products?category=${product.category}`}
            className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors"
          >
            View All {product.category} Designs
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
