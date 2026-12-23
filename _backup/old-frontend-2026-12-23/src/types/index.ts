export type Role = "BUSINESS" | "FREELANCER" | "SUPER_ADMIN";
export type ProjectStatus = "DRAFT" | "OPEN" | "IN_PROGRESS" | "COMPLETED" | "CLOSED";
export type ProposalStatus = "PENDING" | "ACCEPTED" | "REJECTED" | "WITHDRAWN";
export type TransactionType = "PURCHASE" | "RESERVE" | "SPEND" | "EARNING" | "WITHDRAWAL" | "REFUND" | "ADJUSTMENT";

export interface User { id:string; name:string; email:string; role:Role; avatar?:string }
export interface Project { id:string; title:string; category:string; description:string; skills:string[]; budget:number; deadline:string; status:ProjectStatus; businessId:string }
export interface Proposal { id:string; projectId:string; freelancerId:string; amount:number; coverLetter:string; status:ProposalStatus }
export interface Contract { id:string; projectId:string; businessId:string; freelancerId:string; status:"ACTIVE"|"COMPLETED"; reservedCredits:number }
export interface CreditTransaction { id:string; userId:string; type:TransactionType; amount:number; status:"COMPLETED"|"PENDING"; description:string; date:string }
export interface WithdrawalRequest { id:string; freelancerId:string; amount:number; status:"PENDING"|"APPROVED"|"REJECTED"|"COMPLETED"; method:string; date:string; reason?:string }
export interface Notification { id:string; userId:string; title:string; body:string; read:boolean; date:string }
