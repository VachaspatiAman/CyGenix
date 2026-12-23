"use client";
import { ReactNode, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BriefcaseBusiness, LayoutDashboard, FolderKanban, Users, Wallet, MessageSquare, Settings, UserRound, Search, Bell, ChevronDown, Menu, X, LogOut, BarChart3, CircleDollarSign, ShieldCheck, TicketCheck, Layers3, ScrollText, FolderHeart, RotateCcw } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useAppStore } from "@/store/app-store";
import type { Role } from "@/types";

const navByRole: Record<Role,{label:string;href:string;icon:LucideIcon}[]> = {
  BUSINESS:[
    {label:"Overview",href:"/business/dashboard",icon:LayoutDashboard},{label:"Projects",href:"/business/projects",icon:FolderKanban},{label:"Freelancers",href:"/business/freelancers",icon:Users},{label:"Proposals",href:"/business/proposals",icon:FolderHeart},{label:"Contracts",href:"/business/contracts",icon:BriefcaseBusiness},{label:"Wallet",href:"/business/wallet",icon:Wallet},{label:"Messages",href:"/business/messages",icon:MessageSquare},{label:"Profile",href:"/business/profile",icon:UserRound},{label:"Settings",href:"/business/settings",icon:Settings},
  ],
  FREELANCER:[
    {label:"Overview",href:"/freelancer/dashboard",icon:LayoutDashboard},{label:"Find work",href:"/freelancer/explore",icon:Search},{label:"Proposals",href:"/freelancer/proposals",icon:FolderHeart},{label:"Projects",href:"/freelancer/projects",icon:FolderKanban},{label:"Portfolio",href:"/freelancer/portfolio",icon:BriefcaseBusiness},{label:"Wallet",href:"/freelancer/wallet",icon:Wallet},{label:"Withdrawals",href:"/freelancer/withdrawals",icon:CircleDollarSign},{label:"Messages",href:"/freelancer/messages",icon:MessageSquare},{label:"Profile",href:"/freelancer/profile",icon:UserRound},{label:"Settings",href:"/freelancer/settings",icon:Settings},
  ],
  SUPER_ADMIN:[
    {label:"Overview",href:"/admin/dashboard",icon:LayoutDashboard},{label:"Businesses",href:"/admin/businesses",icon:BriefcaseBusiness},{label:"Freelancers",href:"/admin/freelancers",icon:Users},{label:"Projects",href:"/admin/projects",icon:FolderKanban},{label:"Transactions",href:"/admin/transactions",icon:CircleDollarSign},{label:"Withdrawals",href:"/admin/withdrawals",icon:Wallet},{label:"Analytics",href:"/admin/analytics",icon:BarChart3},{label:"Disputes",href:"/admin/disputes",icon:ShieldCheck},{label:"Support",href:"/admin/support",icon:TicketCheck},{label:"Categories",href:"/admin/categories",icon:Layers3},{label:"Notifications",href:"/admin/notifications",icon:Bell},{label:"Audit logs",href:"/admin/audit-logs",icon:ScrollText},{label:"Settings",href:"/admin/settings",icon:Settings},
  ],
};

export function DashboardShell({role,children,title}:{role:Role;children:ReactNode;title:string}) {
  const [open,setOpen]=useState(false);
  const [profileOpen,setProfileOpen]=useState(false);
  const [searchOpen,setSearchOpen]=useState(false);
  const [searchTerm,setSearchTerm]=useState("");
  const pathname=usePathname();
  const router=useRouter();
  const {user,logout,notifications,reset}=useAppStore();
  const nav=navByRole[role];
  const unread=notifications.filter(n=>!n.read).length;
  function signOut(){logout();router.push("/login");}
  return (
    <div style={{minHeight:"100vh",background:"#fbfaf7",fontFamily:'Arial, Helvetica, sans-serif'}}>
      {open&&<button aria-label="Close menu" onClick={()=>setOpen(false)} style={{position:"fixed",inset:0,zIndex:40,background:"#27231f55",border:0}} />}
      <aside style={{position:"fixed",zIndex:50,left:0,top:0,bottom:0,width:248,background:"#f7f3ea",color:"#37312a",borderRight:"1px solid #e8e1d5",transform:open?"translateX(0)":undefined,transition:"transform .25s"}} className={`dashboard-aside ${open?"is-open":""}`}>
        <div style={{height:72,padding:"0 22px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <Link href="/" style={{color:"#332a24",textDecoration:"none",fontFamily:'Georgia,serif',fontWeight:700,fontSize:21}}>CyGenix<span style={{color:"#87623f"}}></span></Link>
          <button aria-label="Close navigation" onClick={()=>setOpen(false)} style={{border:0,background:"transparent",color:"#62594f",display:"none"}} className="mobile-close"><X size={20}/></button>
        </div>
        <nav style={{padding:"12px 12px",display:"grid",gap:3}}>
          {nav.map(item=>{const Icon=item.icon;const active=pathname===item.href||pathname.startsWith(`${item.href}/`);return <Link key={item.href} href={item.href} onClick={()=>setOpen(false)} style={{display:"flex",alignItems:"center",gap:11,padding:"11px 12px",borderRadius:8,textDecoration:"none",color:active?"#fff":"#62594f",background:active?"#87623f":"transparent",fontWeight:active?800:600,fontSize:13}}><Icon size={17}/>{item.label}</Link>})}
        </nav>
        <button onClick={signOut} style={{position:"absolute",bottom:18,left:12,right:12,border:"1px solid #ddd4c6",borderRadius:8,background:"transparent",color:"#62594f",padding:"11px",display:"flex",alignItems:"center",justifyContent:"center",gap:8,cursor:"pointer"}}><LogOut size={17}/>Sign out</button>
      </aside>
      <main style={{marginLeft:248,minHeight:"100vh"}}>
        <header style={{height:72,background:"#fff",borderBottom:"1px solid var(--cy-line)",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 28px",position:"sticky",top:0,zIndex:30}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <button aria-label="Open navigation" onClick={()=>setOpen(true)} style={{border:0,background:"transparent",display:"none"}} className="mobile-menu"><Menu size={22}/></button>
            <h1 style={{margin:0,fontFamily:'Georgia, "Times New Roman", serif',fontSize:22}}>{title}</h1>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <button aria-label="Search" onClick={()=>setSearchOpen(!searchOpen)} style={{width:38,height:38,border:"1px solid #e4e8e2",borderRadius:"50%",background:"#fff",display:"grid",placeItems:"center",cursor:"pointer"}}><Search size={17}/></button>
            <Link href={`/${role==="BUSINESS"?"business":role==="FREELANCER"?"freelancer":"admin"}/notifications`} aria-label="Notifications" style={{position:"relative",width:38,height:38,border:"1px solid #e4e8e2",borderRadius:"50%",background:"#fff",display:"grid",placeItems:"center",color:"#26352e",textDecoration:"none"}}><Bell size={17}/>{unread>0&&<span style={{position:"absolute",right:-2,top:-3,minWidth:17,height:17,borderRadius:9,background:"#dc6d5a",color:"#fff",fontSize:10,fontWeight:800,display:"grid",placeItems:"center"}}>{unread}</span>}</Link>
            <button onClick={()=>setProfileOpen(!profileOpen)} aria-expanded={profileOpen} style={{position:"relative",display:"flex",alignItems:"center",gap:8,paddingLeft:4,border:0,background:"transparent",color:"#27231f",cursor:"pointer"}}>
              <div style={{width:38,height:38,borderRadius:"50%",background:"#dfead6",display:"grid",placeItems:"center",fontWeight:800}}>{user?.name?.[0]||"C"}</div>
              <div style={{lineHeight:1.1}}><b style={{fontSize:13}}>{user?.name||"Demo User"}</b><div style={{fontSize:11,color:"#7a827c",marginTop:4}}>{role.replace("_"," ")}</div></div><ChevronDown size={15}/>
              {profileOpen&&<span className="cy-profile-menu" onClick={event=>event.stopPropagation()}>
                <Link href={`/${role==="BUSINESS"?"business":role==="FREELANCER"?"freelancer":"admin"}/profile`} onClick={()=>setProfileOpen(false)}><UserRound size={14}/> Profile</Link>
                <Link href={`/${role==="BUSINESS"?"business":role==="FREELANCER"?"freelancer":"admin"}/settings`} onClick={()=>setProfileOpen(false)}><Settings size={14}/> Settings</Link>
                <button onClick={()=>{reset();setProfileOpen(false);router.push("/")}}><RotateCcw size={14}/> Reset demo data</button>
                <button onClick={()=>{logout();setProfileOpen(false);router.push("/login")}}><LogOut size={14}/> Sign out</button>
              </span>}
            </button>
          </div>
        </header>
        {searchOpen&&<div className="cy-global-search"><Search size={17}/><input autoFocus value={searchTerm} onChange={event=>setSearchTerm(event.target.value)} onKeyDown={event=>{if(event.key==="Enter"){router.push(`/${role==="BUSINESS"?"business":role==="FREELANCER"?"freelancer":"admin"}/${role==="FREELANCER"?"explore":"projects"}?q=${encodeURIComponent(searchTerm)}`);setSearchOpen(false)}}} placeholder="Search projects, people, and activity"/><button aria-label="Close search" onClick={()=>setSearchOpen(false)}><X size={17}/></button></div>}
        <div style={{padding:"24px 28px 40px",maxWidth:1500,margin:"0 auto"}}>{children}<footer className="cy-footer"><span>© 2026 CyGenix · Demo workspace</span><span>Credits are simulated and have no cash value.</span></footer></div>
      </main>
      <style jsx global>{`@media(max-width:900px){.dashboard-aside{transform:translateX(-100%)}.dashboard-aside.is-open{transform:translateX(0)!important}main{margin-left:0!important}.mobile-menu,.mobile-close{display:grid!important}.mobile-close{display:flex!important}}@media(max-width:600px){header{padding:0 16px!important}.dashboard-header-copy{display:none}}`}</style>
    </div>
  );
}
