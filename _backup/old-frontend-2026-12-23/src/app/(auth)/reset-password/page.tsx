"use client";
import Link from "next/link";
import { toast } from "sonner";
export default function ResetPassword(){
  return <main style={{minHeight:"100vh",display:"grid",placeItems:"center",background:"#fbfaf7",padding:24}}>
    <div style={{width:"min(420px,100%)",background:"#fff",border:"1px solid #ebe5db",borderRadius:12,padding:34}}>
      <Link href="/" style={{color:"#332a24",textDecoration:"none",fontFamily:"Georgia",fontWeight:700}}>CyGenix</Link>
      <h1 style={{fontFamily:'Georgia,"Times New Roman",serif',fontSize:34,margin:"36px 0 18px"}}>Reset password</h1>
      <input className="input" type="password" placeholder="New password"/><input className="input" type="password" placeholder="Confirm new password" style={{marginTop:10}}/>
      <button className="btn-primary" style={{width:"100%",marginTop:14,background:"#87623f"}} onClick={()=>toast.success("Demo password updated")}>Update password</button>
    </div>
  </main>
}
