import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main style={{minHeight:"100vh",background:"#fbfaf7",color:"#27231f",fontFamily:'Georgia, "Times New Roman", serif'}}>
      <nav style={{height:72,maxWidth:1180,margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 24px",borderBottom:"1px solid #eee9e1"}}>
        <Link href="/" style={{display:"flex",alignItems:"center",gap:10,textDecoration:"none",color:"#332a24"}}>
          <span style={{width:29,height:29,borderRadius:8,background:"#9a6b43",color:"#fff",display:"grid",placeItems:"center",fontFamily:"Arial",fontWeight:900}}>C</span>
          <b style={{fontFamily:"Georgia",fontSize:18}}>CyGenix</b>
        </Link>
        <div className="landing-nav" style={{display:"flex",gap:30,fontFamily:"Arial",fontSize:12}}>
          <Link href="/how-it-works" style={{textDecoration:"none",color:"#544d46"}}>How It Works</Link>
          <Link href="/freelancers" style={{textDecoration:"none",color:"#544d46"}}>Portals</Link>
          <Link href="/projects" style={{textDecoration:"none",color:"#544d46"}}>Solutions</Link>
        </div>
        <div style={{display:"flex",gap:8,fontFamily:"Arial"}}>
          <Link href="/login" style={{border:"1px solid #e5ded4",borderRadius:7,padding:"9px 13px",textDecoration:"none",color:"#4b463f",fontSize:12}}>Log In</Link>
          <Link href="/role" style={{borderRadius:7,padding:"9px 13px",textDecoration:"none",background:"#87623f",color:"#fff",fontSize:12}}>Get Started</Link>
        </div>
      </nav>

      <section style={{maxWidth:1180,margin:"0 auto",padding:"28px 24px 0"}}>
        <div style={{minHeight:330,background:"linear-gradient(135deg,#f1ecdf 0%,#faf8f3 68%,#fff 100%)",border:"1px solid #ede7dc",borderRadius:10,display:"grid",gridTemplateColumns:"1.05fr .95fr",alignItems:"center",overflow:"hidden"}}>
          <div style={{padding:"44px 36px"}}>
            <h1 style={{fontSize:"clamp(42px,5vw,58px)",lineHeight:.96,letterSpacing:"-2.5px",margin:"0 0 22px",maxWidth:560}}>
              From someone&apos;s challenge<br/>to <i style={{color:"#9a6b43",fontWeight:400}}>someone&apos;s opportunity.</i>
            </h1>
            <p style={{fontFamily:"Arial",fontSize:13,lineHeight:1.7,color:"#65605a",maxWidth:520}}>
              CyGenix connects broken business owners — shopkeepers, manufacturers, and regional enterprises — with skilled young contributors. Diagnose bottlenecks with AI, fund INR escrow safely, and receive verified outcomes.
            </p>
            <div style={{display:"flex",gap:8,marginTop:24,fontFamily:"Arial"}}>
              <Link href="/role" style={{display:"inline-flex",alignItems:"center",gap:8,borderRadius:7,padding:"11px 15px",background:"#87623f",color:"#fff",textDecoration:"none",fontSize:12,fontWeight:700}}>Create Free Account <ArrowRight size={14}/></Link>
              <Link href="/login" style={{border:"1px solid #e5ded4",borderRadius:7,padding:"11px 15px",textDecoration:"none",color:"#4b463f",fontSize:12,fontWeight:700}}>Sign In to Portal</Link>
            </div>
          </div>
          <div style={{padding:"36px",fontFamily:"Arial"}}>
            <div style={{background:"#fff",border:"1px solid #ebe5db",borderRadius:8,padding:18,boxShadow:"0 12px 32px #9a8b7220"}}>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:9,color:"#777166"}}><span>Live Platform Blueprint</span><span>AI Verified Flow</span></div>
              <div style={{marginTop:30,borderTop:"1px solid #eee9e1",paddingTop:12}}>
                <span style={{fontSize:9,color:"#777166"}}>Business challenge: Farm</span>
                <h3 style={{fontFamily:"Georgia",fontSize:20,margin:"8px 0 6px",fontWeight:600}}>Cold-Room Sensor &amp; Automation</h3>
                <p style={{fontSize:10,color:"#777166",lineHeight:1.6}}>Install IoT sensors across 4 cold-storage trucks; automate alerts and dispatch with Tally CSV sync.</p>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",borderTop:"1px solid #eee9e1",marginTop:12,paddingTop:12,fontSize:10}}>
                <div><span style={{color:"#777166"}}>Matched Contributors</span><b style={{display:"block",marginTop:5}}>3</b></div>
                <div style={{textAlign:"right"}}><span style={{color:"#777166"}}>Kartik Joshi · 6 Days</span><b style={{display:"block",fontFamily:"Georgia",fontSize:16,marginTop:5}}>₹24,000</b></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{maxWidth:1180,margin:"0 auto",padding:"0 24px"}}>
        <div style={{height:86,display:"grid",gridTemplateColumns:"repeat(4,1fr)",alignItems:"center",border:"1px solid #ede7dc",borderTop:0,borderRadius:"0 0 8px 8px",background:"#fbf8ef"}}>
          {[["1,420+","Indian SMEs active"],["₹3.8 Cr","Escrow payouts settled"],["3,900+","Verified contributors"],["0","Portfolio-headed escrow"]].map(([value,label])=><div key={label} style={{padding:"0 24px",borderRight:"1px solid #ede7dc"}}><b style={{fontSize:22}}>{value}</b><div style={{fontFamily:"Arial",fontSize:9,color:"#777166",marginTop:5}}>{label}</div></div>)}
        </div>
        <div style={{padding:"38px 0 70px"}}>
          <span style={{fontFamily:"Arial",fontSize:9,color:"#777166"}}>Structured Execution</span>
          <h2 style={{fontSize:28,margin:"8px 0"}}>Three steps from bottleneck to clarity</h2>
        </div>
      </section>
      <style>{`@media(max-width:800px){nav .landing-nav{display:none!important}.landing-nav~div{}main section>div{grid-template-columns:1fr!important}main section>div>div:last-child{display:none!important}}@media(max-width:520px){nav{padding:0 14px!important}nav>div:last-child a:first-child{display:none}}`}</style>
    </main>
  );
}
