import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatDate(date, options = {}) {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    ...options
  });
}

export function formatPrice(price, currency = 'USD') {
  if (price === null || price === undefined) return '';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(price);
}

export function truncateText(text, maxLength = 100) {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
}

export function generateSlug(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getInitials(name) {
  if (!name) return '';
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function scrollToElement(elementId, offset = 80) {
  const element = document.getElementById(elementId);
  if (element) {
    const top = element.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

export const categories = [
  { id: 'Kitchen', name: 'Kitchen', icon: 'ChefHat', description: 'Modern & functional kitchen designs' },
  { id: 'Wardrobe', name: 'Wardrobe', icon: 'Shirt', description: 'Custom storage solutions' },
  { id: 'Living Room', name: 'Living Room', icon: 'Sofa', description: 'Elegant living spaces' },
  { id: 'Bedroom', name: 'Bedroom', icon: 'Bed', description: 'Peaceful bedroom interiors' },
  { id: 'Dining Room', name: 'Dining Room', icon: 'UtensilsCrossed', description: 'Stylish dining areas' },
  { id: 'Bathroom', name: 'Bathroom', icon: 'Bath', description: 'Luxury bathroom designs' },
  { id: 'Office', name: 'Office', icon: 'Briefcase', description: 'Professional workspaces' },
  { id: 'Other', name: 'Other', icon: 'LayoutGrid', description: 'Unique custom designs' },
];

export const categoryColors = {
  'Kitchen': 'bg-orange-100 text-orange-800',
  'Wardrobe': 'bg-blue-100 text-blue-800',
  'Living Room': 'bg-green-100 text-green-800',
  'Bedroom': 'bg-purple-100 text-purple-800',
  'Dining Room': 'bg-red-100 text-red-800',
  'Bathroom': 'bg-cyan-100 text-cyan-800',
  'Office': 'bg-gray-100 text-gray-800',
  'Other': 'bg-yellow-100 text-yellow-800',
};

export function getCategoryColor(category) {
  return categoryColors[category] || 'bg-gray-100 text-gray-800';
}
