'use client';

import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Product {
  id: string;
  name: string;
  brand: string;
  image: string;
  alt: string;
  price: number;
  rating: number;
  matchScore: number;
  keyIngredients: string[];
  concerns: string[];
  skinTypes: string[];
  dermatologistApproved: boolean;
}

interface ComparisonModalProps {
  products: Product[];
  onClose: () => void;
  onRemoveProduct: (productId: string) => void;
}

const ComparisonModal = ({ products, onClose, onRemoveProduct }: ComparisonModalProps) => {
  if (products.length === 0) return null;

  return (
    <div className="fixed inset-0 bg-foreground/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-background rounded-lg shadow-elevated max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-2xl font-headline font-semibold text-foreground">
            Product Comparison
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-md text-foreground hover:bg-secondary transition-colors duration-300"
            aria-label="Close comparison"
          >
            <Icon name="XMarkIcon" size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product.id} className="bg-card rounded-lg shadow-soft overflow-hidden">
                <div className="relative">
                  <div className="h-48 overflow-hidden bg-muted">
                    <AppImage
                      src={product.image}
                      alt={product.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button
                    onClick={() => onRemoveProduct(product.id)}
                    className="absolute top-2 right-2 p-1.5 bg-background rounded-full shadow-soft hover:bg-destructive hover:text-destructive-foreground transition-all duration-300"
                    aria-label="Remove from comparison"
                  >
                    <Icon name="XMarkIcon" size={16} />
                  </button>
                  {product.dermatologistApproved && (
                    <div className="absolute top-2 left-2 bg-success text-success-foreground px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                      <Icon name="CheckBadgeIcon" size={12} variant="solid" />
                      Derm
                    </div>
                  )}
                </div>

                <div className="p-4 space-y-4">
                  <div>
                    <p className="text-xs font-body text-muted-foreground mb-1">{product.brand}</p>
                    <h3 className="text-base font-headline font-semibold text-foreground line-clamp-2">
                      {product.name}
                    </h3>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-body text-muted-foreground">Match Score</span>
                      <span className="text-sm font-body font-semibold text-primary">
                        {product.matchScore}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-body text-muted-foreground">Rating</span>
                      <div className="flex items-center gap-1">
                        <Icon name="StarIcon" size={14} variant="solid" className="text-warning" />
                        <span className="text-sm font-body font-semibold text-foreground">
                          {product.rating}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-body text-muted-foreground">Price</span>
                      <span className="text-sm font-body font-semibold text-foreground">
                        ${product.price.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-body text-muted-foreground mb-2">Key Ingredients</p>
                    <div className="flex flex-wrap gap-1">
                      {product.keyIngredients.slice(0, 3).map((ingredient, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-md font-body"
                        >
                          {ingredient}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-body text-muted-foreground mb-2">Targets</p>
                    <div className="flex flex-wrap gap-1">
                      {product.concerns.slice(0, 2).map((concern, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-md font-body"
                        >
                          {concern}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonModal;