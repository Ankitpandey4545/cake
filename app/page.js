"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Sparkles, Truck, Leaf, Gift, Clock } from "lucide-react";
import { categories, products, offers } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { useEffect, useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [heroIndex, setHeroIndex] = useState(0);
  const heroImages = [
    "/cakes/cake-01.jpg",
    "/cakes/cake-02.jpg",
    "/cakes/cake-03.jpg",
    "/cakes/cake-04.jpg",
    "/cakes/cake-05.jpg",
    "/cakes/cake-06.jpg",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((current) => (current + 1) % heroImages.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [heroImages.length]);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter subscription logic here
    console.log("Subscribed with email:", email);
  };

  return (
    <>
      <section className="hero">
        <Image
          key={heroImages[heroIndex]}
          src={heroImages[heroIndex]}
          alt="Celebration cake"
          fill
          priority
          sizes="100vw"
          className="hero-slide"
        />
        <div className="hero-shade" />
        <div className="container hero-content">
          <span className="eyebrow">Fresh from our ovens</span>
          <h1>
            Make Every Celebration <em>Sweeter</em>
          </h1>
          <p>Delicious cakes crafted with love for every special moment.</p>
          <div className="hero-actions">
            <Link className="btn-primary" href="/cakes">
              Shop Now <ArrowRight />
            </Link>
            <Link className="btn-light" href="/cakes">
              Explore Cakes
            </Link>
          </div>
          <div className="hero-trust">
            <span>
              <b>4.9</b> ★ Customer rating
            </span>
            <span>
              <b>30 min</b> express dispatch
            </span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span>Celebrate every moment</span>
              <h2>Shop by Category</h2>
            </div>
            <Link href="/cakes">
              View all <ArrowRight />
            </Link>
          </div>
          <div className="category-grid">
            {categories.map((cat, i) => (
              <Link
                href={`/cakes?category=${encodeURIComponent(cat.name)}`}
                className="category-card"
                key={cat.name}
              >
                <div>
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 640px) 50vw, 20vw"
                  />
                </div>
                <h3>{cat.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section warm">
        <div className="container">
          <div className="section-heading">
            <div>
              <span>Customer favourites</span>
              <h2>Best Selling Cakes</h2>
            </div>
            <Link href="/cakes">
              View all <ArrowRight />
            </Link>
          </div>
          <div className="product-grid">
            {products.slice(0, 8).map((product) => (
              <ProductCard product={product} key={product.id} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="offer-grid">
            {offers.map((offer, i) => (
              <Link
                href="/offers"
                className={`offer-card offer-${i}`}
                key={offer.title}
              >
                <Image
                  src={offer.image}
                  alt={offer.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="offer-overlay" />
                <div>
                  <span>Exclusive offer</span>
                  <h3>{offer.title}</h3>
                  <p>{offer.subtitle}</p>
                  <b>
                    Shop now <ArrowRight />
                  </b>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section trust-section">
        <div className="container">
          <div className="section-heading centered">
            <div>
              <span>Why choose us</span>
              <h2>Made for moments that matter</h2>
            </div>
          </div>
          <div className="trust-grid">
            <div>
              <Leaf />
              <h3>Freshly Baked</h3>
              <p>Baked fresh every day with care.</p>
            </div>
            <div>
              <Sparkles />
              <h3>Premium Ingredients</h3>
              <p>Only the finest ingredients make the cut.</p>
            </div>
            <div>
              <Gift />
              <h3>Beautiful Designs</h3>
              <p>Thoughtfully finished for every occasion.</p>
            </div>
            <div>
              <ShieldCheck />
              <h3>Secure Ordering</h3>
              <p>A simple and safe shopping experience.</p>
            </div>
            <div>
              <Clock />
              <h3>Perfect Timing</h3>
              <p>Flexible time slots for your celebration.</p>
            </div>
            <div>
              <Truck />
              <h3>Fast Delivery</h3>
              <p>Reliable delivery across the city.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section warm">
        <div className="container">
          <div className="section-heading">
            <div>
              <span>Sweet words</span>
              <h2>Love from our customers</h2>
            </div>
          </div>
          <div className="reviews">
            <article>
              <div>★★★★★</div>
              <p>
                “The cake looked exactly as pictured and tasted incredibly fresh.
                It made our anniversary evening special.”
              </p>
              <b>Riya Sharma</b>
              <small>Verified buyer • Delhi</small>
            </article>
            <article>
              <div>★★★★★</div>
              <p>
                “Delivered right on time with beautiful packaging. The chocolate
                truffle was a huge hit with everyone!”
              </p>
              <b>Aditya Verma</b>
              <small>Verified buyer • Delhi</small>
            </article>
            <article>
              <div>★★★★★</div>
              <p>
                “Their custom photo cake was perfect. Easy ordering and excellent
                service from start to finish.”
              </p>
              <b>Neha Gupta</b>
              <small>Verified buyer • Delhi</small>
            </article>
          </div>
        </div>
      </section>

      <section className="section gallery-section">
        <div className="container">
          <div className="section-heading centered">
            <div>
              <span>@cakepalaceindia</span>
              <h2>Made to be shared</h2>
            </div>
          </div>
          <div className="instagram-grid">
            {products.slice(8, 14).map((p) => (
              <Link href={`/cakes/product/${p.id}`} key={p.id}>
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="(max-width: 640px) 33vw, 16vw"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="newsletter">
        <div className="container">
          <div>
            <span>Join the Cake Club</span>
            <h2>Sweet news in your inbox</h2>
            <p>Get exclusive offers and celebration inspiration.</p>
          </div>
          <form onSubmit={handleNewsletterSubmit}>
            <input
              type="email"
              required
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button>Subscribe</button>
          </form>
        </div>
      </section>
    </>
  );
}
