// src/app/page.jsx
"use client";

import { useState, useEffect, useRef, createContext, useContext, useCallback } from "react";

// ============================================================
// THEME TOKENS — Liquid Orange Glass
// ============================================================
const T = {
  bg:          "#fff5f0",
  bgCard:      "linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.4) 100%)",
  bgCardHover: "linear-gradient(135deg, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0.6) 100%)",
  borderTop:   "rgba(255, 255, 255, 1)",
  borderBot:   "rgba(255, 255, 255, 0.4)",
  borderHover: "rgba(255, 107, 0, 0.6)",
  grad:        "linear-gradient(135deg, #ff8a00 0%, #ff5e00 50%, #f52c04 100%)",
  accent:      "#ff5e00",
  accentSoft:  "rgba(255, 94, 0, 0.12)",
  accentBorder:"rgba(255, 94, 0, 0.3)",
  glow:        "rgba(255, 94, 0, 0.35)",
  text:        "#1a0f0a",
  textMuted:   "#594a42",
  textDim:     "#a89b94",
};

// ============================================================
// MOCK DATA (Initial Fallback Data)
// ============================================================
const INITIAL_SUBJECTS = [
  { id:"ml",  name:"Machine Learning",        code:"CS601", icon:"🤖" },
  { id:"cd",  name:"Compiler Design",         code:"CS602", icon:"⚙️" },
  { id:"eh",  name:"Ethical Hacking",         code:"CS603", icon:"🔐" },
  { id:"sda", name:"Statistical Data Analysis", code:"CS604", icon:"📊" },
];

const SEMESTERS = [
  {id:"s1",label:"Sem I"},{id:"s2",label:"Sem II"},
  {id:"s3",label:"Sem III"},{id:"s4",label:"Sem IV"},
  {id:"s5",label:"Sem V"},{id:"s6",label:"Sem VI",active:true},
  {id:"s7",label:"Sem VII"},{id:"s8",label:"Sem VIII"},
];

const N = Date.now();
const INITIAL_RESOURCES = [
  {id:"r1", title:"ML Unit 1 - Supervised Learning Notes",  type:"note",  subjectId:"ml",  semesterId:"s6", fileUrl:null, fileName:"supervised_learning.pdf", fileData:null, status:"approved",uploadedBy:"alice@example.com",  timestamp:N-86400000*3 },
  {id:"r2", title:"Neural Networks & Deep Learning",        type:"note",  subjectId:"ml",  semesterId:"s6", fileUrl:null, fileName:"neural_networks.pdf",      fileData:null, status:"approved",uploadedBy:"bob@example.com",    timestamp:N-86400000*5 },
  {id:"r3", title:"ML Previous Year Paper 2023",            type:"paper", subjectId:"ml",  semesterId:"s6", fileUrl:null, fileName:"ml_paper_2023.pdf",        fileData:null, status:"approved",uploadedBy:"admin@learnhub.dev",  timestamp:N-86400000*10},
  {id:"r4", title:"ML Previous Year Paper 2022",            type:"paper", subjectId:"ml",  semesterId:"s6", fileUrl:null, fileName:"ml_paper_2022.pdf",        fileData:null, status:"approved",uploadedBy:"admin@learnhub.dev",  timestamp:N-86400000*370},
  {id:"r5", title:"Scikit-learn Official Docs",             type:"link",  subjectId:"ml",  semesterId:"s6", fileUrl:"https://scikit-learn.org/stable/",        fileName:null, fileData:null, status:"approved",uploadedBy:"carol@example.com",  timestamp:N-86400000   },
  {id:"r6", title:"Compiler Design - Lexical Analysis",     type:"note",  subjectId:"cd",  semesterId:"s6", fileUrl:null, fileName:"lexical_analysis.pdf",     fileData:null, status:"approved",uploadedBy:"alice@example.com",  timestamp:N-86400000*2 },
  {id:"r7", title:"Syntax Directed Translation Notes",      type:"note",  subjectId:"cd",  semesterId:"s6", fileUrl:null, fileName:"sdt_notes.pdf",            fileData:null, status:"approved",uploadedBy:"bob@example.com",    timestamp:N-86400000*8 },
  {id:"r8", title:"CD Previous Year Paper 2023",            type:"paper", subjectId:"cd",  semesterId:"s6", fileUrl:null, fileName:"cd_paper_2023.pdf",        fileData:null, status:"approved",uploadedBy:"admin@learnhub.dev",  timestamp:N-86400000*12},
  {id:"r9", title:"Dragon Book Resources",                  type:"link",  subjectId:"cd",  semesterId:"s6", fileUrl:"https://suif.stanford.edu/dragonbook/",   fileName:null, fileData:null, status:"approved",uploadedBy:"carol@example.com",timestamp:N-86400000*4},
  {id:"r10",title:"Ethical Hacking - Network Fundamentals", type:"note",  subjectId:"eh",  semesterId:"s6", fileUrl:null, fileName:"network_fundamentals.pdf", fileData:null, status:"approved",uploadedBy:"alice@example.com",  timestamp:N-86400000*6 },
  {id:"r11",title:"Penetration Testing Methodologies",      type:"note",  subjectId:"eh",  semesterId:"s6", fileUrl:null, fileName:"pentest_methods.pdf",      fileData:null, status:"approved",uploadedBy:"bob@example.com",    timestamp:N-86400000*9 },
  {id:"r12",title:"EH Previous Year Paper 2023",            type:"paper", subjectId:"eh",  semesterId:"s6", fileUrl:null, fileName:"eh_paper_2023.pdf",        fileData:null, status:"approved",uploadedBy:"admin@learnhub.dev",  timestamp:N-86400000*15},
  {id:"r13",title:"OWASP Top 10 Reference",                 type:"link",  subjectId:"eh",  semesterId:"s6", fileUrl:"https://owasp.org/www-project-top-ten/",  fileName:null, fileData:null, status:"approved",uploadedBy:"carol@example.com",timestamp:N-86400000*2},
  {id:"r14",title:"SDA - Probability Distributions",        type:"note",  subjectId:"sda", semesterId:"s6", fileUrl:null, fileName:"probability_dist.pdf",     fileData:null, status:"approved",uploadedBy:"alice@example.com",  timestamp:N-86400000*7 },
  {id:"r15",title:"Hypothesis Testing & Inference",         type:"note",  subjectId:"sda", semesterId:"s6", fileUrl:null, fileName:"hypothesis_testing.pdf",   fileData:null, status:"approved",uploadedBy:"bob@example.com",    timestamp:N-86400000*11},
  {id:"r16",title:"SDA Previous Year Paper 2023",           type:"paper", subjectId:"sda", semesterId:"s6", fileUrl:null, fileName:"sda_paper_2023.pdf",       fileData:null, status:"approved",uploadedBy:"admin@learnhub.dev",  timestamp:N-86400000*14},
  {id:"r17",title:"R for Statistical Computing",            type:"link",  subjectId:"sda", semesterId:"s6", fileUrl:"https://www.r-project.org/",             fileName:null, fileData:null, status:"approved",uploadedBy:"carol@example.com",  timestamp:N-86400000*3 },
  {id:"r18",title:"Clustering Algorithms - Pending Review", type:"note",  subjectId:"ml",  semesterId:"s6", fileUrl:null, fileName:"clustering.pdf",           fileData:null, status:"pending", uploadedBy:"student@example.com", timestamp:N-3600000   },
];

const MOCK_USERS = [
  { uid:"admin1",  email:"admin@learnhub.dev",  password:"admin123",   role:"admin"   },
  { uid:"student1", email:"student@example.com", password:"student123", role:"student" },
];

const SUBJECT_ICONS = ["🤖","⚙️","🔐","📊","📐","🧬","🌐","💡","🎯","🔬","📡","🧮","🖥️","📱","🔭"];

// ============================================================
// TOAST
// ============================================================
const ToastCtx = createContext(null);
function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const show = (msg, type="success") => {
    const id = Date.now();
    setToasts(t=>[...t,{id,msg,type}]);
    setTimeout(()=>setToasts(t=>t.filter(x=>x.id!==id)),4000);
  };
  return (
    <ToastCtx.Provider value={show}>
      {children}
      <div style={{position:"fixed",bottom:32,right:32,zIndex:9999,display:"flex",flexDirection:"column",gap:12}}>
        {toasts.map(t=>(
          <div key={t.id} style={{
            padding:"16px 24px",borderRadius:20,
            background:t.type==="error"?"rgba(254, 226, 226, 0.95)":"rgba(255, 255, 255, 0.95)",
            borderTop:`1px solid ${T.borderTop}`,
            borderBottom:`1px solid ${t.type==="error"?"rgba(239, 68, 68, 0.3)":T.borderBot}`,
            backdropFilter:"blur(24px) saturate(200%)",color:t.type==="error"?"#b91c1c":T.text,fontSize:14,fontWeight:700,
            boxShadow:"0 20px 40px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.05)",animation:"slideIn 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)",maxWidth:340,
            display:"flex",alignItems:"center",gap:10
          }}>
            <div style={{width:8,height:8,borderRadius:"50%",background:t.type==="error"?"#ef4444":T.accent,flexShrink:0}}/>
            {t.msg}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}
const useToast = ()=>useContext(ToastCtx);

// ============================================================
// INLINE SVG ICONS
// ============================================================
const Icon = ({name,size=16,style={}})=>{
  const ic={
    search:  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
    upload:  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>,
    file:    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>,
    paper:   <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="12" y2="16"/></svg>,
    link:    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>,
    logout:  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
    check:   <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
    x:       <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    shield:  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    clock:   <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    download:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
    eye:     <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
    trash:   <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>,
    plus:    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    back:    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>,
    grad:    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>,
    arrowup: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>,
    maximize:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>,
    book:    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>,
    edit:    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  };
  return <span style={{display:"inline-flex",...style}}>{ic[name]||null}</span>;
};

// ============================================================
// BACKGROUND
// ============================================================
const Background = ()=>(
  <div style={{position:"fixed",inset:0,overflow:"hidden",pointerEvents:"none",zIndex:0}}>
    <div style={{position:"absolute",inset:0,background:T.bg}}/>
    <div style={{position:"absolute",inset:0,opacity:0.4,
      backgroundImage:"linear-gradient(#fca5a5 1px,transparent 1px),linear-gradient(90deg,#fca5a5 1px,transparent 1px)",
      backgroundSize:"100px 100px", maskImage: "radial-gradient(ellipse at center, black 40%, transparent 80%)", WebkitMaskImage: "radial-gradient(ellipse at center, black 40%, transparent 80%)"}}/>
    <div style={{position:"absolute",width:"70vw",height:"70vw",top:"-15%",left:"-10%",borderRadius:"50%",
      background:"radial-gradient(circle, rgba(255, 138, 0, 0.4) 0%, transparent 70%)",
      filter:"blur(80px)",animation:"orbA 18s ease-in-out infinite"}}/>
    <div style={{position:"absolute",width:"60vw",height:"60vw",bottom:"-15%",right:"-10%",borderRadius:"50%",
      background:"radial-gradient(circle, rgba(255, 77, 0, 0.35) 0%, transparent 70%)",
      filter:"blur(80px)",animation:"orbB 22s ease-in-out infinite"}}/>
    <div style={{position:"absolute",width:"50vw",height:"50vw",top:"20%",left:"40%",borderRadius:"50%",
      background:"radial-gradient(circle, rgba(255, 183, 0, 0.25) 0%, transparent 70%)",
      filter:"blur(90px)",animation:"orbA 28s ease-in-out infinite reverse"}}/>
  </div>
);

// ============================================================
// GLASS CARD
// ============================================================
const GlassCard=({children,style={},hover=true,onClick,animated=false})=>{
  const [h,setH]=useState(false);
  const [active,setActive]=useState(false);
  return(
    <div onClick={onClick} onMouseEnter={()=>setH(true)} onMouseLeave={()=>{setH(false);setActive(false);}}
      onMouseDown={()=>setActive(true)} onMouseUp={()=>setActive(false)}
      style={{
        background:h&&hover?T.bgCardHover:T.bgCard,
        backdropFilter:"blur(40px) saturate(200%)",WebkitBackdropFilter:"blur(40px) saturate(200%)",
        borderTop:`1px solid ${T.borderTop}`,borderLeft:`1px solid ${T.borderTop}`,
        borderRight:`1px solid ${h&&hover?T.borderHover:T.borderBot}`,
        borderBottom:`1px solid ${h&&hover?T.borderHover:T.borderBot}`,
        borderRadius:28,transition:"all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
        cursor:onClick?"pointer":"default",
        boxShadow:h&&hover?`0 30px 60px rgba(135, 56, 31, 0.15), 0 0 40px ${T.glow}, inset 0 2px 4px rgba(255,255,255,1)`:"0 15px 35px rgba(135, 56, 31, 0.07), inset 0 2px 4px rgba(255,255,255,1)",
        transform:active&&onClick?"translateY(2px) scale(0.98)":(h&&hover&&onClick?"translateY(-8px) scale(1.03)":"translateY(0) scale(1)"),
        animation:animated?"floating 6s ease-in-out infinite":"none",...style,
      }}>{children}</div>
  );
};

// ============================================================
// BUTTON
// ============================================================
const Btn=({children,onClick,variant="primary",size="md",disabled=false,style={}})=>{
  const [a,setA]=useState(false);
  const [h,setH]=useState(false);
  const vs={
    primary:  {background:T.grad,color:"#fff",border:"none",boxShadow:`0 10px 25px ${T.glow}, inset 0 2px 4px rgba(255,255,255,0.4)`},
    secondary:{background:"rgba(255, 255, 255, 0.9)",color:T.text,borderTop:`1px solid ${T.borderTop}`,borderBottom:`1px solid ${T.borderBot}`,borderLeft:`1px solid ${T.borderTop}`,borderRight:`1px solid ${T.borderBot}`,boxShadow:"0 4px 15px rgba(135, 56, 31, 0.05)"},
    danger:   {background:"rgba(254, 226, 226, 0.9)",color:"#dc2626",borderTop:`1px solid rgba(255,255,255,0.8)`,borderBottom:"1px solid rgba(252, 165, 165, 0.8)",borderLeft:`1px solid rgba(255,255,255,0.8)`,borderRight:"1px solid rgba(252, 165, 165, 0.5)"},
    ghost:    {background:"transparent",color:T.textMuted,border:"1px solid transparent"},
  };
  const ss={
    sm:{padding:"8px 16px",fontSize:13,borderRadius:12},
    md:{padding:"12px 24px",fontSize:14,borderRadius:14},
    lg:{padding:"16px 32px",fontSize:16,borderRadius:16},
  };
  return(
    <button onClick={onClick} disabled={disabled}
      onMouseEnter={()=>setH(true)} onMouseDown={()=>setA(true)}
      onMouseUp={()=>setA(false)} onMouseLeave={()=>{setA(false);setH(false);}}
      style={{...vs[variant],...ss[size],fontWeight:800,cursor:disabled?"not-allowed":"pointer",
        opacity:disabled?0.5:1,
        transform:a?"scale(0.92) translateY(4px)":(h?"scale(1.04) translateY(-2px)":"scale(1) translateY(0)"),
        transition:"all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
        display:"inline-flex",alignItems:"center",gap:8,letterSpacing:"0.02em",fontFamily:"inherit",...style}}>
      {children}
    </button>
  );
};

// ============================================================
// BADGE
// ============================================================
const Badge=({type})=>{
  const c={
    note:    {label:"Note",      bg:"rgba(249, 115, 22, 0.15)",color:"#c2410c",border:"rgba(249, 115, 22, 0.4)"},
    paper:   {label:"Past Paper",bg:"rgba(234, 88, 12, 0.15)", color:"#9a3412",border:"rgba(234, 88, 12, 0.4)"},
    link:    {label:"Link",      bg:"rgba(225, 29, 72, 0.15)", color:"#be123c",border:"rgba(225, 29, 72, 0.4)"},
    pending: {label:"Pending",   bg:"rgba(245, 158, 11, 0.15)",color:"#d97706",border:"rgba(245, 158, 11, 0.4)"},
    approved:{label:"Approved",  bg:"rgba(16, 185, 129, 0.15)",color:"#059669",border:"rgba(16, 185, 129, 0.4)"},
  }[type]||{label:type,bg:"rgba(255,255,255,0.5)",color:T.text,border:T.borderBot};
  return(
    <span style={{display:"inline-flex",alignItems:"center",padding:"5px 14px",borderRadius:100,
      background:c.bg,color:c.color,border:`1px solid ${c.border}`,
      fontSize:11,fontWeight:900,letterSpacing:"0.06em",textTransform:"uppercase",boxShadow:"inset 0 1px 2px rgba(255,255,255,0.5)"}}>
      {c.label}
    </span>
  );
};

// ============================================================
// PDF PREVIEW MODAL
// ============================================================
function PDFPreviewModal({resource, onClose}){
  const [loaded, setLoaded] = useState(false);

  useEffect(()=>{
    document.body.style.overflow = "hidden";
    return ()=>{ document.body.style.overflow = ""; };
  },[]);

  const handleDownload = () => {
    if(resource.fileData){
      const a = document.createElement("a");
      a.href = resource.fileData;
      a.download = resource.fileName || resource.title + ".pdf";
      a.click();
    } else if(resource.fileUrl && resource.fileUrl !== "#"){
      window.open(resource.fileUrl, "_blank");
    }
  };

  const hasPDF = resource.fileData || (resource.fileUrl && resource.fileUrl !== "#");

  return(
    <div style={{position:"fixed",inset:0,background:"rgba(26,15,10,0.6)",backdropFilter:"blur(20px)",
      zIndex:200,display:"flex",flexDirection:"column",animation:"fadeIn 0.3s ease"}}>
      {/* Header */}
      <div style={{background:"rgba(255,255,255,0.9)",backdropFilter:"blur(30px)",
        borderBottom:`1px solid ${T.borderTop}`,padding:"16px 24px",
        display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0}}>
        <div style={{display:"flex",alignItems:"center",gap:16}}>
          <div style={{width:40,height:40,borderRadius:12,background:T.accentSoft,
            display:"flex",alignItems:"center",justifyContent:"center",color:T.accent}}>
            <Icon name="file" size={20}/>
          </div>
          <div>
            <p style={{margin:0,fontWeight:900,fontSize:16,color:T.text}}>{resource.title}</p>
            <p style={{margin:0,fontSize:13,color:T.textMuted,fontWeight:700}}>
              {resource.fileName || "PDF Document"} • {resource.uploadedBy}
            </p>
          </div>
        </div>
        <div style={{display:"flex",gap:12,alignItems:"center"}}>
          {hasPDF && (
            <Btn size="sm" onClick={handleDownload}><Icon name="download" size={14}/> Download</Btn>
          )}
          <button onClick={onClose} style={{background:"rgba(255,255,255,0.9)",
            border:`1px solid ${T.borderBot}`,borderRadius:12,padding:"10px 12px",
            cursor:"pointer",color:T.textMuted,transition:"all 0.2s"}}
            onMouseEnter={e=>{e.currentTarget.style.transform="scale(1.1)";e.currentTarget.style.color="#ef4444";}}
            onMouseLeave={e=>{e.currentTarget.style.transform="scale(1)";e.currentTarget.style.color=T.textMuted;}}>
            <Icon name="x" size={18}/>
          </button>
        </div>
      </div>

      {/* PDF Content Area */}
      <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",padding:24,overflow:"hidden"}}>
        {hasPDF ? (
          <div style={{width:"100%",height:"100%",maxWidth:900,position:"relative",borderRadius:20,overflow:"hidden",
            boxShadow:"0 40px 80px rgba(0,0,0,0.3)"}}>
            {!loaded && (
              <div style={{position:"absolute",inset:0,background:"rgba(255,255,255,0.9)",
                display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:16,zIndex:1}}>
                <div style={{width:48,height:48,border:`4px solid ${T.accentSoft}`,
                  borderTop:`4px solid ${T.accent}`,borderRadius:"50%",animation:"spin 1s linear infinite"}}/>
                <p style={{color:T.textMuted,fontWeight:700}}>Loading PDF...</p>
              </div>
            )}
            <iframe
              src={resource.fileData || resource.fileUrl}
              onLoad={()=>setLoaded(true)}
              style={{width:"100%",height:"100%",border:"none",borderRadius:20,background:"#fff"}}
              title={resource.title}
            />
          </div>
        ) : (
          <GlassCard style={{padding:60,textAlign:"center",maxWidth:480}} hover={false}>
            <div style={{width:100,height:100,borderRadius:28,background:T.accentSoft,
              border:`2px dashed ${T.accentBorder}`,display:"flex",alignItems:"center",
              justifyContent:"center",margin:"0 auto 24px"}}>
              <Icon name="file" size={48} style={{color:T.accent}}/>
            </div>
            <h3 style={{margin:"0 0 12px",fontSize:22,fontWeight:900,color:T.text}}>{resource.title}</h3>
            <p style={{margin:"0 0 8px",color:T.textMuted,fontWeight:700,fontSize:15}}>
              📄 {resource.fileName || "No file uploaded yet"}
            </p>
            <p style={{margin:"0 0 28px",color:T.textDim,fontSize:14,fontWeight:600,lineHeight:1.6}}>
              This is a demo resource. In a real deployment, the actual PDF file would be stored and displayed here. Upload a real PDF to preview it.
            </p>
            <div style={{padding:"16px 20px",borderRadius:16,background:T.accentSoft,
              border:`1px solid ${T.accentBorder}`,display:"inline-block"}}>
              <p style={{margin:0,color:T.accent,fontSize:13,fontWeight:800}}>
                💡 Upload a real PDF file to enable preview
              </p>
            </div>
          </GlassCard>
        )}
      </div>
    </div>
  );
}

// ============================================================
// ADD SUBJECT MODAL
// ============================================================
function AddSubjectModal({onClose, onAdd, existingCodes}){
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [icon, setIcon] = useState("📚");
  const [semesterId, setSemesterId] = useState("s6");
  const toast = useToast();

  const handleAdd = () => {
    if(!name.trim()){ toast("Please enter a subject name","error"); return; }
    if(!code.trim()){ toast("Please enter a subject code","error"); return; }
    if(existingCodes.includes(code.trim().toUpperCase())){
      toast("Subject code already exists","error"); return;
    }
    onAdd({ name: name.trim(), code: code.trim().toUpperCase(), icon, semesterId });
    onClose();
  };

  return(
    <div style={{position:"fixed",inset:0,background:"rgba(26,15,10,0.5)",backdropFilter:"blur(16px)",
      zIndex:150,display:"flex",alignItems:"center",justifyContent:"center",padding:24}}
      onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{width:"100%",maxWidth:500,animation:"scaleIn 0.3s cubic-bezier(0.175,0.885,0.32,1.275)"}}>
        <GlassCard style={{padding:40}} hover={false}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:32}}>
            <div>
              <h2 style={{margin:0,fontSize:24,fontWeight:900,letterSpacing:"-0.03em",color:T.text}}>Add New Subject</h2>
              <p style={{margin:"6px 0 0",color:T.textMuted,fontSize:14,fontWeight:700}}>Create a new subject for any semester</p>
            </div>
            <button onClick={onClose} style={{background:"rgba(255,255,255,0.8)",border:`1px solid ${T.borderTop}`,
              borderRadius:12,padding:"8px 10px",cursor:"pointer",color:T.textMuted,transition:"all 0.2s"}}
              onMouseEnter={e=>e.currentTarget.style.transform="scale(1.1)"}
              onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
              <Icon name="x" size={18}/>
            </button>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:20}}>
            <div>
              <label style={labelStyle}>Choose Icon</label>
              <div style={{display:"flex",flexWrap:"wrap",gap:10,padding:16,
                background:"rgba(255,255,255,0.8)",borderRadius:16,border:`1px solid rgba(255,255,255,0.9)`,
                boxShadow:"inset 0 2px 6px rgba(0,0,0,0.03)"}}>
                {SUBJECT_ICONS.map(ic=>(
                  <button key={ic} onClick={()=>setIcon(ic)}
                    style={{width:44,height:44,borderRadius:12,border:`2px solid ${icon===ic?T.accent:"transparent"}`,
                      background:icon===ic?T.accentSoft:"rgba(255,255,255,0.7)",fontSize:22,cursor:"pointer",
                      transition:"all 0.2s",transform:icon===ic?"scale(1.15)":"scale(1)",
                      boxShadow:icon===ic?`0 4px 15px ${T.glow}`:"none"}}>
                    {ic}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label style={labelStyle}>Subject Name</label>
              <input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Data Structures & Algorithms"
                className="premium-input" style={inputStyle}/>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
              <div>
                <label style={labelStyle}>Subject Code</label>
                <input value={code} onChange={e=>setCode(e.target.value.toUpperCase())} placeholder="e.g. CS605"
                  className="premium-input" style={inputStyle}/>
              </div>
              <div>
                <label style={labelStyle}>Semester</label>
                <select value={semesterId} onChange={e=>setSemesterId(e.target.value)}
                  className="premium-input" style={inputStyle}>
                  {SEMESTERS.map(s=><option key={s.id} value={s.id}>{s.label}</option>)}
                </select>
              </div>
            </div>
            <div style={{display:"flex",gap:16,marginTop:8}}>
              <Btn variant="secondary" size="lg" onClick={onClose} style={{flex:1,justifyContent:"center"}}>Cancel</Btn>
              <Btn size="lg" onClick={handleAdd} style={{flex:1,justifyContent:"center"}}><Icon name="plus" size={16}/> Add Subject</Btn>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

// ============================================================
// SHARED INPUT STYLES
// ============================================================
const labelStyle = {display:"block",fontSize:12,fontWeight:900,color:T.textMuted,letterSpacing:"0.08em",textTransform:"uppercase",marginBottom:8,marginLeft:4};
const inputStyle = {width:"100%",padding:"16px 20px",borderRadius:16,boxSizing:"border-box",background:"rgba(255,255,255,0.9)",border:`1px solid rgba(255,255,255,0.9)`,color:T.text,fontSize:15,outline:"none",fontFamily:"inherit",fontWeight:700,boxShadow:"inset 0 2px 6px rgba(0,0,0,0.03)",transition:"all 0.3s"};

// ============================================================
// RESOURCE UPLOAD/EDIT MODAL
// ============================================================
function ResourceModal({onClose, onSave, selectedSubject, subjects, editItem}){
  const [title, setTitle]       = useState(editItem ? editItem.title : "");
  const [type, setType]         = useState(editItem ? editItem.type : "note");
  const [subject, setSubject]   = useState(editItem ? editItem.subjectId : (selectedSubject||subjects[0]?.id||"ml"));
  const [semesterId, setSemesterId] = useState(editItem ? editItem.semesterId : "s6");
  const [url, setUrl]           = useState(editItem && editItem.type === "link" ? editItem.fileUrl : "");
  const [file, setFile]         = useState(null);
  const [fileData, setFileData] = useState(editItem ? editItem.fileData : null);
  const [fileName, setFileName] = useState(editItem ? editItem.fileName : null);
  const [drag, setDrag]         = useState(false);
  const [loading, setLoading]   = useState(false);
  const toast = useToast();

  const isEditing = !!editItem;

  const processFile = (f) => {
    if(!f) return;
    const maxSize = 2 * 1024 * 1024; // Lower limit for localStorage base64 (2MB Demo limit)
    if(f.size > maxSize){ 
        toast("For this demo, files must be under 2MB. Use a database for large files.","error"); 
        return; 
    }
    setFile(f);
    setFileName(f.name);
    // Convert to base64 for in-memory storage & preview
    const reader = new FileReader();
    reader.onload = (e) => setFileData(e.target.result);
    reader.readAsDataURL(f);
  };

  const handleDrop = (e) => {
    e.preventDefault(); setDrag(false);
    const f = e.dataTransfer.files[0];
    if(f) processFile(f);
  };

  const handleSubmit = async () => {
    if(!title.trim()){ toast("Please enter a title","error"); return; }
    if(type==="link"){ if(!url.trim()){ toast("Please enter a URL","error"); return; } }
    else { if(!file && !isEditing && !fileName){ toast("Please select a file to upload","error"); return; } }
    
    setLoading(true);
    await new Promise(r=>setTimeout(r,600)); // simulate network delay
    
    onSave({
      id: editItem ? editItem.id : `r${Date.now()}`,
      title: title.trim(), 
      type, 
      subjectId: subject, 
      semesterId,
      fileUrl: type==="link" ? url.trim() : null,
      fileName: type !== "link" ? fileName : null,
      fileData: type !== "link" ? fileData : null,
      status: editItem ? editItem.status : "pending", 
      uploadedBy: editItem ? editItem.uploadedBy : "student@example.com", 
      timestamp: editItem ? editItem.timestamp : Date.now()
    });
    
    setLoading(false);
    onClose();
  };

  return(
    <div style={{position:"fixed",inset:0,background:"rgba(26,15,10,0.5)",backdropFilter:"blur(16px)",
      zIndex:100,display:"flex",alignItems:"center",justifyContent:"center",padding:24}}
      onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{width:"100%",maxWidth:560,animation:"scaleIn 0.3s cubic-bezier(0.175,0.885,0.32,1.275)",maxHeight:"90vh",overflowY:"auto",borderRadius:28}}>
        <GlassCard style={{padding:40}} hover={false}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:32}}>
            <div>
              <h2 style={{margin:0,fontSize:24,fontWeight:900,letterSpacing:"-0.03em",color:T.text}}>
                {isEditing ? "Edit Resource" : "Upload Resource"}
              </h2>
              <p style={{margin:"6px 0 0",color:T.textMuted,fontSize:14,fontWeight:700}}>
                {isEditing ? "Update existing details" : "Submitted for admin review"}
              </p>
            </div>
            <button onClick={onClose} style={{background:"rgba(255,255,255,0.8)",border:`1px solid ${T.borderTop}`,
              borderRadius:12,padding:"8px 10px",cursor:"pointer",color:T.textMuted,transition:"all 0.2s"}}
              onMouseEnter={e=>e.currentTarget.style.transform="scale(1.1)"}
              onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
              <Icon name="x" size={18}/>
            </button>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:20}}>
            <div>
              <label style={labelStyle}>Title</label>
              <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g. Unit 3 Notes - Decision Trees"
                className="premium-input" style={inputStyle}/>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
              <div>
                <label style={labelStyle}>Type</label>
                <select value={type} onChange={e=>{setType(e.target.value);setFile(null);setFileData(null);setFileName(null);}}
                  className="premium-input" style={inputStyle}>
                  <option value="note">📄 Note</option>
                  <option value="paper">📋 Past Paper</option>
                  <option value="link">🔗 Link</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>Subject</label>
                <select value={subject} onChange={e=>setSubject(e.target.value)}
                  className="premium-input" style={inputStyle}>
                  {subjects.map(s=><option key={s.id} value={s.id}>{s.icon} {s.name}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label style={labelStyle}>Semester</label>
              <select value={semesterId} onChange={e=>setSemesterId(e.target.value)}
                className="premium-input" style={inputStyle}>
                {SEMESTERS.map(s=><option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </div>
            {type==="link" ? (
              <div>
                <label style={labelStyle}>URL</label>
                <input value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://..."
                  className="premium-input" style={inputStyle}/>
              </div>
            ) : (
              <div>
                <label style={labelStyle}>File (PDF, DOC, Images)</label>
                <div onDragOver={e=>{e.preventDefault();setDrag(true);}} onDragLeave={()=>setDrag(false)}
                  onDrop={handleDrop} onClick={()=>document.getElementById("fileInput").click()}
                  style={{border:`2px dashed ${drag?T.accentBorder:fileName?T.accentBorder:T.accentSoft}`,borderRadius:20,
                    padding:"36px 20px",textAlign:"center",
                    background:drag?"rgba(255,255,255,0.95)":fileName?T.accentSoft:"rgba(255,255,255,0.5)",
                    transform:drag?"scale(1.02)":"scale(1)",
                    transition:"all 0.3s cubic-bezier(0.175,0.885,0.32,1.275)",cursor:"pointer",boxShadow:"inset 0 2px 10px rgba(135,56,31,0.02)"}}
                  onMouseEnter={e=>!drag&&!fileName&&(e.currentTarget.style.transform="scale(1.01)")}
                  onMouseLeave={e=>!drag&&!fileName&&(e.currentTarget.style.transform="scale(1)")}>
                  <input id="fileInput" type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.png,.jpg,.jpeg"
                    style={{display:"none"}} onChange={e=>processFile(e.target.files[0])}/>
                  {fileName ? (
                    <div>
                      <div style={{fontSize:40,marginBottom:12}}>✅</div>
                      <p style={{color:T.accent,fontSize:16,margin:"0 0 4px",fontWeight:900}}>{fileName}</p>
                      <p style={{color:T.textMuted,fontSize:13,margin:0,fontWeight:700}}>
                        {file ? `${(file.size/1024/1024).toFixed(2)} MB • ` : ""}Click to change
                      </p>
                    </div>
                  ) : (
                    <>
                      <div style={{width:64,height:64,borderRadius:20,background:"rgba(255,255,255,0.9)",
                        boxShadow:`0 10px 25px ${T.accentSoft}`,display:"flex",alignItems:"center",
                        justifyContent:"center",margin:"0 auto 16px"}}>
                        <Icon name="upload" size={30} style={{color:T.accent}}/>
                      </div>
                      <p style={{color:T.text,fontSize:16,margin:0,fontWeight:800}}>Drag & drop or click to browse</p>
                      <p style={{color:T.textDim,fontSize:13,marginTop:8,fontWeight:700}}>Max file size 2MB for demo mode</p>
                    </>
                  )}
                </div>
              </div>
            )}
            <div style={{display:"flex",gap:16,marginTop:8}}>
              <Btn variant="secondary" size="lg" onClick={onClose} style={{flex:1,justifyContent:"center"}}>Cancel</Btn>
              <Btn size="lg" onClick={handleSubmit} disabled={loading} style={{flex:1,justifyContent:"center"}}>
                {loading ? (isEditing?"Updating...":"Uploading...") : <><Icon name={isEditing?"edit":"upload"} size={16}/> {isEditing?"Save Changes":"Submit Resource"}</>}
              </Btn>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

// ============================================================
// RESOURCE CARD
// ============================================================
function ResourceCard({resource, onApprove, onReject, onDelete, onEdit, isAdmin, onPreview}){
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  const tIcon={note:"file",paper:"paper",link:"link"};
  const tColor={note:"#ea580c",paper:"#be123c",link:"#9f1239"};
  const tBg={note:"rgba(234, 88, 12, 0.15)",paper:"rgba(225, 29, 72, 0.15)",link:"rgba(159, 18, 57, 0.15)"};

  useEffect(()=>{
    const obs = new IntersectionObserver(([e])=>{if(e.isIntersecting) setVisible(true);},{threshold:0.1});
    if(ref.current) obs.observe(ref.current);
    return ()=>obs.disconnect();
  },[]);

  const timeAgo = ts => {
    const d = Date.now()-ts;
    if(d<3600000) return `${Math.floor(d/60000)}m ago`;
    if(d<86400000) return `${Math.floor(d/3600000)}h ago`;
    return `${Math.floor(d/86400000)}d ago`;
  };

  const handleDownload = () => {
    if(resource.fileData){
      const a = document.createElement("a");
      a.href = resource.fileData;
      a.download = resource.fileName || resource.title + ".pdf";
      a.click();
    } else if(resource.fileUrl && resource.fileUrl !== "#" && resource.fileUrl !== null){
      window.open(resource.fileUrl, "_blank");
    } else {
      alert(`Demo resource: "${resource.title}"\n\nIn a real deployment, this would download "${resource.fileName || 'the file'}". Upload a real file to enable downloads.`);
    }
  };

  const handleOpenLink = () => {
    if(resource.fileUrl && resource.fileUrl !== "#"){
      window.open(resource.fileUrl, "_blank");
    }
  };

  return(
    <div ref={ref} style={{opacity:visible?1:0,transform:visible?"translateY(0) scale(1)":"translateY(20px) scale(0.98)",transition:"all 0.5s cubic-bezier(0.175,0.885,0.32,1.275)"}}>
      <GlassCard style={{padding:24,display:"flex",flexDirection:"column",gap:18}}>
        <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:16}}>
          <div style={{display:"flex",alignItems:"flex-start",gap:16,flex:1}}>
            <div style={{width:48,height:48,borderRadius:16,flexShrink:0,
              background:tBg[resource.type],display:"flex",alignItems:"center",justifyContent:"center",
              color:tColor[resource.type],boxShadow:"inset 0 2px 4px rgba(255,255,255,0.5), 0 8px 16px rgba(135,56,31,0.05)"}}>
              <Icon name={tIcon[resource.type]} size={22}/>
            </div>
            <div style={{flex:1,paddingTop:2}}>
              <p style={{margin:0,fontWeight:900,fontSize:16,color:T.text,lineHeight:1.4}}>{resource.title}</p>
              <p style={{margin:"6px 0 0",fontSize:13,color:T.textMuted,fontWeight:700,display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}>
                <Icon name="clock" size={12}/> {timeAgo(resource.timestamp)}
                <span style={{color:T.textDim}}>•</span>
                {resource.uploadedBy}
                {resource.fileName && <><span style={{color:T.textDim}}>•</span><span style={{color:T.textDim}}>📄 {resource.fileName}</span></>}
              </p>
            </div>
          </div>
          <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:8,flexShrink:0}}>
            <Badge type={resource.type}/>
            {isAdmin && <Badge type={resource.status}/>}
          </div>
        </div>

        <div style={{height:1,background:"linear-gradient(90deg, transparent, rgba(135,56,31,0.05) 50%, transparent)"}}/>

        <div style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
          {resource.type==="link" ? (
            <Btn size="sm" variant="primary" onClick={handleOpenLink}><Icon name="link" size={14}/> Open Link</Btn>
          ) : (
            <Btn size="sm" variant="primary" onClick={handleDownload}><Icon name="download" size={14}/> Download</Btn>
          )}
          {resource.type !== "link" && (
            <Btn size="sm" variant="secondary" onClick={()=>onPreview(resource)}><Icon name="eye" size={14}/> Preview</Btn>
          )}

          {isAdmin && resource.status==="pending" && <>
            <Btn size="sm" onClick={()=>onApprove(resource.id)} style={{background:"#10b981",boxShadow:"0 8px 20px rgba(16,185,129,0.3),inset 0 2px 4px rgba(255,255,255,0.4)"}}><Icon name="check" size={14}/> Approve</Btn>
            <Btn size="sm" variant="danger" onClick={()=>onReject(resource.id)}><Icon name="x" size={14}/> Reject</Btn>
          </>}
          
          {isAdmin && (
            <div style={{marginLeft:"auto", display:"flex", gap:8}}>
              <Btn size="sm" variant="secondary" onClick={()=>onEdit(resource)}><Icon name="edit" size={14}/> Edit</Btn>
              <Btn size="sm" variant="danger" onClick={()=>onDelete(resource.id)}><Icon name="trash" size={14}/></Btn>
            </div>
          )}
        </div>
      </GlassCard>
    </div>
  );
}

// ============================================================
// LOGIN PAGE
// ============================================================
function LoginPage({onLogin}){
  const [mode, setMode] = useState("student");
  const [email, setEmail] = useState("student@example.com");
  const [password, setPassword] = useState("student123");
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const toast = useToast();

  useEffect(()=>{ setTimeout(()=>setLoaded(true),100); },[]);

  const switchMode = m => {
    setMode(m);
    setEmail(m==="admin"?"admin@learnhub.dev":"student@example.com");
    setPassword(m==="admin"?"admin123":"student123");
  };

  const handleLogin = async () => {
    if(!email||!password){ toast("Fill in all fields","error"); return; }
    setLoading(true);
    await new Promise(r=>setTimeout(r,800));
    const user = MOCK_USERS.find(u=>u.email===email&&u.password===password);
    if(!user){ toast("Invalid credentials","error"); setLoading(false); return; }
    if(mode==="admin"&&user.role!=="admin"){ toast("Access denied","error"); setLoading(false); return; }
    toast("Welcome! ✨");
    setLoading(false);
    onLogin(user);
  };

  return(
    <div style={{position:"relative",minHeight:"100vh",background:T.bg,color:T.text,
      display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",
      overflow:"hidden",fontFamily:"inherit"}}>
      <Background/>
      <div style={{position:"relative",zIndex:10,display:"flex",flexDirection:"column",
        alignItems:"center",opacity:loaded?1:0,width:"100%",maxWidth:480,padding:"0 20px",
        transform:loaded?"translateY(0) scale(1)":"translateY(20px) scale(0.98)",
        transition:"all 1s cubic-bezier(0.16,1,0.3,1)"}}>
        <div style={{textAlign:"center",marginBottom:40}}>
          <div style={{width:80,height:80,margin:"0 auto 20px",borderRadius:24,background:T.bgCard,
            boxShadow:`0 20px 40px rgba(135,56,31,0.1), 0 0 30px ${T.glow}, inset 0 2px 4px rgba(255,255,255,1)`,
            borderTop:`1px solid ${T.borderTop}`,borderLeft:`1px solid ${T.borderTop}`,
            display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(20px)",
            animation:"floating 4s ease-in-out infinite"}}>
            <Icon name="grad" size={40} style={{color:T.accent}}/>
          </div>
          <h1 style={{margin:0,fontSize:42,fontWeight:900,letterSpacing:"-0.05em",lineHeight:1.1,color:T.text}}>
            Learn<span style={{background:T.grad,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Hub</span>
          </h1>
          <p style={{marginTop:12,color:T.textMuted,fontSize:14,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase"}}>
            Student & Admin Portal
          </p>
        </div>
        <GlassCard style={{padding:40,width:"100%"}} hover={false}>
          <div style={{display:"flex",background:"rgba(255,255,255,0.6)",borderRadius:16,padding:6,marginBottom:32,
            boxShadow:"inset 0 2px 5px rgba(0,0,0,0.05), 0 1px 0 rgba(255,255,255,1)"}}>
            {[{key:"student",label:"Student"},{key:"admin",label:"Admin"}].map(opt=>{
              const active = mode===opt.key;
              return(
                <button key={opt.key} onClick={()=>switchMode(opt.key)} style={{
                  flex:1,padding:"12px 0",borderRadius:12,border:"none",cursor:"pointer",
                  background:active?"#fff":"transparent",color:active?T.accent:T.textMuted,
                  fontWeight:800,fontSize:14,fontFamily:"inherit",transition:"all 0.4s cubic-bezier(0.175,0.885,0.32,1.275)",
                  boxShadow:active?`0 4px 15px rgba(135,56,31,0.08), 0 0 10px ${T.glow}`:"none",
                  transform:active?"scale(1.02)":"scale(1)"}}>
                  {opt.label}
                </button>
              );
            })}
          </div>
          <div style={{marginBottom:20}}>
            <label style={labelStyle}>Email Address</label>
            <input value={email} onChange={e=>setEmail(e.target.value)}
              onKeyDown={e=>e.key==="Enter"&&handleLogin()} placeholder="your@email.com"
              className="premium-input" style={inputStyle}/>
          </div>
          <div style={{marginBottom:32}}>
            <label style={labelStyle}>Password</label>
            <input value={password} onChange={e=>setPassword(e.target.value)}
              onKeyDown={e=>e.key==="Enter"&&handleLogin()} type="password" placeholder="••••••••"
              className="premium-input" style={inputStyle}/>
          </div>
          <button onClick={handleLogin} disabled={loading}
            style={{width:"100%",padding:"18px 24px",borderRadius:16,border:"none",
              cursor:loading?"not-allowed":"pointer",background:T.grad,color:"#fff",
              fontSize:16,fontWeight:900,letterSpacing:"0.02em",fontFamily:"inherit",
              boxShadow:`0 15px 35px ${T.glow}, inset 0 2px 4px rgba(255,255,255,0.4)`,opacity:loading?0.7:1,
              display:"flex",alignItems:"center",justifyContent:"center",gap:12,transition:"all 0.3s cubic-bezier(0.175,0.885,0.32,1.275)",
              transform:loading?"scale(0.98)":"scale(1)"}}
            onMouseDown={e=>!loading&&(e.currentTarget.style.transform="scale(0.95) translateY(2px)")}
            onMouseUp={e=>!loading&&(e.currentTarget.style.transform="scale(1.04) translateY(-2px)")}
            onMouseEnter={e=>!loading&&(e.currentTarget.style.transform="scale(1.04) translateY(-2px)")}
            onMouseLeave={e=>!loading&&(e.currentTarget.style.transform="scale(1) translateY(0)")}>
            {loading ? "Authenticating..." : `Continue as ${mode==="admin"?"Admin":"Student"}`}
            {!loading && <Icon name="arrowup" size={18}/>}
          </button>
          <p style={{textAlign:"center",color:T.textDim,fontSize:13,marginTop:24,fontWeight:700}}>
            Demo: {mode==="admin"?"admin@learnhub.dev / admin123":"student@example.com / student123"}
          </p>
        </GlassCard>
      </div>
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================
function LearnHubApp(){
  const [user, setUser]         = useState(null);
  const [resources, setResources] = useState([]);
  const [subjects, setSubjects]   = useState([]);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  
  const [activeSem, setActiveSem] = useState("s6");
  const [activeSub, setActiveSub] = useState(null);
  const [search, setSearch]       = useState("");
  const [tab, setTab]             = useState("all");
  
  const [showUpload, setShowUpload] = useState(false);
  const [showAddSubject, setShowAddSubject] = useState(false);
  const [editingResource, setEditingResource] = useState(null);
  const [previewResource, setPreviewResource] = useState(null);
  
  const [page, setPage]           = useState("home");
  const toast = useToast();
  const isAdmin = user?.role === "admin";

  // --- DATABASE SIMULATION (Local Storage) ---
  useEffect(() => {
    const savedResources = localStorage.getItem('learnhub_resources_v2');
    const savedSubjects = localStorage.getItem('learnhub_subjects_v2');
    
    if (savedResources) setResources(JSON.parse(savedResources));
    else setResources(INITIAL_RESOURCES);
    
    if (savedSubjects) setSubjects(JSON.parse(savedSubjects));
    else setSubjects(INITIAL_SUBJECTS);
    
    setIsDataLoaded(true);
  }, []);

  useEffect(() => {
    if (!isDataLoaded) return;
    try {
      localStorage.setItem('learnhub_resources_v2', JSON.stringify(resources));
      localStorage.setItem('learnhub_subjects_v2', JSON.stringify(subjects));
    } catch (e) {
      console.error("Storage full", e);
      toast("Warning: Browser storage is full! Large files may not persist after refresh.", "error");
    }
  }, [resources, subjects, isDataLoaded]);
  // ------------------------------------------

  const semSubjects = subjects.filter(s => !s.semesterId || s.semesterId === activeSem);
  const currentSemSubjects = activeSem === "s6"
    ? subjects.filter(s => !s.semesterId || s.semesterId === "s6")
    : subjects.filter(s => s.semesterId === activeSem);

  const filtered = resources.filter(r => {
    if(r.semesterId !== activeSem) return false;
    if(activeSub && r.subjectId !== activeSub) return false;
    if(tab !== "all" && r.type !== tab) return false;
    if(!isAdmin && r.status !== "approved") return false;
    if(search && !r.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const pending  = resources.filter(r=>r.status==="pending").length;
  const stats = {
    notes:  resources.filter(r=>r.semesterId==="s6"&&r.status==="approved"&&r.type==="note").length,
    papers: resources.filter(r=>r.semesterId==="s6"&&r.status==="approved"&&r.type==="paper").length,
    links:  resources.filter(r=>r.semesterId==="s6"&&r.status==="approved"&&r.type==="link").length,
  };

  const approve = id => { setResources(rs=>rs.map(r=>r.id===id?{...r,status:"approved"}:r)); toast("Resource Approved ✓"); };
  const reject  = id => { setResources(rs=>rs.filter(r=>r.id!==id)); toast("Resource Rejected","error"); };
  const del     = id => { setResources(rs=>rs.filter(r=>r.id!==id)); toast("Resource Deleted","error"); };
  
  const handleSaveResource = (data) => {
    if (editingResource) {
      setResources(rs => rs.map(r => r.id === data.id ? data : r));
      toast("Resource updated successfully ✓");
      setEditingResource(null);
    } else {
      setResources(rs => [data, ...rs]);
      toast(isAdmin ? "Resource Added ✓" : "Submitted! Awaiting admin approval ⏳");
    }
  };

  const addSubject = data => {
    const newId = `sub_${Date.now()}`;
    setSubjects(ss=>[...ss,{id:newId,...data}]);
    toast(`Subject "${data.name}" added! ✓`);
  };

  const curSub = subjects.find(s=>s.id===activeSub);

  if(!user) return <LoginPage onLogin={setUser}/>;
  if(!isDataLoaded) return <div style={{background:T.bg, minHeight:"100vh"}} />

  return(
    <div style={{minHeight:"100vh",color:T.text,position:"relative",background:T.bg}}>
      <Background/>

      {/* PDF PREVIEW */}
      {previewResource && (
        <PDFPreviewModal resource={previewResource} onClose={()=>setPreviewResource(null)}/>
      )}

      {/* ADD SUBJECT MODAL */}
      {showAddSubject && (
        <AddSubjectModal
          onClose={()=>setShowAddSubject(false)}
          onAdd={addSubject}
          existingCodes={subjects.map(s=>s.code)}
        />
      )}

      {/* NAVBAR */}
      <nav style={{position:"sticky",top:0,zIndex:50,
        background:"rgba(255,255,255,0.65)",backdropFilter:"blur(30px) saturate(200%)",WebkitBackdropFilter:"blur(30px) saturate(200%)",
        borderBottom:`1px solid ${T.borderTop}`,padding:"0 24px",boxShadow:"0 10px 30px rgba(135,56,31,0.05)"}}>
        <div style={{maxWidth:1200,margin:"0 auto",height:72,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div style={{display:"flex",alignItems:"center",gap:16}}>
            {activeSub && (
              <button onClick={()=>setActiveSub(null)}
                style={{background:"rgba(255,255,255,0.9)",borderTop:`1px solid ${T.borderTop}`,borderLeft:`1px solid ${T.borderTop}`,borderRight:`1px solid ${T.borderBot}`,borderBottom:`1px solid ${T.borderBot}`,borderRadius:12,padding:"8px 10px",cursor:"pointer",color:T.textMuted,boxShadow:"0 4px 10px rgba(135,56,31,0.05)",transition:"all 0.2s"}}
                onMouseEnter={e=>e.currentTarget.style.transform="scale(1.1)"}
                onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
                <Icon name="back" size={18}/>
              </button>
            )}
            <div style={{width:36,height:36,borderRadius:10,background:T.grad,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:`0 4px 15px ${T.glow}, inset 0 2px 4px rgba(255,255,255,0.5)`}}>
              <Icon name="grad" size={20} style={{color:"#fff"}}/>
            </div>
            <span style={{fontWeight:900,fontSize:22,letterSpacing:"-0.04em",color:T.text}}>
              Learn<span style={{background:T.grad,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Hub</span>
            </span>
            <div style={{width:1,height:24,background:"rgba(135,56,31,0.1)",margin:"0 4px"}}/>
            <span style={{color:T.textMuted,fontSize:14,fontWeight:800,background:"rgba(255,255,255,0.5)",padding:"4px 12px",borderRadius:100,border:`1px solid rgba(255,255,255,0.8)`}}>BTech CE · Sem VI</span>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            {isAdmin && (
              <>
                <button onClick={()=>setShowAddSubject(true)}
                  style={{background:"rgba(255,255,255,0.9)",borderTop:`1px solid ${T.borderTop}`,borderLeft:`1px solid ${T.borderTop}`,borderRight:`1px solid ${T.borderBot}`,borderBottom:`1px solid ${T.borderBot}`,borderRadius:14,padding:"10px 18px",cursor:"pointer",color:T.text,fontSize:14,fontWeight:800,display:"flex",alignItems:"center",gap:8,fontFamily:"inherit",boxShadow:"0 4px 15px rgba(135,56,31,0.04)",transition:"all 0.3s cubic-bezier(0.175,0.885,0.32,1.275)"}}
                  onMouseEnter={e=>{e.currentTarget.style.color=T.accent;e.currentTarget.style.transform="scale(1.05) translateY(-2px)";}}
                  onMouseLeave={e=>{e.currentTarget.style.color=T.text;e.currentTarget.style.transform="scale(1) translateY(0)";}}>
                  <Icon name="plus" size={16}/> Add Subject
                </button>
                <button onClick={()=>setPage(p=>p==="admin"?"home":"admin")}
                  style={{background:page==="admin"?T.accentSoft:"rgba(255,255,255,0.9)",borderTop:`1px solid ${T.borderTop}`,borderLeft:`1px solid ${T.borderTop}`,borderRight:`1px solid ${page==="admin"?T.accentBorder:T.borderBot}`,borderBottom:`1px solid ${page==="admin"?T.accentBorder:T.borderBot}`,borderRadius:14,padding:"10px 18px",cursor:"pointer",color:page==="admin"?T.accent:T.text,fontSize:14,fontWeight:800,display:"flex",alignItems:"center",gap:8,fontFamily:"inherit",boxShadow:"0 4px 15px rgba(135,56,31,0.04)",transition:"all 0.3s cubic-bezier(0.175,0.885,0.32,1.275)"}}
                  onMouseEnter={e=>e.currentTarget.style.transform="scale(1.05) translateY(-2px)"}
                  onMouseLeave={e=>e.currentTarget.style.transform="scale(1) translateY(0)"}>
                  <Icon name="shield" size={16}/> Admin
                  {pending>0 && <span style={{background:T.grad,color:"#fff",fontSize:11,fontWeight:900,padding:"2px 8px",borderRadius:100,boxShadow:`0 4px 10px ${T.glow}`}}>{pending}</span>}
                </button>
              </>
            )}
            <div style={{display:"flex",alignItems:"center",gap:10,padding:"6px 16px 6px 6px",background:"rgba(255,255,255,0.9)",borderRadius:100,borderTop:`1px solid ${T.borderTop}`,borderLeft:`1px solid ${T.borderTop}`,borderBottom:`1px solid ${T.borderBot}`,borderRight:`1px solid ${T.borderBot}`,boxShadow:"0 4px 15px rgba(135,56,31,0.04)"}}>
              <div style={{width:32,height:32,borderRadius:"50%",background:T.grad,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:900,color:"#fff",boxShadow:`inset 0 2px 4px rgba(255,255,255,0.4)`}}>
                {user.email[0].toUpperCase()}
              </div>
              <span style={{fontSize:14,color:T.text,fontWeight:800}}>{user.email.split("@")[0]}</span>
            </div>
            <button onClick={()=>{setUser(null);setActiveSub(null);setPage("home");}}
              style={{background:"rgba(255,255,255,0.9)",borderTop:`1px solid ${T.borderTop}`,borderLeft:`1px solid ${T.borderTop}`,borderBottom:`1px solid ${T.borderBot}`,borderRight:`1px solid ${T.borderBot}`,borderRadius:14,padding:"10px 12px",cursor:"pointer",color:T.textMuted,boxShadow:"0 4px 15px rgba(135,56,31,0.04)",transition:"all 0.3s cubic-bezier(0.175,0.885,0.32,1.275)"}}
              onMouseEnter={e=>{e.currentTarget.style.color="#ef4444";e.currentTarget.style.transform="scale(1.1) translateY(-2px)";}}
              onMouseLeave={e=>{e.currentTarget.style.color=T.textMuted;e.currentTarget.style.transform="scale(1) translateY(0)";}}>
              <Icon name="logout" size={18}/>
            </button>
          </div>
        </div>
      </nav>

      <div style={{maxWidth:1200,margin:"0 auto",padding:"48px 24px",position:"relative",zIndex:1}}>

        {/* ADMIN PAGE */}
        {page==="admin" && isAdmin && (
          <div style={{animation:"slideIn 0.4s ease"}}>
            <div style={{marginBottom:40}}>
              <h1 style={{margin:0,fontSize:40,fontWeight:900,letterSpacing:"-0.04em",color:T.text}}>Admin Dashboard</h1>
              <p style={{margin:"8px 0 0",color:T.textMuted,fontSize:16,fontWeight:700}}>Manage and approve student submissions</p>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:24,marginBottom:48}}>
              {[
                {label:"Total Resources",value:resources.length,                                  color:T.accent},
                {label:"Pending Review", value:pending,                                           color:"#d97706"},
                {label:"Approved",       value:resources.filter(r=>r.status==="approved").length,color:"#059669"},
                {label:"Total Subjects", value:subjects.length,                                   color:T.text},
              ].map(s=>(
                <GlassCard key={s.label} style={{padding:32,textAlign:"center"}}>
                  <div style={{fontSize:48,fontWeight:900,color:s.color,letterSpacing:"-0.04em"}}>{s.value}</div>
                  <div style={{fontSize:14,color:T.textMuted,marginTop:8,fontWeight:800,textTransform:"uppercase",letterSpacing:"0.05em"}}>{s.label}</div>
                </GlassCard>
              ))}
            </div>
            <h2 style={{fontSize:24,fontWeight:900,marginBottom:24,letterSpacing:"-0.02em",color:T.text,display:"flex",alignItems:"center"}}>
              All Submissions
              {pending>0 && <span style={{marginLeft:16,background:T.accentSoft,color:T.accent,border:`1px solid ${T.accentBorder}`,fontSize:13,padding:"4px 14px",borderRadius:100,fontWeight:900,boxShadow:`0 4px 15px ${T.glow}`}}>{pending} action required</span>}
            </h2>
            <div style={{display:"flex",flexDirection:"column",gap:16}}>
              {resources.map(r=>(
                <ResourceCard key={r.id} resource={r} isAdmin onApprove={approve} onReject={reject} onDelete={del} onEdit={()=>setEditingResource(r)} onPreview={setPreviewResource}/>
              ))}
            </div>
          </div>
        )}

        {/* HOME PAGE */}
        {page !== "admin" && (
          <div style={{animation:"slideIn 0.4s ease"}}>
            {!activeSub && (
              <>
                {/* Hero */}
                <div style={{marginBottom:64,textAlign:"center",maxWidth:800,margin:"0 auto 64px"}}>
                  <div style={{display:"inline-flex",alignItems:"center",gap:10,padding:"8px 20px",borderRadius:100,background:"rgba(255,255,255,0.8)",border:`1px solid rgba(255,255,255,1)`,marginBottom:24,boxShadow:"0 10px 30px rgba(135,56,31,0.05)"}}>
                    <div style={{width:8,height:8,borderRadius:"50%",background:T.accent,animation:"pulse 2s infinite"}}/>
                    <span style={{fontSize:12,fontWeight:900,color:T.text,letterSpacing:"0.1em"}}>ACADEMIC YEAR 2024–25</span>
                  </div>
                  <h1 style={{margin:0,fontSize:64,fontWeight:900,letterSpacing:"-0.05em",lineHeight:1.1,color:T.text}}>
                    BTech Computer<br/>
                    <span style={{background:T.grad,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",filter:`drop-shadow(0 10px 20px ${T.glow})`}}>Engineering</span>
                  </h1>
                  <p style={{color:T.textMuted,fontSize:20,fontWeight:600,lineHeight:1.6,margin:"20px auto 0"}}>
                    Access premium notes, past papers, and curated resources for all your Semester VI subjects.
                  </p>
                  <div style={{display:"flex",gap:40,marginTop:40,justifyContent:"center"}}>
                    {[{l:"Notes",v:stats.notes},{l:"Past Papers",v:stats.papers},{l:"Links",v:stats.links}].map(s=>(
                      <div key={s.l} style={{background:"rgba(255,255,255,0.6)",padding:"12px 24px",borderRadius:20,borderTop:`1px solid ${T.borderTop}`,borderLeft:`1px solid ${T.borderTop}`,boxShadow:"0 10px 30px rgba(135,56,31,0.03)",backdropFilter:"blur(10px)",transition:"all 0.3s"}}
                        onMouseEnter={e=>e.currentTarget.style.transform="translateY(-5px) scale(1.05)"}
                        onMouseLeave={e=>e.currentTarget.style.transform="translateY(0) scale(1)"}>
                        <span style={{fontSize:32,fontWeight:900,letterSpacing:"-0.03em",background:T.grad,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>{s.v}</span>
                        <span style={{fontSize:14,color:T.text,marginLeft:10,fontWeight:800}}>{s.l}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Semester selector */}
                <div style={{marginBottom:64}}>
                  <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:20}}>
                    <h3 style={{fontSize:20,fontWeight:900,color:T.text,margin:0}}>Select Semester</h3>
                    <div style={{height:1,flex:1,background:"linear-gradient(90deg, rgba(135,56,31,0.1), transparent)"}}/>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))",gap:16}}>
                    {SEMESTERS.map(sem=>(
                      <button key={sem.id} onClick={()=>setActiveSem(sem.id)}
                        style={{padding:"20px 10px",borderRadius:24,borderTop:`1px solid ${T.borderTop}`,borderLeft:`1px solid ${T.borderTop}`,borderRight:`1px solid ${activeSem===sem.id?T.borderHover:T.borderBot}`,borderBottom:`1px solid ${activeSem===sem.id?T.borderHover:T.borderBot}`,background:activeSem===sem.id?"rgba(255,255,255,0.95)":"rgba(255,255,255,0.5)",cursor:"pointer",textAlign:"center",boxShadow:activeSem===sem.id?`0 20px 40px rgba(135,56,31,0.1), 0 0 20px ${T.glow}, inset 0 2px 4px rgba(255,255,255,1)`:"0 10px 20px rgba(135,56,31,0.03), inset 0 2px 4px rgba(255,255,255,1)",transform:activeSem===sem.id?"translateY(-6px) scale(1.03)":"translateY(0) scale(1)",transition:"all 0.4s cubic-bezier(0.175,0.885,0.32,1.275)",backdropFilter:"blur(20px)",fontFamily:"inherit"}}
                        onMouseEnter={e=>activeSem!==sem.id&&(e.currentTarget.style.transform="translateY(-3px) scale(1.01)")}
                        onMouseLeave={e=>activeSem!==sem.id&&(e.currentTarget.style.transform="translateY(0) scale(1)")}
                        onMouseDown={e=>e.currentTarget.style.transform="translateY(2px) scale(0.97)"}
                        onMouseUp={e=>e.currentTarget.style.transform=activeSem===sem.id?"translateY(-6px) scale(1.03)":"translateY(0) scale(1)"}>
                        <div style={{fontSize:15,fontWeight:900,letterSpacing:"0.02em",color:activeSem===sem.id?T.accent:T.textMuted}}>{sem.label}</div>
                        {sem.active && <div style={{fontSize:10,color:T.accent,marginTop:6,fontWeight:900,letterSpacing:"0.1em",background:T.accentSoft,display:"inline-block",padding:"2px 8px",borderRadius:100}}>ACTIVE</div>}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Subject Cards */}
                {activeSem === "s6" || currentSemSubjects.length > 0 ? (
                  <div style={{marginBottom:48}}>
                    <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:24,flexWrap:"wrap"}}>
                      <h3 style={{fontSize:24,fontWeight:900,color:T.text,margin:0}}>
                        {activeSem === "s6" ? "Core Subjects" : `${SEMESTERS.find(s=>s.id===activeSem)?.label} Subjects`}
                      </h3>
                      <div style={{height:1,flex:1,background:"linear-gradient(90deg, rgba(135,56,31,0.1), transparent)"}}/>
                      {isAdmin && (
                        <button onClick={()=>setShowAddSubject(true)}
                          style={{display:"flex",alignItems:"center",gap:8,padding:"10px 20px",borderRadius:14,background:T.accentSoft,border:`1px solid ${T.accentBorder}`,color:T.accent,fontWeight:800,fontSize:14,cursor:"pointer",fontFamily:"inherit",transition:"all 0.2s"}}
                          onMouseEnter={e=>e.currentTarget.style.transform="scale(1.05)"}
                          onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
                          <Icon name="plus" size={16}/> Add Subject
                        </button>
                      )}
                    </div>
                    {currentSemSubjects.length === 0 ? (
                      <GlassCard style={{padding:60,textAlign:"center"}} hover={false}>
                        <div style={{fontSize:48,marginBottom:16}}>📚</div>
                        <h3 style={{margin:"0 0 8px",fontSize:22,fontWeight:900,color:T.text}}>No subjects yet</h3>
                        <p style={{color:T.textMuted,margin:"0 0 24px",fontWeight:700}}>
                          {isAdmin ? "Add subjects for this semester using the button above." : "No subjects have been added for this semester yet."}
                        </p>
                        {isAdmin && <Btn onClick={()=>setShowAddSubject(true)}><Icon name="plus" size={16}/> Add First Subject</Btn>}
                      </GlassCard>
                    ) : (
                      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(320px,1fr))",gap:24}}>
                        {(activeSem === "s6" ? subjects.filter(s=>!s.semesterId||s.semesterId==="s6") : currentSemSubjects).map(sub=>{
                          const sr = resources.filter(r=>r.subjectId===sub.id&&r.semesterId===activeSem&&r.status==="approved");
                          return(
                            <GlassCard key={sub.id} onClick={()=>{setActiveSub(sub.id);setSearch("");setTab("all");}} style={{padding:32}}>
                              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:24}}>
                                <div style={{width:64,height:64,borderRadius:20,background:T.bgCard,borderTop:`1px solid ${T.borderTop}`,borderLeft:`1px solid ${T.borderTop}`,borderBottom:`1px solid ${T.borderBot}`,borderRight:`1px solid ${T.borderBot}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:32,boxShadow:"0 10px 20px rgba(135,56,31,0.05)"}}>
                                  {sub.icon}
                                </div>
                                <span style={{fontSize:13,fontWeight:900,color:T.text,letterSpacing:"0.06em",background:"rgba(255,255,255,0.8)",padding:"6px 12px",borderRadius:12,boxShadow:"0 4px 10px rgba(135,56,31,0.05)"}}>{sub.code}</span>
                              </div>
                              <h3 style={{margin:"0 0 8px",fontSize:22,fontWeight:900,letterSpacing:"-0.02em",color:T.text}}>{sub.name}</h3>
                              <p style={{margin:"0 0 24px",fontSize:14,color:T.textMuted,fontWeight:700}}>{sr.length} resources available</p>
                              <div style={{display:"flex",gap:12}}>
                                {["note","paper","link"].map(type=>{
                                  const count = sr.filter(r=>r.type===type).length;
                                  const clr = type==="note"?"#ea580c":type==="paper"?"#be123c":"#9f1239";
                                  const bg  = type==="note"?"rgba(234,88,12,0.15)":type==="paper"?"rgba(225,29,72,0.15)":"rgba(159,18,57,0.15)";
                                  return(
                                    <div key={type} style={{flex:1,textAlign:"center",padding:"12px 8px",borderRadius:16,background:bg,borderTop:`1px solid rgba(255,255,255,0.8)`,borderLeft:`1px solid rgba(255,255,255,0.8)`,boxShadow:"0 4px 10px rgba(135,56,31,0.02)",transition:"all 0.3s"}}
                                      onMouseEnter={e=>e.currentTarget.style.transform="translateY(-3px) scale(1.05)"}
                                      onMouseLeave={e=>e.currentTarget.style.transform="translateY(0) scale(1)"}>
                                      <div style={{fontSize:22,fontWeight:900,color:clr}}>{count}</div>
                                      <div style={{fontSize:11,color:clr,fontWeight:900,textTransform:"uppercase",letterSpacing:"0.05em",marginTop:4,opacity:0.9}}>{type}s</div>
                                    </div>
                                  );
                                })}
                              </div>
                            </GlassCard>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ) : (
                  <GlassCard style={{padding:80,textAlign:"center"}} hover={false}>
                    <div style={{fontSize:64,marginBottom:24,filter:"drop-shadow(0 10px 20px rgba(135,56,31,0.1))"}}>🔒</div>
                    <h3 style={{margin:"0 0 12px",fontSize:28,fontWeight:900,color:T.text}}>Semester Locked</h3>
                    <p style={{color:T.textMuted,margin:"0 0 24px",fontWeight:700,fontSize:16}}>Resources for this semester are currently being curated. Please switch to Semester VI.</p>
                    {isAdmin && (
                      <Btn onClick={()=>setShowAddSubject(true)}><Icon name="plus" size={16}/> Add Subject for This Semester</Btn>
                    )}
                  </GlassCard>
                )}
              </>
            )}

            {/* SUBJECT VIEW */}
            {activeSub && (
              <div style={{animation:"slideIn 0.3s ease"}}>
                <div style={{marginBottom:40,display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:20}}>
                  <div style={{display:"flex",alignItems:"center",gap:24}}>
                    <div style={{width:80,height:80,borderRadius:24,background:T.bgCard,borderTop:`1px solid ${T.borderTop}`,borderLeft:`1px solid ${T.borderTop}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:40,boxShadow:`0 20px 40px rgba(135,56,31,0.1), inset 0 2px 4px rgba(255,255,255,1)`}}>
                      {curSub?.icon}
                    </div>
                    <div>
                      <h1 style={{margin:0,fontSize:36,fontWeight:900,letterSpacing:"-0.04em",color:T.text}}>{curSub?.name}</h1>
                      <div style={{display:"flex",alignItems:"center",gap:12,marginTop:8}}>
                        <span style={{background:"rgba(255,255,255,0.8)",padding:"4px 12px",borderRadius:100,fontSize:13,fontWeight:900,color:T.text,boxShadow:"0 2px 5px rgba(135,56,31,0.05)"}}>{curSub?.code}</span>
                        <span style={{color:T.textMuted,fontSize:15,fontWeight:800}}>{SEMESTERS.find(s=>s.id===activeSem)?.label}</span>
                      </div>
                    </div>
                  </div>
                  <Btn onClick={()=>setShowUpload(true)} size="lg" style={{padding:"16px 32px",fontSize:16}}>
                    <Icon name="plus" size={18}/> Contribute Resource
                  </Btn>
                </div>

                {/* Search & Filter */}
                <div style={{display:"flex",gap:16,marginBottom:32,flexWrap:"wrap"}}>
                  <div style={{flex:1,minWidth:280,position:"relative"}}>
                    <span style={{position:"absolute",left:20,top:"50%",transform:"translateY(-50%)",color:T.accent,pointerEvents:"none"}}>
                      <Icon name="search" size={20}/>
                    </span>
                    <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search resources..."
                      className="premium-input"
                      style={{width:"100%",padding:"18px 20px 18px 54px",borderRadius:20,boxSizing:"border-box",background:"rgba(255,255,255,0.8)",border:`1px solid rgba(255,255,255,0.9)`,color:T.text,fontSize:16,outline:"none",fontFamily:"inherit",fontWeight:700,boxShadow:"0 10px 30px rgba(135,56,31,0.05), inset 0 2px 4px rgba(135,56,31,0.02)",backdropFilter:"blur(20px)",transition:"all 0.3s"}}/>
                  </div>
                  <div style={{display:"flex",background:"rgba(255,255,255,0.7)",borderRadius:20,padding:6,borderTop:`1px solid ${T.borderTop}`,borderLeft:`1px solid ${T.borderTop}`,gap:6,boxShadow:"0 10px 30px rgba(135,56,31,0.05)",backdropFilter:"blur(20px)"}}>
                    {["all","note","paper","link"].map(t=>(
                      <button key={t} onClick={()=>setTab(t)}
                        style={{padding:"10px 20px",borderRadius:14,border:"none",cursor:"pointer",fontWeight:900,fontSize:14,transition:"all 0.4s cubic-bezier(0.175,0.885,0.32,1.275)",fontFamily:"inherit",background:tab===t?"#fff":"transparent",color:tab===t?T.accent:T.textMuted,boxShadow:tab===t?`0 10px 20px rgba(135,56,31,0.08), 0 0 10px ${T.accentSoft}, inset 0 2px 4px rgba(255,255,255,1)`:"none",transform:tab===t?"translateY(-3px) scale(1.02)":"translateY(0) scale(1)"}}
                        onMouseEnter={e=>tab!==t&&(e.currentTarget.style.transform="translateY(-1px) scale(1.01)")}
                        onMouseLeave={e=>tab!==t&&(e.currentTarget.style.transform="translateY(0) scale(1)")}>
                        {t==="all"?"All":t==="note"?"📄 Notes":t==="paper"?"📋 Papers":"🔗 Links"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Resources list */}
                {filtered.length === 0 ? (
                  <GlassCard style={{padding:80,textAlign:"center"}} hover={false}>
                    <div style={{fontSize:56,marginBottom:20,filter:"drop-shadow(0 10px 20px rgba(135,56,31,0.1))"}}>🔍</div>
                    <h3 style={{margin:"0 0 8px",fontSize:24,fontWeight:900,color:T.text}}>No resources found</h3>
                    <p style={{color:T.textMuted,margin:"0 0 24px",fontSize:16,fontWeight:700}}>Try adjusting your search terms or filters.</p>
                    <Btn onClick={()=>setShowUpload(true)}><Icon name="plus" size={16}/> Be the first to contribute</Btn>
                  </GlassCard>
                ) : (
                  <div style={{display:"flex",flexDirection:"column",gap:16}}>
                    {filtered.map(r=>(
                      <ResourceCard key={r.id} resource={r} isAdmin={isAdmin} onApprove={approve} onReject={reject} onDelete={del} onEdit={()=>setEditingResource(r)} onPreview={setPreviewResource}/>
                    ))}
                  </div>
                )}

                {/* Other subjects */}
                <div style={{marginTop:64}}>
                  <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:20}}>
                    <h3 style={{fontSize:20,fontWeight:900,color:T.text,margin:0}}>Explore Other Subjects</h3>
                    <div style={{height:1,flex:1,background:"linear-gradient(90deg, rgba(135,56,31,0.1), transparent)"}}/>
                  </div>
                  <div style={{display:"flex",gap:16,flexWrap:"wrap"}}>
                    {subjects.filter(s=>s.id!==activeSub).map(s=>(
                      <button key={s.id} onClick={()=>{setActiveSub(s.id);setSearch("");setTab("all");}}
                        style={{padding:"14px 24px",borderRadius:16,background:"rgba(255,255,255,0.7)",borderTop:`1px solid ${T.borderTop}`,borderLeft:`1px solid ${T.borderTop}`,borderBottom:`1px solid ${T.borderBot}`,borderRight:`1px solid ${T.borderBot}`,cursor:"pointer",boxShadow:"0 10px 20px rgba(135,56,31,0.03)",color:T.textMuted,fontSize:15,fontWeight:900,backdropFilter:"blur(20px)",display:"flex",alignItems:"center",gap:10,fontFamily:"inherit",transition:"all 0.4s cubic-bezier(0.175,0.885,0.32,1.275)"}}
                        onMouseEnter={e=>{e.currentTarget.style.color=T.accent;e.currentTarget.style.background="#fff";e.currentTarget.style.transform="translateY(-6px) scale(1.03)";e.currentTarget.style.boxShadow=`0 15px 30px rgba(135,56,31,0.08), 0 0 15px ${T.accentSoft}`;}}
                        onMouseLeave={e=>{e.currentTarget.style.color=T.textMuted;e.currentTarget.style.background="rgba(255,255,255,0.7)";e.currentTarget.style.transform="translateY(0) scale(1)";e.currentTarget.style.boxShadow="0 10px 20px rgba(135,56,31,0.03)";}}
                        onMouseDown={e=>e.currentTarget.style.transform="translateY(2px) scale(0.98)"}>
                        <span style={{fontSize:20}}>{s.icon}</span> {s.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* FLOATING ACTION BUTTON */}
            {!activeSub && (
              <div style={{position:"fixed",bottom:40,right:40,zIndex:40,display:"flex",flexDirection:"column",gap:16,alignItems:"flex-end"}}>
                {isAdmin && (
                  <button onClick={()=>setShowAddSubject(true)}
                    style={{padding:"14px 24px",borderRadius:100,border:"none",cursor:"pointer",background:"rgba(255,255,255,0.95)",color:T.accent,fontSize:14,fontWeight:900,fontFamily:"inherit",display:"flex",alignItems:"center",gap:10,boxShadow:`0 15px 35px rgba(135,56,31,0.1), inset 0 2px 4px rgba(255,255,255,1)`,border:`1px solid ${T.accentBorder}`,transition:"all 0.4s cubic-bezier(0.175,0.885,0.32,1.275)"}}
                    onMouseEnter={e=>e.currentTarget.style.transform="scale(1.08) translateY(-4px)"}
                    onMouseLeave={e=>e.currentTarget.style.transform="scale(1) translateY(0)"}>
                    <Icon name="book" size={18}/> Add Subject
                  </button>
                )}
                <button onClick={()=>setShowUpload(true)}
                  style={{padding:"18px 32px",borderRadius:100,border:"none",cursor:"pointer",background:T.grad,color:"#fff",fontSize:16,fontWeight:900,fontFamily:"inherit",display:"flex",alignItems:"center",gap:12,boxShadow:`0 20px 40px ${T.glow}, inset 0 2px 4px rgba(255,255,255,0.4)`,transition:"all 0.4s cubic-bezier(0.175,0.885,0.32,1.275)"}}
                  onMouseEnter={e=>e.currentTarget.style.transform="scale(1.08) translateY(-6px)"}
                  onMouseLeave={e=>e.currentTarget.style.transform="scale(1) translateY(0)"}
                  onMouseDown={e=>e.currentTarget.style.transform="scale(0.95) translateY(2px)"}>
                  <Icon name="upload" size={20}/> Contribute Resource
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* MODALS */}
      {(showUpload || editingResource) && (
        <ResourceModal 
          onClose={()=>{setShowUpload(false); setEditingResource(null);}} 
          onSave={handleSaveResource} 
          selectedSubject={activeSub} 
          subjects={subjects}
          editItem={editingResource}
        />
      )}

      {/* GLOBAL STYLES */}
      <style>{`
        *{box-sizing:border-box;}
        body{background:#fff5f0;font-family:'Helvetica Neue', Helvetica, Arial, sans-serif;-webkit-font-smoothing:antialiased;}
        @keyframes orbA{0%,100%{transform:translate(0,0) scale(1) rotate(0deg);}50%{transform:translate(8vw,8vw) scale(1.15) rotate(15deg);}}
        @keyframes orbB{0%,100%{transform:translate(0,0) scale(1) rotate(0deg);}50%{transform:translate(-8vw,-8vw) scale(1.2) rotate(-15deg);}}
        @keyframes slideIn{from{opacity:0;transform:translateY(30px) scale(0.98);}to{opacity:1;transform:translateY(0) scale(1);}}
        @keyframes scaleIn{from{opacity:0;transform:scale(0.92) translateY(15px);}to{opacity:1;transform:scale(1) translateY(0);}}
        @keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
        @keyframes pulse{0%,100%{opacity:1;}50%{opacity:0.4;}}
        @keyframes spin{to{transform:rotate(360deg);}}
        @keyframes floating{0%{transform:translateY(0px);}50%{transform:translateY(-16px);}100%{transform:translateY(0px);}}
        input,select,button{font-family:'Helvetica Neue', Helvetica, Arial, sans-serif;}
        input::placeholder{color:rgba(89,74,66,0.6);}
        .premium-input:focus{border-color:rgba(255,107,0,0.6)!important;box-shadow:0 0 0 4px rgba(255,107,0,0.15),inset 0 2px 6px rgba(135,56,31,0.03)!important;background:rgba(255,255,255,1)!important;}
        ::-webkit-scrollbar{width:8px;}
        ::-webkit-scrollbar-track{background:transparent;}
        ::-webkit-scrollbar-thumb{background:rgba(255,107,0,0.25);border-radius:10px;border:2px solid #fff5f0;}
        ::-webkit-scrollbar-thumb:hover{background:rgba(255,107,0,0.5);}
      `}</style>
    </div>
  );
}

// ============================================================
// ROOT
// ============================================================
export default function Page(){
  return(
    <ToastProvider>
      <LearnHubApp/>
    </ToastProvider>
  );
}