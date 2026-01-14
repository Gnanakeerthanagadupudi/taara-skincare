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
  reviewCount: number;
  matchScore: number;
  keyIngredients: string[];
  concerns: string[];
  skinTypes: string[];
  dermatologistApproved: boolean;
}

interface ProductCardProps {
  product: Product;
  onCompare: (productId: string) => void;
  onViewDetails: (productId: string) => void;
  isComparing: boolean;
}

const ProductCard = ({ product, onCompare, onViewDetails, isComparing }: ProductCardProps) => {
  return (
    <div className="bg-card rounded-lg shadow-soft hover:shadow-warm transition-all duration-300 overflow-hidden group">
      <div className="relative h-64 overflow-hidden bg-muted">
        <AppImage
          src={product.image}
          alt={product.alt}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {product.dermatologistApproved && (
            <div className="bg-success text-success-foreground px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
              <Icon name="CheckBadgeIcon" size={14} variant="solid" />
              Derm Approved
            </div>
          )}
          <div className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
            {product.matchScore}% Match
          </div>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <p className="text-xs font-body text-muted-foreground mb-1">{product.brand}</p>
            <h3 className="text-base font-headline font-semibold text-foreground line-clamp-2 mb-2">
              {product.name}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, index) => (
              <Icon
                key={index}
                name="StarIcon"
                size={14}
                variant={index < Math.floor(product.rating) ? 'solid' : 'outline'}
                className={index < Math.floor(product.rating) ? 'text-warning' : 'text-muted'}
              />
            ))}
          </div>
          <span className="text-sm font-body text-foreground font-medium">{product.rating}</span>
          <span className="text-xs font-body text-muted-foreground">({product.reviewCount})</span>
        </div>

        <div className="mb-4">
          <p className="text-xs font-body text-muted-foreground mb-2">Key Ingredients:</p>
          <div className="flex flex-wrap gap-1">
            {product.keyIngredients.slice(0, 3).map((ingredient, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-md font-body"
              >
                {ingredient}
              </span>
            ))}
            {product.keyIngredients.length > 3 && (
              <span className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-md font-body">
                +{product.keyIngredients.length - 3}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <p className="text-xl font-headline font-semibold text-foreground">
            ${product.price.toFixed(2)}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onCompare(product.id)}
              className={`p-2 rounded-md transition-all duration-300 ${
                isComparing
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground'
              }`}
              aria-label="Add to comparison"
            >
              <Icon name="ScaleIcon" size={18} />
            </button>
            <button
              onClick={() => onViewDetails(product.id)}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-body font-medium hover:shadow-soft transition-all duration-300"
            >
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;