"use client";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useShop } from "@/context/ShopContext";
import ProductCard from "@/components/ProductCard";
export default function WishlistPage(){const {wishlist}=useShop(); if(!wishlist.length)return <div className="empty-page"><Heart/><h1>Your wishlist is empty</h1><p>Save your favourite cakes here for later.</p><Link className="btn-primary" href="/cakes">Discover Cakes</Link></div>; return <div className="section"><div className="container"><div className="page-heading"><span>Saved for later</span><h1>My Wishlist</h1></div><div className="product-grid">{wishlist.map(p=><ProductCard product={p} key={p.id}/>)}</div></div></div>}
