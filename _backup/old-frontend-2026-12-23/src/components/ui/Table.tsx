import type { ReactNode } from "react";

export function Table({children}:{children:ReactNode}){
  return <div className="surface" style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",fontFamily:"Arial"}}>{children}</table></div>;
}
