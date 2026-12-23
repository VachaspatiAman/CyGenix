import type { ReactNode } from "react";
import { X } from "lucide-react";

export function Modal({open,title,onClose,children}:{open:boolean;title:string;onClose:()=>void;children:ReactNode}){
  if(!open)return null;
  return <div role="dialog" aria-modal="true" style={{position:"fixed",inset:0,zIndex:100,background:"rgba(39,35,31,.42)",display:"grid",placeItems:"center",padding:20}}>
    <div className="surface" style={{width:"min(560px,100%)",maxHeight:"85vh",overflow:"auto",boxShadow:"var(--cy-shadow-card)"}}>
      <div style={{height:64,padding:"0 20px",display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"1px solid var(--cy-line)"}}>
        <h2 style={{fontFamily:"var(--cy-font-serif)",fontSize:22,margin:0}}>{title}</h2>
        <button aria-label="Close" onClick={onClose} style={{border:0,background:"transparent",cursor:"pointer",color:"var(--cy-muted)"}}><X size={19}/></button>
      </div>
      <div style={{padding:20}}>{children}</div>
    </div>
  </div>;
}
