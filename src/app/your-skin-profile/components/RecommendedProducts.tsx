import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;
  image: string;
  imageAlt: string;
  matchScore: number;
  price: string;
  keyIngredients: string[];
}

interface RecommendedProductsProps {
  products: Product[];
  onViewProduct: (productId: number) => void;
}

const RecommendedProducts = ({ products, onViewProduct }: RecommendedProductsProps) => {
  return (
    <div className="bg-card rounded-lg shadow-soft p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-headline font-semibold text-foreground">Recommended Products</h2>
        <button className="text-sm text-primary hover:text-primary/80 font-medium transition-colors duration-300">
          View all →
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="border border-border rounded-lg p-4 hover:shadow-soft transition-all duration-300 cursor-pointer"
            onClick={() => onViewProduct(product.id)}
          >
            <div className="flex gap-4">
              <div className="w-20 h-20 rounded-lg overflow-hidden bg-secondary flex-shrink-0">
                <AppImage
                  src={product.image}
                  alt={product.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="text-sm font-body font-medium text-foreground truncate">{product.name}</h3>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <Icon name="SparklesIcon" size={14} className="text-accent" />
                    <span className="text-xs font-medium text-accent">{product.matchScore}%</span>
                  </div>
                </div>
                
                <p className="text-xs text-muted-foreground mb-2">{product.brand} • {product.category}</p>
                
                <div className="flex flex-wrap gap-1 mb-2">
                  {product.keyIngredients.slice(0, 2).map((ingredient, index) => (
                    <span
                      key={index}
                      className="px-2 py-0.5 bg-secondary text-foreground text-xs rounded-full"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
                
                <p className="text-sm font-medium text-foreground">{product.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecommendedProducts;