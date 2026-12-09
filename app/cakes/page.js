"use client";
import { useMemo, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, Search } from "lucide-react";
import { products, categories } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function CakesPage() {
  return <Suspense fallback={<div className="listing-page"><div className="container"><h1>Loading cakes…</h1></div></div>}><CakesListing /></Suspense>;
}

function CakesListing() {
  const params = useSearchParams();
  const initialCategory = params.get("category") || "All";
  const [category,setCategory] = useState(initialCategory);
  const [query,setQuery] = useState(params.get("q") || "");
  const [sort,setSort] = useState("popular");
  const [maxPrice,setMaxPrice] = useState(3000);
  const [egg,setEgg] = useState("All");
  const [open,setOpen] = useState(false);
  const filtered = useMemo(() => {
    const categoryQuery = category.toLowerCase();
    const searchQuery = query.trim().toLowerCase();

    let list = products.filter(p => {
      const matchesCategory = category === "All"
        || p.category.toLowerCase().includes(categoryQuery)
        || p.name.toLowerCase().includes(categoryQuery);
      const matchesSearch = !searchQuery
        || p.name.toLowerCase().includes(searchQuery)
        || p.flavour.toLowerCase().includes(searchQuery)
        || p.category.toLowerCase().includes(searchQuery);
      const matchesEgg = egg === "All"
        || (egg === "Eggless" ? p.eggless : !p.eggless);

      return matchesCategory && matchesSearch && p.price <= maxPrice && matchesEgg;
    });
    if(sort === "low") list=[...list].sort((a,b)=>a.price-b.price);
    if(sort === "high") list=[...list].sort((a,b)=>b.price-a.price);
    if(sort === "rating") list=[...list].sort((a,b)=>b.rating-a.rating);
    return list;
  },[category,query,maxPrice,egg,sort]);
  return <div className="listing-page"><div className="container"><div className="listing-head"><div><span>Fresh & handcrafted</span><h1>All Cakes</h1></div><div className="listing-tools"><label><Search /><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search cakes" /></label><select value={sort} onChange={e=>setSort(e.target.value)}><option value="popular">Sort: Popular</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option><option value="rating">Highest Rated</option></select><button className="filter-toggle" onClick={()=>setOpen(v=>!v)}><SlidersHorizontal /> Filters</button></div></div><div className="listing-layout"><aside className={open ? "filters open" : "filters"}><div className="filter-block"><h3>Category</h3>{["All",...categories.map(c=>c.name)].map(c=> <label key={c}><input type="radio" checked={category===c} onChange={()=>setCategory(c)} /><span>{c}</span></label>)}</div><div className="filter-block"><h3>Maximum price</h3><input className="range" type="range" min="600" max="3000" step="100" value={maxPrice} onChange={e=>setMaxPrice(+e.target.value)} /><p>Up to ₹{maxPrice}</p></div><div className="filter-block"><h3>Type</h3>{["All","Eggless","With Egg"].map(c=> <label key={c}><input type="radio" checked={egg===c} onChange={()=>setEgg(c)} /><span>{c}</span></label>)}</div></aside><div><p className="result-count">Showing {filtered.length} delicious choices</p><div className="product-grid listing-grid">{filtered.map(p=><ProductCard product={p} key={p.id}/>)}</div>{filtered.length===0&&<div className="empty-state"><h2>No cakes found</h2><p>Try a different category or search.</p></div>}</div></div></div></div>;
}