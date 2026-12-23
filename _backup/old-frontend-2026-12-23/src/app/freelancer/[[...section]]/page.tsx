"use client";
import { use } from "react";
import { DashboardPage } from "@/components/shared/DashboardPage";

export const dynamic = "force-dynamic";
export default function FreelancerRoute({params}:{params:Promise<{section?:string[]}>}){const {section=[]}=use(params);const key=section[0]||"dashboard";const title=key==="dashboard"?"Overview":key[0].toUpperCase()+key.slice(1);return <DashboardPage role="FREELANCER" section={key} title={title}/>}
