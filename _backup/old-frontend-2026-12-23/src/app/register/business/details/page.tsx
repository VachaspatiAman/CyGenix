"use client";
import Link from "next/link";
import { toast } from "sonner";
export default function BusinessDetails(){return <main style={{minHeight:"100vh",display:"grid",gridTemplateColumns:"1fr 1.2fr",background:"#fbfaf7"}}>
  <aside style={{background:"#f2ede3",padding:48}}><Link href="/" style={{textDecoration:"none",color:"#332a24",fontFamily:"Georgia",fontWeight:700}}>CyGenix</Link><h1 style={{fontFamily:"Georgia",fontSize:48,marginTop:"35vh",lineHeight:1}}>Tell us about your business.</h1></aside>
  <div style={{display:"grid",placeItems:"center",padding:32}}><div style={{width:"min(520px,100%)"}}><span style={{fontFamily:"Arial",fontSize:11,color:"#777166"}}>STEP 02 OF 03</span><h2 style={{fontFamily:"Georgia",fontSize:32}}>Business details &amp; industry</h2><div style={{display:"grid",gap:10}}><input className="input" placeholder="Company name"/><select className="input"><option>Industry</option><option>Cold chain</option><option>Retail</option><option>Manufacturing</option></select><input className="input" placeholder="Company size"/><input className="input" placeholder="Website"/><button className="btn-primary" style={{background:"#87623f"}} onClick={()=>toast.success("Business details saved")}>Continue</button></div></div></div>
</main>}
