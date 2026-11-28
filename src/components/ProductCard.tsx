import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';
import { Heart, ShoppingBag, Star, MapPin, Check, Zap } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { 
    openProductDetails, 
    addToCart, 
    expressCheckout,
    toggleFavorite, 
    isFavorite,
    formatPrice,
    openBrandShop
  } = useStore();

  const [selectedPack, setSelectedPack] = useState(
    product.currentPackSize || product.packSizes[0]?.size || 'Standard'
  );
  const [justAdded, setJustAdded] = useState(false);

  const currentPackOption = product.packSizes.find((p) => p.size === selectedPack) || product.packSizes[0];
  const price = currentPackOption ? currentPackOption.price : product.price;
  const originalPrice = currentPackOption?.originalPrice || product.originalPrice;
  
  // Calculate discount percentage if original price exists
  const discountPercent = originalPrice && originalPrice > price 
    ? Math.round(((originalPrice - price) / originalPrice) * 100) 
    : null;

  const favorited = isFavorite(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, selectedPack, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    expressCheckout(product, selectedPack, 1);
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(product.id);
  };

  const handleBrandClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.brandId) {
      openBrandShop(product.brandId);
    }
  };

  return (
    <div
      onClick={() => openProductDetails(product.id)}
      className="group bg-white rounded-2xl border border-[#e8e2d5] hover:border-[#2e6844] hover:shadow-lg transition-all duration-200 flex flex-col justify-between overflow-hidden cursor-pointer"
    >
      <div>
        {/* Product Image Box */}
        <div className="relative aspect-square overflow-hidden bg-[#f7f5f0]">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          />

          {/* Clean Badges: Discount & Category */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 items-start z-10">
            {discountPercent ? (
              <span className="bg-[#bf563b] text-white text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full shadow-xs">
                {discountPercent}% OFF
              </span>
            ) : product.badge ? (
              <span className="bg-[#1c382b] text-white text-[10px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded-full shadow-xs">
                {product.badge}
              </span>
            ) : null}
          </div>

          {/* Wishlist Button */}
          <button
            type="button"
            onClick={handleToggleFavorite}
            className={`absolute top-2.5 right-2.5 p-2 rounded-full shadow-sm backdrop-blur-md transition-all cursor-pointer z-10 ${
              favorited
                ? 'bg-white text-[#bf563b]'
                : 'bg-white/85 text-[#738a78] hover:text-[#bf563b] hover:bg-white'
            }`}
            title={favorited ? 'Remove from wishlist' : 'Save to wishlist'}
            aria-label="Wishlist"
          >
            <Heart className={`w-3.5 h-3.5 ${favorited ? 'fill-[#bf563b]' : ''}`} />
          </button>
        </div>

        {/* Product Info */}
        <div className="p-4 space-y-2">
          {/* Village Origin & Rating */}
          <div className="flex items-center justify-between text-xs text-[#6e8574]">
            <span className="flex items-center gap-1 font-medium truncate">
              <MapPin className="w-3 h-3 text-[#2e6844] shrink-0" />
              <span className="truncate">{product.villageOrigin}, {product.state}</span>
            </span>

            <div className="flex items-center gap-1 text-[#1c382b] font-semibold shrink-0">
              <Star className="w-3 h-3 fill-[#e5a024] text-[#e5a024]" />
              <span>{product.rating}</span>
            </div>
          </div>

          {/* Product Name */}
          <h3 className="font-serif font-bold text-base text-[#1c382b] leading-snug group-hover:text-[#2e6844] transition-colors line-clamp-1">
            {product.name}
          </h3>

          {/* Grower / Brand note */}
          {product.brandName && (
            <p 
              onClick={handleBrandClick}
              className="text-[11px] text-[#2e6844] hover:underline cursor-pointer font-medium line-clamp-1"
            >
              By {product.brandName}
            </p>
          )}

          {/* Pack Size Pills (if multiple sizes) */}
          {product.packSizes.length > 1 && (
            <div 
              className="flex flex-wrap gap-1 pt-1"
              onClick={(e) => e.stopPropagation()}
            >
              {product.packSizes.map((p) => (
                <button
                  key={p.size}
                  type="button"
                  onClick={() => setSelectedPack(p.size)}
                  className={`text-[10px] px-2 py-0.5 rounded-md border font-medium transition-colors cursor-pointer ${
                    selectedPack === p.size
                      ? 'bg-[#1c382b] text-white border-[#1c382b]'
                      : 'bg-[#faf8f4] text-[#55695a] border-[#e4dcce] hover:border-[#1c382b]'
                  }`}
                >
                  {p.size}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Card Footer: Clear Price & Clean Action Buttons */}
      <div className="p-4 pt-0">
        <div className="pt-3 border-t border-[#f0ece3] flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-serif font-bold text-lg text-[#1c382b]">
                {formatPrice(price)}
              </span>
              {originalPrice && (
                <span className="text-xs line-through text-[#99a89d]">
                  {formatPrice(originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[10px] text-[#738a78] block">
              Unit: {selectedPack}
            </span>
          </div>

          <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
            {/* Simple Add to Basket Button */}
            <button
              type="button"
              onClick={handleAddToCart}
              className={`py-2 px-3.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs ${
                justAdded
                  ? 'bg-[#2e6844] text-white'
                  : 'bg-[#1c382b] hover:bg-[#284c3b] text-white'
              }`}
              aria-label={`Add ${product.name} to basket`}
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5 text-white" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5 text-[#a3bfa9]" />
                  <span>Add</span>
                </>
              )}
            </button>

            {/* Quick 1-click Buy Now */}
            <button
              type="button"
              onClick={handleBuyNow}
              className="py-2 px-2.5 rounded-xl bg-[#faeee9] hover:bg-[#f6dfb2] text-[#bf563b] font-bold text-xs transition-colors cursor-pointer"
              title="Buy now with 1 click"
            >
              <Zap className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
