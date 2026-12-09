import Link from "next/link";
import Image from "next/image";
import { offers } from "@/data/products";
export default function Offers(){return <div className="section"><div className="container"><div className="page-heading"><span>Exclusive deals</span><h1>Special Offers</h1></div><div className="offer-grid">{offers.map((o,i)=><Link href="/cakes" className={`offer-card offer-${i}`} key={o.title}><Image src={o.image} alt={o.title} fill sizes="50vw"/><div className="offer-overlay"/><div><span>Limited time</span><h3>{o.title}</h3><p>{o.subtitle}</p><b>Shop now →</b></div></Link>)}</div></div></div>}
