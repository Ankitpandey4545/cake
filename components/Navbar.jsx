"";
"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Search, UserRound, Heart, ShoppingBag, Menu, X, CakeSlice } from "lucide-react";
import { useShop } from "@/context/ShopContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { cartCount, wishlist } = useShop();
  const links = [["Home","/"],["All Cakes","/cakes"],["Birthday Cakes","/cakes?category=Birthday"],["Anniversary","/cakes?category=Anniversary"],["Photo Cakes","/cakes?category=Photo"],["Designer Cakes","/cakes?category=Designer"],["Combos & Gifts","/offers"]];
  return <>
    <div className="topbar">Free delivery in Delhi on orders above ₹799 <span>•</span> Midnight delivery available</div>
    <header className="navbar">
      <div className="nav-wrap">
        <button className="icon-btn mobile-menu" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
        <Link href="/" className="brand logo-brand" aria-label="Cake Palace Home">
          <Image src="/cake-palace-logo.svg" alt="Cake Palace" width={72} height={72} priority />
          <span><strong>CAKE PALACE</strong><small>BAKE HAPPINESS</small></span>
        </Link>
        <nav className="desktop-nav">{links.map(([name,href]) => <Link href={href} key={name}>{name}</Link>)}</nav>
        <div className="nav-actions">
          <button className="icon-btn" onClick={() => setSearchOpen(v => !v)} aria-label="Search"><Search /></button>
          <Link href="/account" className="icon-btn desktop-action" aria-label="Account"><UserRound /></Link>
          <Link href="/wishlist" className="icon-btn count-wrap" aria-label="Wishlist"><Heart /><b>{wishlist.length}</b></Link>
          <Link href="/cart" className="icon-btn count-wrap" aria-label="Cart"><ShoppingBag /><b>{cartCount}</b></Link>
        </div>
      </div>
      {searchOpen && <div className="search-panel"><form action="/cakes"><Search /><input name="q" placeholder="Search cakes, flavours, occasions…" autoFocus /><button>Search</button></form></div>}
    </header>
    <div className={`mobile-drawer ${open ? "open" : ""}`}><div className="drawer-head"><Link href="/" className="brand logo-brand"><Image src="/cake-palace-logo.svg" alt="Cake Palace" width={58} height={58}/><strong>CAKE PALACE</strong></Link><button className="icon-btn" onClick={() => setOpen(false)}><X /></button></div>{links.map(([name,href]) => <Link onClick={() => setOpen(false)} href={href} key={name}>{name}</Link>)}<Link onClick={() => setOpen(false)} href="/contact">Contact Us</Link></div>
    {open && <button className="drawer-overlay" onClick={() => setOpen(false)} aria-label="Close menu" />}
  </>;
}