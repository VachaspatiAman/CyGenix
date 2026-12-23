"use client";
import { use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAppStore } from "@/store/app-store";

export const dynamic = "force-dynamic";

export default function RegisterPage({params}:{params:Promise<{role:string}>}){
  const {role}=use(params);
  const router=useRouter();
  const login=useAppStore(s=>s.login);
  const isBusiness=role==="business";
  function submit(){login(isBusiness?"BUSINESS":"FREELANCER");toast.success("Demo account created");router.push(isBusiness?"/business/dashboard":"/freelancer/dashboard")}
  return <main style={{minHeight:"100vh",display:"grid",gridTemplateColumns:".8fr 1.2fr"}}>
    <div style={{background:"#17372a",color:"#fff",padding:48}}><Link href="/" style={{color:"#fff",textDecoration:"none",fontWeight:900,fontSize:24}}>cygenix.</Link><h1 style={{fontSize:48,marginTop:"35vh"}}>{isBusiness?"Grow with the right talent.":"Build work you are proud of."}</h1></div>
    <div style={{display:"grid",placeItems:"center",padding:32}}><div style={{width:"min(520px,100%)"}}><h2>Create your {isBusiness?"business":"freelancer"} account</h2><div style={{display:"grid",gap:12}}><input className="input" placeholder={isBusiness?"Company name":"Full name"} /><input className="input" placeholder="Email address" /><input className="input" type="password" placeholder="Password" /><button className="btn-primary" onClick={submit}>Create demo account</button></div><p style={{color:"#667085",fontSize:13}}>Already have an account? <Link href="/login" style={{color:"#557b64"}}>Sign in</Link></p></div></div>
  </main>
}
