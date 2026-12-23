import Link from "next/link";
import { BriefcaseBusiness, UserRound } from "lucide-react";
export default function RolePage(){
  return <main style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:24,background:"#fbfaf7"}}>
    <div style={{width:"min(780px,100%)",textAlign:"center"}}>
      <Link href="/" style={{textDecoration:"none",color:"#17372a",fontWeight:900,fontSize:24}}>cygenix.</Link>
      <h1 style={{fontSize:42,letterSpacing:"-2px",margin:"28px 0 8px"}}>How will you use Cygenix?</h1><p style={{color:"#667085",marginBottom:32}}>Choose a workspace to continue.</p>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        <Link href="/register/business" style={{textDecoration:"none",color:"inherit"}} className="surface" ><div style={{padding:28,textAlign:"left"}}><BriefcaseBusiness size={28}/><h2>I&apos;m a business</h2><p style={{color:"#667085",lineHeight:1.6}}>Post projects, hire specialists, and manage credits.</p><b style={{color:"#557b64"}}>Hire talent →</b></div></Link>
        <Link href="/register/freelancer" style={{textDecoration:"none",color:"inherit"}} className="surface"><div style={{padding:28,textAlign:"left"}}><UserRound size={28}/><h2>I&apos;m a freelancer</h2><p style={{color:"#667085",lineHeight:1.6}}>Find projects, submit proposals, and grow your portfolio.</p><b style={{color:"#557b64"}}>Find work →</b></div></Link>
      </div>
    </div>
  </main>
}
