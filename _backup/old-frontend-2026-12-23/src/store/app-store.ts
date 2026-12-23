"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Role, User, Project, Proposal, Contract, CreditTransaction, WithdrawalRequest, Notification } from "@/types";

interface AppState {
  user: User | null;
  role: Role | null;
  balance: number;
  projects: Project[];
  proposals: Proposal[];
  contracts: Contract[];
  transactions: CreditTransaction[];
  withdrawals: WithdrawalRequest[];
  notifications: Notification[];
  login: (role:Role) => void;
  logout: () => void;
  purchaseCredits: (amount:number) => void;
  createProject: (project:Omit<Project,"id"|"status"|"businessId">) => void;
  submitProposal: (proposal:Omit<Proposal,"id"|"status">) => void;
  acceptProposal: (proposalId:string) => void;
  requestWithdrawal: (amount:number) => void;
  updateWithdrawal: (id:string,status:WithdrawalRequest["status"],reason?:string) => void;
  rejectProposal: (proposalId:string) => void;
  markNotificationRead: (notificationId:string) => void;
  updateProfile: (name:string,email:string) => void;
  reset: () => void;
}

const demoUsers: Record<Role,User> = {
  BUSINESS:{id:"u-business",name:"Northstar Studio",email:"business@cygenix.demo",role:"BUSINESS"},
  FREELANCER:{id:"u-freelancer",name:"Maya Chen",email:"freelancer@cygenix.demo",role:"FREELANCER"},
  SUPER_ADMIN:{id:"u-admin",name:"Cygenix Admin",email:"admin@cygenix.demo",role:"SUPER_ADMIN"},
};

const seedProjects: Project[] = [
  {id:"p1",title:"Brand identity for sustainable startup",category:"Design",description:"Create a refined brand system for a growing climate-tech company.",skills:["Branding","Figma","Illustration"],budget:1800,deadline:"2026-02-15",status:"OPEN",businessId:"u-business"},
  {id:"p2",title:"React dashboard redesign",category:"Development",description:"Modernize an analytics dashboard and improve core workflows.",skills:["React","TypeScript","Tailwind"],budget:2400,deadline:"2026-02-28",status:"OPEN",businessId:"b2"},
  {id:"p3",title:"Long-form product content",category:"Writing",description:"Write a launch campaign for a productivity platform.",skills:["Copywriting","SEO","SaaS"],budget:950,deadline:"2026-03-10",status:"OPEN",businessId:"b3"},
];

export const useAppStore = create<AppState>()(persist((set) => ({
  user:null, role:null, balance:2450,
  projects:seedProjects,
  proposals:[
    {id:"q1",projectId:"p1",freelancerId:"u-freelancer",amount:1650,coverLetter:"I would love to shape a distinctive and practical identity.",status:"PENDING"}
  ],
  contracts:[
    {id:"c1",projectId:"p2",businessId:"b2",freelancerId:"u-freelancer",status:"ACTIVE",reservedCredits:1200}
  ],
  transactions:[
    {id:"t1",userId:"u-business",type:"PURCHASE",amount:2500,status:"COMPLETED",description:"Professional credit package",date:"2026-12-20"},
    {id:"t2",userId:"u-business",type:"SPEND",amount:-500,status:"COMPLETED",description:"Project credit allocation",date:"2026-12-18"},
  ],
  withdrawals:[
    {id:"w1",freelancerId:"u-freelancer",amount:650,status:"PENDING",method:"Demo payout",date:"2026-12-22"}
  ],
  notifications:[
    {id:"n1",userId:"u-business",title:"Proposal received",body:"Maya Chen submitted a proposal.",read:false,date:"2026-12-23"},
  ],
  login:(role)=>set({role,user:demoUsers[role]}),
  logout:()=>set({role:null,user:null}),
  purchaseCredits:(amount)=>set(s=>{const transaction={id:`t${Date.now()}`,userId:s.user?.id||"u-business",type:"PURCHASE" as const,amount,status:"COMPLETED" as const,description:"Simulated credit purchase",date:new Date().toISOString().slice(0,10)};return{balance:s.balance+amount,transactions:[transaction,...s.transactions],notifications:[{id:`n${Date.now()}`,userId:s.user?.id||"u-business",title:"Credits purchased",body:`${amount} demo credits were added to your wallet.`,read:false,date:new Date().toISOString().slice(0,10)},...s.notifications]};}),
  createProject:(project)=>set(s=>({projects:[{...project,id:`p${Date.now()}`,status:"OPEN",businessId:s.user?.id||"u-business"},...s.projects]})),
  submitProposal:(proposal)=>set(s=>({proposals:[{...proposal,id:`q${Date.now()}`,status:"PENDING"},...s.proposals]})),
  acceptProposal:(proposalId)=>set(s=>{const proposal=s.proposals.find(p=>p.id===proposalId);if(!proposal||proposal.status!=="PENDING")return s;const project=s.projects.find(p=>p.id===proposal.projectId);const reserve=project?.budget||proposal.amount; if(s.balance<reserve)return s;return{balance:s.balance-reserve,proposals:s.proposals.map(p=>p.id===proposalId?{...p,status:"ACCEPTED"}:p),contracts:[{id:`c${Date.now()}`,projectId:proposal.projectId,businessId:s.user?.id||"u-business",freelancerId:proposal.freelancerId,status:"ACTIVE",reservedCredits:reserve},...s.contracts],transactions:[{id:`t${Date.now()}`,userId:s.user?.id||"u-business",type:"RESERVE",amount:-reserve,status:"COMPLETED",description:`Reserved for ${project?.title||"project"}`,date:new Date().toISOString().slice(0,10)},...s.transactions]};}),
  requestWithdrawal:(amount)=>set(s=>{if(amount>s.balance)return s;return{balance:s.balance-amount,withdrawals:[{id:`w${Date.now()}`,freelancerId:s.user?.id||"u-freelancer",amount,status:"PENDING",method:"Demo payout",date:new Date().toISOString().slice(0,10)},...s.withdrawals]};}),
  updateWithdrawal:(id,status,reason)=>set(s=>({withdrawals:s.withdrawals.map(w=>w.id===id?{...w,status,reason}:w)})),
  rejectProposal:(proposalId)=>set(s=>({proposals:s.proposals.map(p=>p.id===proposalId&&p.status==="PENDING"?{...p,status:"REJECTED"}:p)})),
  markNotificationRead:(notificationId)=>set(s=>({notifications:s.notifications.map(n=>n.id===notificationId?{...n,read:true}:n)})),
  updateProfile:(name,email)=>set(s=>({user:s.user?{...s.user,name,email}:s.user})),
  reset:()=>set({user:null,role:null,balance:2450,projects:seedProjects,proposals:[{id:"q1",projectId:"p1",freelancerId:"u-freelancer",amount:1650,coverLetter:"I would love to shape a distinctive and practical identity.",status:"PENDING"}],contracts:[{id:"c1",projectId:"p2",businessId:"b2",freelancerId:"u-freelancer",status:"ACTIVE",reservedCredits:1200}],transactions:[{id:"t1",userId:"u-business",type:"PURCHASE",amount:2500,status:"COMPLETED",description:"Professional credit package",date:"2026-12-20"},{id:"t2",userId:"u-business",type:"SPEND",amount:-500,status:"COMPLETED",description:"Project credit allocation",date:"2026-12-18"}],withdrawals:[{id:"w1",freelancerId:"u-freelancer",amount:650,status:"PENDING",method:"Demo payout",date:"2026-12-22"}],notifications:[{id:"n1",userId:"u-business",title:"Proposal received",body:"Maya Chen submitted a proposal.",read:false,date:"2026-12-23"}]}),
}),{name:"cygenix-demo-state"}));
