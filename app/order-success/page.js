"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Check, Package, Home } from "lucide-react";

export default function OrderSuccess(){
  return <Suspense fallback={<div className="empty-page"><h1>Confirming demo order…</h1></div>}><SuccessContent /></Suspense>;
}

function SuccessContent(){
  const params=useSearchParams();
  const id=params.get("id")||"CPDEMO";
  return <div className="empty-page success-page"><div className="success-icon"><Check/></div><span>Frontend demo complete</span><h1>Thank you! Your order is confirmed.</h1><p>Mock Order ID: <strong>{id}</strong></p><p className="demo-note">This was a demo checkout. No real order or payment was submitted.</p><div className="success-actions"><Link className="btn-primary" href="/cakes"><Package/>Explore More Cakes</Link><Link className="btn-light" href="/"><Home/>Back to Home</Link></div></div>;
}
