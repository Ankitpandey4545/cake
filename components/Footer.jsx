import Link from "next/link";
import { CakeSlice, Camera, ThumbsUp, Send, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link href="/" className="brand footer-brand">
            <span className="brand-mark">
              <CakeSlice />
            </span>
            <span>
              <strong>CAKE PALACE</strong>
              <small>BAKE HAPPINESS</small>
            </span>
          </Link>
          <p>
            Thoughtfully baked cakes for birthdays, anniversaries and every sweet
            moment worth celebrating.
          </p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <Link href="/cakes">All Cakes</Link>
          <Link href="/offers">Special Offers</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact Us</Link>
        </div>
        <div>
          <h4>Customer Care</h4>
          <Link href="/faq">FAQs</Link>
          <Link href="/cart">My Cart</Link>
          <Link href="/wishlist">Wishlist</Link>
          <span>Privacy Policy</span>
          <span>Terms & Conditions</span>
        </div>
        <div>
          <h4>Reach Us</h4>
          <p>
            <MapPin /> Delhi, India
          </p>
          <p>
            <Phone /> +91 85888 95544
          </p>
          <p>
            <Mail /> hello@cakepalace.in
          </p>
          <div className="socials">
            <a href="#">
              <Camera />
            </a>
            <a href="#">
              <ThumbsUp />
            </a>
            <a href="#">
              <Send />
            </a>
          </div>
        </div>
      </div>
      <div className="copyright container">
        © 2026 Cake Palace. All rights reserved.
      </div>
    </footer>
  );
}