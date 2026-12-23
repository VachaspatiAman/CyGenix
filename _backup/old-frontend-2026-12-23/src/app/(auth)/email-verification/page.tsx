"use client";
import Link from "next/link";
import { Check } from "lucide-react";
export default function EmailVerification(){
  return <main style={{minHeight:"100vh",display:"grid",placeItems:"center",background:"#fbfaf7",padding:24}}>
    <div style={{width:"min(440px,100%)",textAlign:"center",background:"#fff",border:"1px solid #ebe5db",borderRadius:12,padding:42}}>
      <div style={{width:58,height:58,borderRadius:"50%",background:"#edf3e8",color:"#66845b",display:"grid",placeItems:"center",margin:"0 auto"}}><Check size={28}/></div>
      <h1 style={{fontFamily:"Georgia",fontSize:38,margin:"22px 0 10px"}}>Email verified</h1>
      <p style={{color:"#777166",fontFamily:"Arial",fontSize:13,lineHeight:1.7}}>Your demo account is ready. Continue to your CyGenix workspace.</p>
      <Link href="/login" className="btn-primary" style={{textDecoration:"none",background:"#87623f",marginTop:12}}>Continue to login</Link>
    </div>
  </main>
}
