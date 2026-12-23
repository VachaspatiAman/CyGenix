"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAppStore } from "@/store/app-store";
import type { Role } from "@/types";

export default function LoginPage(){
  const router=useRouter();
  const login=useAppStore(s=>s.login);
  const [email,setEmail]=useState("business@cygenix.demo");
  function signIn(role:Role){
    login(role);
    toast.success(`Signed in as ${role==="SUPER_ADMIN"?"Super Admin":role.toLowerCase()}`);
    router.push(role==="BUSINESS"?"/business/dashboard":role==="FREELANCER"?"/freelancer/dashboard":"/admin/dashboard");
  }
  return <main style={{minHeight:"100vh",display:"grid",gridTemplateColumns:"1fr 1fr",background:"#fbfaf7"}}>
    <div style={{background:"#f2ede3",color:"#332a24",padding:"48px",display:"flex",flexDirection:"column",justifyContent:"space-between"}}>
      <Link href="/" style={{color:"#332a24",textDecoration:"none",fontFamily:'Georgia,serif',fontWeight:700,fontSize:24}}>CyGenix</Link>
      <div><h1 style={{fontFamily:'Georgia,serif',fontSize:56,lineHeight:1,letterSpacing:"-3px",maxWidth:460}}>Welcome back to better work.</h1><p style={{color:"#777166",lineHeight:1.7,maxWidth:430,fontFamily:"Arial"}}>Your projects, talent, and credits — all in one focused workspace.</p></div>
      <small style={{color:"#b8c7bb"}}>Demo environment · No real credentials or payments</small>
    </div>
    <div style={{display:"grid",placeItems:"center",padding:32}}>
      <div style={{width:"min(420px,100%)"}}>
        <h2 style={{fontSize:32,margin:"0 0 8px"}}>Sign in</h2><p style={{color:"#667085",marginBottom:28}}>Choose a fictional demo account to continue.</p>
        <label style={{fontSize:13,fontWeight:700}}>Email address</label><input className="input" value={email} onChange={e=>setEmail(e.target.value)} style={{margin:"8px 0 16px"}}/>
        <label style={{fontSize:13,fontWeight:700}}>Password</label><input className="input" type="password" value="Cygenix123!" readOnly style={{margin:"8px 0 20px"}}/>
        <div style={{display:"grid",gap:8}}>
          <button className="btn-primary" style={{background:"#87623f"}} onClick={()=>signIn(email.includes("admin")?"SUPER_ADMIN":email.includes("freelancer")?"FREELANCER":"BUSINESS")}>Sign in to demo</button>
          <button className="btn-secondary" onClick={()=>signIn("BUSINESS")}>Business demo</button>
          <button className="btn-secondary" onClick={()=>signIn("FREELANCER")}>Freelancer demo</button>
          <button className="btn-secondary" onClick={()=>signIn("SUPER_ADMIN")}>Super Admin demo</button>
        </div>
        <p style={{textAlign:"center",fontSize:13,marginTop:22}}><Link href="/forgot-password" style={{color:"#4e7560"}}>Forgot password?</Link> · <Link href="/role" style={{color:"#4e7560"}}>Create account</Link></p>
      </div>
    </div>
  </main>
}
