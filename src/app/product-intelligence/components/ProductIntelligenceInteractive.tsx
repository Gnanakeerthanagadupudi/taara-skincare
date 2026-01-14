'use client';

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import ProductCard from './ProductCard';
import FilterPanel from './FilterPanel';
import ComparisonModal from './ComparisonModal';
import IngredientAnalyzer from './IngredientAnalyzer';

interface Product {
  id: string;
  name: string;
  brand: string;
  image: string;
  alt: string;
  price: number;
  rating: number;
  reviewCount: number;
  matchScore: number;
  keyIngredients: string[];
  concerns: string[];
  skinTypes: string[];
  dermatologistApproved: boolean;
}

interface FilterOption {
  id: string;
  label: string;
  count: number;
}

const ProductIntelligenceInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [selectedSkinTypes, setSelectedSkinTypes] = useState<string[]>([]);
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState('');
  const [comparisonProducts, setComparisonProducts] = useState<Product[]>([]);
  const [showComparison, setShowComparison] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('match');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Hydrating Serum with Hyaluronic Acid Complex',
    brand: 'SkinScience Labs',
    image: "https://images.unsplash.com/photo-1656147962464-5060440361c4",
    alt: 'Clear glass serum bottle with dropper on white marble surface with green leaves',
    price: 45.99,
    rating: 4.8,
    reviewCount: 1247,
    matchScore: 95,
    keyIngredients: ['Hyaluronic Acid', 'Vitamin B5', 'Glycerin'],
    concerns: ['Dehydration', 'Fine Lines', 'Dullness'],
    skinTypes: ['dry', 'normal', 'combination'],
    dermatologistApproved: true
  },
  {
    id: '2',
    name: 'Niacinamide 10% + Zinc 1% Brightening Treatment',
    brand: 'Pure Derma',
    image: "https://images.unsplash.com/photo-1642942015352-0cdf9b407bbe",
    alt: 'White pump bottle with minimalist design on beige background with cotton flowers',
    price: 32.50,
    rating: 4.6,
    reviewCount: 892,
    matchScore: 92,
    keyIngredients: ['Niacinamide', 'Zinc PCA', 'Tamarind Extract'],
    concerns: ['Hyperpigmentation', 'Large Pores', 'Uneven Tone'],
    skinTypes: ['oily', 'combination', 'normal'],
    dermatologistApproved: true
  },
  {
    id: '3',
    name: 'Retinol 0.5% Night Renewal Cream',
    brand: 'AgeLess Beauty',
    image: "https://images.unsplash.com/photo-1671789407776-686e0be21bfc",
    alt: 'Luxurious cream jar with gold lid on dark wooden surface with rose petals',
    price: 68.00,
    rating: 4.9,
    reviewCount: 2134,
    matchScore: 88,
    keyIngredients: ['Retinol', 'Peptides', 'Ceramides'],
    concerns: ['Wrinkles', 'Loss of Firmness', 'Texture'],
    skinTypes: ['normal', 'dry', 'mature'],
    dermatologistApproved: true
  },
  {
    id: '4',
    name: 'Salicylic Acid 2% Acne Treatment Gel',
    brand: 'ClearSkin Solutions',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ed47e579-1764803511007.png",
    alt: 'Blue gel tube on clean white surface with water droplets and eucalyptus leaves',
    price: 28.99,
    rating: 4.5,
    reviewCount: 1567,
    matchScore: 90,
    keyIngredients: ['Salicylic Acid', 'Tea Tree Oil', 'Aloe Vera'],
    concerns: ['Acne', 'Blackheads', 'Oiliness'],
    skinTypes: ['oily', 'acne-prone', 'combination'],
    dermatologistApproved: true
  },
  {
    id: '5',
    name: 'Vitamin C 15% Brightening Serum',
    brand: 'Radiance Labs',
    image: "https://images.unsplash.com/photo-1608571899712-2109dac47629",
    alt: 'Amber glass dropper bottle on marble surface with orange slices and green leaves',
    price: 52.00,
    rating: 4.7,
    reviewCount: 1089,
    matchScore: 87,
    keyIngredients: ['Vitamin C', 'Ferulic Acid', 'Vitamin E'],
    concerns: ['Dark Spots', 'Dullness', 'Uneven Tone'],
    skinTypes: ['all'],
    dermatologistApproved: false
  },
  {
    id: '6',
    name: 'Gentle Ceramide Barrier Repair Moisturizer',
    brand: 'SensitiveCare',
    image: "https://images.unsplash.com/photo-1666291323340-88a7c3391117",
    alt: 'White cream jar with soft pink lid on pastel background with cotton and flowers',
    price: 39.99,
    rating: 4.8,
    reviewCount: 945,
    matchScore: 93,
    keyIngredients: ['Ceramides', 'Centella Asiatica', 'Squalane'],
    concerns: ['Sensitivity', 'Redness', 'Barrier Damage'],
    skinTypes: ['sensitive', 'dry', 'normal'],
    dermatologistApproved: true
  }];


  const skinTypes: FilterOption[] = [
  { id: 'dry', label: 'Dry', count: 124 },
  { id: 'oily', label: 'Oily', count: 98 },
  { id: 'combination', label: 'Combination', count: 156 },
  { id: 'sensitive', label: 'Sensitive', count: 87 },
  { id: 'normal', label: 'Normal', count: 142 },
  { id: 'acne-prone', label: 'Acne-Prone', count: 76 }];


  const concerns: FilterOption[] = [
  { id: 'acne', label: 'Acne', count: 89 },
  { id: 'wrinkles', label: 'Wrinkles', count: 112 },
  { id: 'hyperpigmentation', label: 'Hyperpigmentation', count: 95 },
  { id: 'dehydration', label: 'Dehydration', count: 134 },
  { id: 'sensitivity', label: 'Sensitivity', count: 78 },
  { id: 'large-pores', label: 'Large Pores', count: 67 }];


  const priceRanges: FilterOption[] = [
  { id: 'under-30', label: 'Under $30', count: 145 },
  { id: '30-50', label: '$30 - $50', count: 198 },
  { id: '50-75', label: '$50 - $75', count: 87 },
  { id: 'over-75', label: 'Over $75', count: 45 }];


  const handleSkinTypeChange = (skinType: string) => {
    setSelectedSkinTypes((prev) =>
    prev.includes(skinType) ? prev.filter((t) => t !== skinType) : [...prev, skinType]
    );
  };

  const handleConcernChange = (concern: string) => {
    setSelectedConcerns((prev) =>
    prev.includes(concern) ? prev.filter((c) => c !== concern) : [...prev, concern]
    );
  };

  const handlePriceRangeChange = (range: string) => {
    setSelectedPriceRange(range === selectedPriceRange ? '' : range);
  };

  const handleClearFilters = () => {
    setSelectedSkinTypes([]);
    setSelectedConcerns([]);
    setSelectedPriceRange('');
  };

  const handleCompare = (productId: string) => {
    const product = mockProducts.find((p) => p.id === productId);
    if (!product) return;

    setComparisonProducts((prev) => {
      const isAlreadyComparing = prev.some((p) => p.id === productId);
      if (isAlreadyComparing) {
        return prev.filter((p) => p.id !== productId);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), product];
      }
      return [...prev, product];
    });
  };

  const handleViewDetails = (productId: string) => {
    console.log('View details for product:', productId);
  };

  const handleRemoveFromComparison = (productId: string) => {
    setComparisonProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const handleIngredientAnalyze = (ingredient: string) => {
    console.log('Analyzing ingredient:', ingredient);
  };

  const filteredProducts = mockProducts.filter((product) => {
    if (selectedSkinTypes.length > 0) {
      const hasMatchingSkinType = selectedSkinTypes.some((type) =>
      product.skinTypes.includes(type)
      );
      if (!hasMatchingSkinType) return false;
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesSearch =
      product.name.toLowerCase().includes(query) ||
      product.brand.toLowerCase().includes(query) ||
      product.keyIngredients.some((ing) => ing.toLowerCase().includes(query));
      if (!matchesSearch) return false;
    }

    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'match':
        return b.matchScore - a.matchScore;
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="pt-24 pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="animate-pulse space-y-8">
              <div className="h-12 bg-muted rounded w-1/3"></div>
              <div className="h-64 bg-muted rounded"></div>
            </div>
          </div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background">
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-headline font-semibold text-foreground mb-4">
              Product Intelligence
            </h1>
            <p className="text-lg font-body text-muted-foreground max-w-3xl">
              Discover science-backed skincare recommendations tailored to your unique skin profile.
              Our AI-powered analysis cuts through marketing noise to find products that truly work
              for you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-8">
            <div className="lg:col-span-1">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden w-full mb-4 px-4 py-2 bg-primary text-primary-foreground rounded-md font-body text-sm font-medium flex items-center justify-center gap-2">

                <Icon name="AdjustmentsHorizontalIcon" size={20} />
                {showFilters ? 'Hide Filters' : 'Show Filters'}
              </button>

              <div className={`${showFilters ? 'block' : 'hidden'} lg:block space-y-6`}>
                <FilterPanel
                  skinTypes={skinTypes}
                  concerns={concerns}
                  priceRanges={priceRanges}
                  selectedSkinTypes={selectedSkinTypes}
                  selectedConcerns={selectedConcerns}
                  selectedPriceRange={selectedPriceRange}
                  onSkinTypeChange={handleSkinTypeChange}
                  onConcernChange={handleConcernChange}
                  onPriceRangeChange={handlePriceRangeChange}
                  onClearFilters={handleClearFilters} />


                <IngredientAnalyzer onAnalyze={handleIngredientAnalyze} />
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="bg-card rounded-lg shadow-soft p-4 mb-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Icon
                      name="MagnifyingGlassIcon"
                      size={20}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />

                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search products or ingredients..."
                      className="w-full pl-10 pr-4 py-2 border border-border rounded-md font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary" />

                  </div>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-4 py-2 border border-border rounded-md font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary">

                    <option value="match">Best Match</option>
                    <option value="rating">Highest Rated</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                </div>
              </div>

              {comparisonProducts.length > 0 &&
              <div className="bg-accent/10 border border-accent rounded-lg p-4 mb-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon name="ScaleIcon" size={20} className="text-accent" />
                      <span className="font-body text-sm font-medium text-foreground">
                        {comparisonProducts.length} product{comparisonProducts.length !== 1 ? 's' : ''} selected for comparison
                      </span>
                    </div>
                    <button
                    onClick={() => setShowComparison(true)}
                    className="px-4 py-2 bg-accent text-accent-foreground rounded-md font-body text-sm font-medium hover:shadow-soft transition-all duration-300">

                      Compare Now
                    </button>
                  </div>
                </div>
              }

              <div className="mb-4">
                <p className="text-sm font-body text-muted-foreground">
                  Showing {sortedProducts.length} of {mockProducts.length} products
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {sortedProducts.map((product) =>
                <ProductCard
                  key={product.id}
                  product={product}
                  onCompare={handleCompare}
                  onViewDetails={handleViewDetails}
                  isComparing={comparisonProducts.some((p) => p.id === product.id)} />

                )}
              </div>

              {sortedProducts.length === 0 &&
              <div className="text-center py-16">
                  <Icon name="FaceFrownIcon" size={48} className="text-muted mx-auto mb-4" />
                  <h3 className="text-xl font-headline font-semibold text-foreground mb-2">
                    No products found
                  </h3>
                  <p className="text-sm font-body text-muted-foreground mb-4">
                    Try adjusting your filters or search query
                  </p>
                  <button
                  onClick={handleClearFilters}
                  className="px-6 py-2 bg-primary text-primary-foreground rounded-md font-body text-sm font-medium hover:shadow-soft transition-all duration-300">

                    Clear Filters
                  </button>
                </div>
              }
            </div>
          </div>
        </div>
      </div>

      {showComparison &&
      <ComparisonModal
        products={comparisonProducts}
        onClose={() => setShowComparison(false)}
        onRemoveProduct={handleRemoveFromComparison} />

      }
    </div>);

};

export default ProductIntelligenceInteractive;