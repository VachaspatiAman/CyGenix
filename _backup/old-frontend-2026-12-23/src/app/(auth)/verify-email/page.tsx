"use client";
import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";

export default function OTPVerification(){
  const [code,setCode]=useState("");
  return <main style={{minHeight:"100vh",display:"grid",placeItems:"center",background:"#fbfaf7",padding:24}}>
    <div style={{width:"min(420px,100%)",background:"#fff",border:"1px solid #ebe5db",borderRadius:12,padding:34,fontFamily:'Georgia,"Times New Roman",serif'}}>
      <Link href="/" style={{color:"#332a24",textDecoration:"none",fontWeight:700}}>CyGenix</Link>
      <h1 style={{fontSize:34,margin:"36px 0 10px"}}>Verify your email</h1>
      <p style={{fontFamily:"Arial",fontSize:12,color:"#777166",lineHeight:1.7}}>Enter the 6-digit demo code sent to your email.</p>
      <input className="input" value={code} onChange={e=>setCode(e.target.value.replace(/\D/g,"").slice(0,6))} placeholder="000000" style={{textAlign:"center",letterSpacing:12,fontSize:22,fontFamily:"Arial",marginTop:18}}/>
      <button className="btn-primary" style={{width:"100%",marginTop:14,fontFamily:"Arial",background:"#87623f"}} onClick={()=>code.length===6?toast.success("Demo email verified"):toast.error("Enter a 6-digit code")}>Verify account</button>
      <button style={{width:"100%",border:0,background:"transparent",marginTop:14,color:"#777166",fontFamily:"Arial",fontSize:12,cursor:"pointer"}} onClick={()=>toast.success("Demo verification code resent")}>Resend code</button>
    </div>
  </main>
}
