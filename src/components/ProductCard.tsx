import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../data/products';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const wishlisted = isInWishlist(product.id);

  return (
    <article className="group bg-[#FFFFFF] border border-[#E9E1D5] flex flex-col transition-all duration-500 hover:border-[#C6A66B]/70 hover:shadow-[0_14px_40px_rgba(41,41,41,0.06)]">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F7F5F0]">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {product.isFeatured && (
          <span className="absolute top-3.5 left-3.5 bg-[#F7F5F0]/95 backdrop-blur-sm px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#292929] border border-[#C6A66B]/40">
            Signature Piece
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#FFFFFF]/90 backdrop-blur-sm flex items-center justify-center text-[#292929] hover:text-[#C6A66B] transition-colors shadow-sm"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${wishlisted ? 'fill-[#C6A66B] text-[#C6A66B]' : ''}`}
            strokeWidth={1.5}
          />
        </button>
      </div>

      {/* Details */}
      <div className="p-6 flex-1 flex flex-col">
        <p className="text-[10px] uppercase tracking-[0.22em] text-[#C6A66B] mb-1.5">
          {product.subtitle}
        </p>
        <Link to={`/product/${product.slug}`}>
          <h3 className="font-serif-editorial text-2xl text-[#292929] group-hover:text-[#C6A66B] transition-colors leading-snug">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-[#292929]/65 mt-1 font-medium tracking-wide">
          {product.priceDisplay}
        </p>
        <p className="text-sm text-[#292929]/75 mt-3 leading-relaxed line-clamp-2 flex-1">
          {product.shortDescription}
        </p>

        <div className="mt-6 pt-4 border-t border-[#E9E1D5]/80 flex items-center gap-3">
          <Link
            to={`/product/${product.slug}`}
            className="flex-1 text-center border border-[#292929]/25 py-2.5 text-[11px] uppercase tracking-[0.18em] text-[#292929] hover:border-[#292929] transition-colors"
          >
            View Details
          </Link>
          <button
            type="button"
            onClick={() => addToCart(product.id)}
            className="flex-1 inline-flex items-center justify-center gap-2 bg-[#292929] text-[#FFFFFF] py-2.5 px-3 text-[11px] uppercase tracking-[0.18em] hover:bg-[#C6A66B] transition-colors"
          >
            <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.5} />
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
};
