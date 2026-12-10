"use client";
import Link from "next/link";
import Image from "next/image";
import { Heart, Star, Eye, ShoppingBag } from "lucide-react";
import { useShop } from "@/context/ShopContext";

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const liked = wishlist.some(x => x.id === product.id);
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);
  return (
    <article className="product-card">
      <div className="product-media">
        <Link href={`/cakes/product/${product.id}`}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        </Link>
        {product.premium && <span className="badge premium-badge">Premium</span>}
        {product.bestseller && <span className="badge bestseller-badge">Bestseller</span>}
        <button
          className={`wish ${liked ? "liked" : ""}`}
          onClick={() => toggleWishlist(product)}
          aria-label="Add to wishlist"
        >
          <Heart fill={liked ? "currentColor" : "none"} />
        </button>
        <Link href={`/cakes/product/${product.id}`} className="quick-view">
          <Eye /> Quick view
        </Link>
      </div>
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <Link href={`/cakes/product/${product.id}`}><h3>{product.name}</h3></Link>
        <div className="rating"><Star fill="currentColor" /> <strong>{product.rating}</strong><span>(124)</span></div>
        <div className="price-row">
          <strong>₹{product.price}</strong>
          <del>₹{product.originalPrice}</del>
          <span>{discount}% off</span>
        </div>
        <button className="add-cart" onClick={() => addToCart(product)}><ShoppingBag /> Add to Cart</button>
      </div>
    </article>
  );
}