"use client";
import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, Star, Minus, Plus, ShoppingBag, Truck, ShieldCheck } from "lucide-react";
import { products } from "@/data/products";
import { useShop } from "@/context/ShopContext";
import ProductCard from "@/components/ProductCard";

export default function ProductPage({ params }) {
  const { id } = use(params);
  const product = products.find(p => p.id === Number(id)) || products[0];
  const [weight,setWeight] = useState("1 kg");
  const [flavour,setFlavour] = useState(product.flavour);
  const [eggless,setEggless] = useState(product.eggless);
  const [message,setMessage] = useState("");
  const [deliveryDate,setDeliveryDate] = useState("");
  const [timeSlot,setTimeSlot] = useState("10 AM – 12 PM");
  const [quantity,setQuantity] = useState(1);
  const [active,setActive] = useState(0);
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const router = useRouter();
  const price = product.weightPrices[weight];
  const liked = wishlist.some(x=>x.id===product.id);
  const buy = () => { addToCart(product,{weight,flavour,eggless,message,deliveryDate,timeSlot,quantity,price}); router.push("/cart"); };
  return <><div className="container detail-wrap"><div className="detail-gallery"><div className="detail-main"><Image src={product.images[active]} alt={product.name} fill sizes="(max-width: 768px) 100vw, 50vw" /></div><div className="detail-thumbs">{product.images.map((img,i)=><button className={active===i?"active":""} onClick={()=>setActive(i)} key={img}><Image src={img} alt="Cake view" fill sizes="100px" /></button>)}</div></div><div className="detail-info"><div className="detail-category">{product.category}</div><h1>{product.name}</h1><div className="detail-rating"><span><Star fill="currentColor" /> {product.rating}</span><small>124 verified reviews</small></div><div className="detail-price"><strong>₹{price}</strong><del>₹{Math.round(price*1.22)}</del><span>{Math.round((1-price/(price*1.22))*100)}% off</span></div><p className="detail-desc">{product.description}</p><div className="option-block"><h3>Select weight</h3><div className="option-row">{Object.keys(product.weightPrices).map(w=><button className={weight===w?"selected":""} onClick={()=>setWeight(w)} key={w}>{w}</button>)}</div></div><div className="option-block"><h3>Select flavour</h3><div className="option-row">{[product.flavour,"Chocolate","Vanilla","Red Velvet","Butterscotch","Strawberry","Black Forest","Coffee"].filter((flavourName,index,all)=>all.indexOf(flavourName)===index).map(flavourName=><button className={flavour===flavourName?"selected":""} onClick={()=>setFlavour(flavourName)} key={flavourName}>{flavourName}</button>)}</div></div><div className="option-block"><h3>Choose cake type</h3><div className="option-row"><button className={eggless?"selected":""} onClick={()=>setEggless(true)}>Eggless</button><button className={!eggless?"selected":""} onClick={()=>setEggless(false)}>With Egg</button></div></div><div className="option-block"><h3>Message on cake <small>(optional)</small></h3><input className="text-input" value={message} onChange={e=>setMessage(e.target.value)} maxLength={30} placeholder="Happy Birthday Ananya" /></div><div className="option-block delivery-row"><div><h3>Delivery date</h3><input type="date" className="text-input" value={deliveryDate} onChange={e=>setDeliveryDate(e.target.value)} /></div><div><h3>Time slot</h3><select className="text-input" value={timeSlot} onChange={e=>setTimeSlot(e.target.value)}><option>10 AM – 12 PM</option><option>12 PM – 3 PM</option><option>3 PM – 6 PM</option><option>7 PM – 10 PM</option></select></div></div><div className="buy-row"><div className="quantity"><button onClick={()=>setQuantity(q=>Math.max(1,q-1))}><Minus /></button><b>{quantity}</b><button onClick={()=>setQuantity(q=>q+1)}><Plus /></button></div><button className="add-cart detail-add" onClick={()=>addToCart(product,{weight,flavour,eggless,message,quantity,price})}><ShoppingBag /> Add to Cart</button><button className="wish-detail" onClick={()=>toggleWishlist(product)}><Heart fill={liked?"currentColor":"none"}/></button></div><button className="btn-primary buy-now" onClick={buy}>Buy Now</button><div className="delivery-benefits"><span><Truck /> Fresh, carefully packed delivery</span><span><ShieldCheck /> Secure & easy checkout</span></div></div></div><div className="container detail-tabs"><section><h2>Product details</h2><p>{product.description}</p></section><section><h2>Ingredients</h2><p>{product.ingredients}</p></section><section><h2>Storage</h2><p>{product.storage}</p></section></div><div className="container related"><div className="section-heading"><div><span>You may also like</span><h2>Related Cakes</h2></div></div><div className="product-grid">{products.filter(p=>p.id!==product.id).slice(0,4).map(p=><ProductCard product={p} key={p.id}/>)}</div></div></>;
}