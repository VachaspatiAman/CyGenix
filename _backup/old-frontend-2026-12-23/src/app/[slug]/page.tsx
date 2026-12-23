"use client";
import { use } from "react";
import Link from "next/link";

export const dynamic = "force-dynamic";

const copy:Record<string,{title:string;body:string}>={
 about:{title:"About Cygenix",body:"Cygenix brings experienced independent talent and ambitious businesses together through a clear, credit-based marketplace."},
 "how-it-works":{title:"How it works",body:"Publish a project, compare proposals, reserve credits for accepted work, and release earnings after approval."},
 freelancers:{title:"Explore freelancers",body:"Discover independent specialists across design, engineering, marketing, and operations."},
 projects:{title:"Explore projects",body:"Find focused opportunities with clear budgets and deadlines."},
 pricing:{title:"Pricing and credits",body:"Demo packages convert at a configurable platform rate. Credit quantities are not real currency."},
 contact:{title:"Contact us",body:"Use this demo form to prepare a support request. No message will leave the browser."},
 faq:{title:"Frequently asked questions",body:"How do credits work? Credits reserve budget for projects and settle to freelancers after approved delivery."},
 help:{title:"Help center",body:"Browse demo setup, wallet, project, and account guidance."},
 privacy:{title:"Privacy policy",body:"Draft — this demo stores only non-sensitive workspace state in browser storage."},
 terms:{title:"Terms and conditions",body:"Draft — review by legal counsel is required before production use."},
};

export default function PublicPage({params}:{params:Promise<{slug:string}>}){const {slug}=use(params);const page=copy[slug]||{title:slug.replace("-"," "),body:"This public page is ready for the supplied Cygenix design reference."};return <main style={{minHeight:"100vh"}}>
  <nav style={{height:76,maxWidth:1180,margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 24px",borderBottom:"1px solid #eee9e1"}}><Link href="/" style={{textDecoration:"none",fontFamily:"Georgia",fontWeight:700,fontSize:20,color:"#332a24"}}>CyGenix</Link><div style={{display:"flex",gap:8}}><Link href="/login" className="btn-secondary" style={{textDecoration:"none"}}>Log in</Link><Link href="/role" className="btn-primary" style={{textDecoration:"none",background:"#87623f"}}>Get started</Link></div></nav>
  <section style={{maxWidth:1180,margin:"0 auto",padding:"80px 24px",background:"#fbfaf7"}}>
    <div className="badge badge-green" style={{marginBottom:18}}>CyGenix</div><h1 style={{fontFamily:"Georgia, serif",fontSize:"clamp(42px,7vw,72px)",letterSpacing:"-4px",margin:"0 0 20px",maxWidth:800}}>{page.title}</h1><p style={{fontFamily:"Arial",fontSize:18,lineHeight:1.7,color:"#777166",maxWidth:680}}>{page.body}</p>
    {(slug==="freelancers"||slug==="projects")&&<div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginTop:36}}>{[1,2,3].map(i=><div className="surface" key={i} style={{padding:22}}><span className="badge badge-green">{slug==="freelancers"?"Available":"Open"}</span><h3 style={{margin:"18px 0 8px"}}>{slug==="freelancers"?["Brand designer","React engineer","Content strategist"][i-1]:["Mobile app redesign","Analytics dashboard","Launch campaign"][i-1]}</h3><p style={{color:"#788178"}}>{slug==="freelancers"?"Vetted independent professional":"Fixed budget · Demo project"}</p></div>)}</div>}
  </section>
</main>}
