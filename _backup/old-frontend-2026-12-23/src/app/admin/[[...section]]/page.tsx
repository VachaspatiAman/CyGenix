"use client";
import { use } from "react";
import { DashboardPage } from "@/components/shared/DashboardPage";

export const dynamic = "force-dynamic";
export default function AdminRoute({params}:{params:Promise<{section?:string[]}>}){const {section=[]}=use(params);const key=section[0]||"dashboard";const title=key==="dashboard"?"Overview":key[0].toUpperCase()+key.slice(1);return <DashboardPage role="SUPER_ADMIN" section={key} title={title}/>}
