export default function DesignSystem(){
  return <main style={{minHeight:"100vh",background:"#fbfaf7",padding:"48px 24px"}}>
    <div style={{maxWidth:1100,margin:"0 auto"}}>
      <span style={{fontFamily:"Arial",fontSize:11,color:"#777166"}}>CYGENIX PLATFORM</span>
      <h1 style={{fontFamily:"Georgia",fontSize:52,margin:"12px 0 32px"}}>Design system</h1>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12}}>
        {[["Ink","#27231f"],["Brown","#87623f"],["Warm cream","#fbfaf7"],["Sage","#edf3e8"]].map(([name,color])=><div key={name} style={{background:"#fff",border:"1px solid #ebe5db",borderRadius:10,padding:14}}><div style={{height:100,borderRadius:7,background:color}}/><b style={{display:"block",fontFamily:"Arial",fontSize:12,marginTop:12}}>{name}</b><code style={{color:"#777166",fontSize:11}}>{color}</code></div>)}
      </div>
    </div>
  </main>
}
