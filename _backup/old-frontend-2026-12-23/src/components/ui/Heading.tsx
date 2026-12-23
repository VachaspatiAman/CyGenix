import type { ReactNode } from "react";
export function Heading({children,level=2}:{children:ReactNode;level?:1|2|3}){
  if(level===1)return <h1 style={{fontFamily:"var(--cy-font-serif)",letterSpacing:"-1.5px",margin:"0 0 16px"}}>{children}</h1>;
  if(level===3)return <h3 style={{fontFamily:"var(--cy-font-serif)",margin:"0 0 8px"}}>{children}</h3>;
  return <h2 style={{fontFamily:"var(--cy-font-serif)",margin:"0 0 12px"}}>{children}</h2>;
}
