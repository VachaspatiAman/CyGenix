"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Activity, ArrowDownLeft, ArrowUpRight, BriefcaseBusiness, Check, ChevronDown,
  Clock3, Download, Eye, Filter, FolderKanban, MessageSquare, Plus, Search,
  Send, ShieldCheck, SlidersHorizontal, Wallet, X,
} from "lucide-react";
import {
  CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { useAppStore } from "@/store/app-store";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Heading } from "@/components/ui/Heading";
import { Modal } from "@/components/ui/Modal";
import type { Project, Role } from "@/types";

const projectSchema = z.object({
  title: z.string().min(4, "Enter at least 4 characters"),
  category: z.string().min(1, "Choose a category"),
  description: z.string().min(12, "Add a little more detail"),
  budget: z.coerce.number().int().min(1, "Budget must be at least 1 credit"),
  deadline: z.string().min(1, "Choose a deadline"),
});
type ProjectInput = z.infer<typeof projectSchema>;

const projectDefaults = {
  title: "",
  category: "",
  description: "",
  budget: 500,
  deadline: "",
};

const categoryOptions = ["All categories", "Design", "Development", "Writing"];
const mockMessages = [
  { id: "m1", name: "Maya Chen", message: "I have shared the first draft for review.", time: "10:42 AM", unread: true },
  { id: "m2", name: "Studio North", message: "Thanks for the quick update.", time: "Yesterday", unread: false },
  { id: "m3", name: "Aarav Mehta", message: "Could we confirm the milestone date?", time: "Mon", unread: false },
];

function ProjectForm({ onSubmit, onCancel }: { onSubmit: (values: ProjectInput) => void; onCancel: () => void }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProjectInput>({
    resolver: zodResolver(projectSchema),
    defaultValues: projectDefaults,
  });
  return <form onSubmit={handleSubmit(onSubmit)} className="cy-form">
    <label>Project title<input className="input" {...register("title")} placeholder="e.g. Brand identity refresh" />{errors.title&&<small className="field-error">{errors.title.message}</small>}</label>
    <label>Category<select className="input" {...register("category")}><option value="">Select category</option>{categoryOptions.slice(1).map(c=><option key={c}>{c}</option>)}</select>{errors.category&&<small className="field-error">{errors.category.message}</small>}</label>
    <label className="cy-form-wide">Description<textarea className="input" rows={4} {...register("description")} placeholder="Describe the outcome and key requirements" />{errors.description&&<small className="field-error">{errors.description.message}</small>}</label>
    <label>Budget in credits<input className="input" type="number" min="1" {...register("budget")} />{errors.budget&&<small className="field-error">{errors.budget.message}</small>}</label>
    <label>Deadline<input className="input" type="date" {...register("deadline")} />{errors.deadline&&<small className="field-error">{errors.deadline.message}</small>}</label>
    <div className="cy-form-actions cy-form-wide"><Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button><Button type="submit" disabled={isSubmitting}>Publish project</Button></div>
  </form>;
}

function amountLabel(amount: number) {
  return `${amount > 0 ? "+" : ""}${amount.toLocaleString()} credits`;
}

export function DashboardPage({ role, section, title }: { role: Role; section: string; title: string }) {
  const router = useRouter();
  const state = useAppStore();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");
  const [page, setPage] = useState(1);
  const [tab, setTab] = useState("All");
  const [projectModal, setProjectModal] = useState(false);
  const [withdrawalModal, setWithdrawalModal] = useState(false);
  const [detail, setDetail] = useState<Project | null>(null);
  const [withdrawalAmount, setWithdrawalAmount] = useState("100");
  const [withdrawalMethod, setWithdrawalMethod] = useState("Demo payout");
  const [activeMessage, setActiveMessage] = useState(mockMessages[0]);
  const [messageDraft, setMessageDraft] = useState("");
  const pageSize = 5;

  useEffect(() => {
    if (!state.role) router.replace("/login");
    else if (state.role !== role) router.replace("/unauthorized");
  }, [state.role, role, router]);

  const transactions = state.transactions;
  const chartData = useMemo(() => {
    const months = new Map<string, number>();
    transactions.forEach(tx => {
      const month = tx.date.slice(0, 7);
      months.set(month, (months.get(month) || 0) + Math.abs(tx.amount));
    });
    return [...months.entries()].sort(([a], [b]) => a.localeCompare(b)).slice(-6)
      .map(([month, credits]) => ({ month: new Date(`${month}-01`).toLocaleDateString("en", { month: "short" }), credits }));
  }, [transactions]);

  if (!state.role || state.role !== role) return null;

  const isDashboard = section === "dashboard" || section === "";
  const isWallet = section === "wallet" || section === "withdrawals" || section === "transactions";

  function createProject(values: ProjectInput) {
    state.createProject({
      title: values.title,
      category: values.category,
      description: values.description,
      skills: [],
      budget: values.budget,
      deadline: values.deadline,
    });
    setProjectModal(false);
    toast.success("Project published");
  }

  function purchaseCredits(amount: number) {
    state.purchaseCredits(amount);
    toast.success(`${amount} demo credits added`);
  }

  function requestWithdrawal() {
    const amount = Number(withdrawalAmount);
    if (!Number.isSafeInteger(amount) || amount <= 0) {
      toast.error("Enter a valid whole-credit amount");
      return;
    }
    if (amount > state.balance) {
      toast.error("Withdrawal exceeds the available balance");
      return;
    }
    state.requestWithdrawal(amount);
    setWithdrawalModal(false);
    toast.success("Demo withdrawal request submitted");
  }

  function acceptProposal(proposalId: string) {
    const proposal = state.proposals.find(item => item.id === proposalId);
    const project = proposal && state.projects.find(item => item.id === proposal.projectId);
    if (!proposal || !project) {
      toast.error("The proposal could not be found");
      return;
    }
    if (state.balance < project.budget) {
      toast.error("Not enough available credits to reserve this project");
      return;
    }
    state.acceptProposal(proposalId);
    toast.success("Proposal accepted and project credits reserved");
  }

  function exportTransactions() {
    const csv = ["id,type,amount,status,date,description", ...transactions.map(tx =>
      [tx.id, tx.type, tx.amount, tx.status, tx.date, `"${tx.description.replaceAll('"', '""')}"`].join(","),
    )].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "cygenix-demo-transactions.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  const filteredProjects = state.projects.filter(project =>
    (category === "All categories" || project.category === category) &&
    `${project.title} ${project.description} ${project.skills.join(" ")}`.toLowerCase().includes(query.toLowerCase()) &&
    (tab === "All" || project.status === tab.toUpperCase()),
  );
  const visibleProjects = filteredProjects.slice((page - 1) * pageSize, page * pageSize);
  const pages = Math.max(1, Math.ceil(filteredProjects.length / pageSize));

  const projectSections = ["projects", "explore", "proposals", "contracts", "portfolio", "businesses", "freelancers", "analytics", "categories", "disputes", "support", "audit-logs"];
  const activeRoleTitle = role === "SUPER_ADMIN" ? "Platform overview" : role === "BUSINESS" ? "Business overview" : "Freelancer overview";

  return <DashboardShell role={role} title={title}>
    <div className="cy-breadcrumb"><span>Workspace</span><span>/</span><b>{title}</b></div>

    {isDashboard && <DashboardOverview
      role={role}
      heading={activeRoleTitle}
      balance={state.balance}
      projects={state.projects}
      transactions={transactions}
      withdrawals={state.withdrawals}
      chartData={chartData}
      notifications={state.notifications}
    />}

    {isWallet && <section className="cy-section">
      <div className="cy-wallet-top">
        <Card className="cy-balance-card">
          <span className="cy-eyebrow">AVAILABLE BALANCE</span>
          <strong>{state.balance.toLocaleString()} <small>credits</small></strong>
          <span className="cy-muted">Demo credits only — not currency</span>
        </Card>
        <Card className="cy-wallet-stat"><span>Reserved credits</span><b>{state.contracts.reduce((sum, contract) => sum + contract.reservedCredits, 0).toLocaleString()}</b><small>Across active contracts</small></Card>
        <Card className="cy-wallet-stat"><span>Ledger entries</span><b>{transactions.length}</b><small>Recorded transactions</small></Card>
      </div>
      <div className="cy-action-row">
        {role === "BUSINESS" && [500, 1000, 2500].map(amount=><Button key={amount} onClick={()=>purchaseCredits(amount)}><Plus size={15}/> Add {amount} credits</Button>)}
        {role === "FREELANCER" && <Button onClick={()=>setWithdrawalModal(true)}><ArrowUpRight size={15}/> Request withdrawal</Button>}
        {role === "SUPER_ADMIN" && <Button variant="secondary" onClick={exportTransactions}><Download size={15}/> Export CSV</Button>}
        <label className="cy-search"><Search size={16}/><input aria-label="Search transactions" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search transactions"/></label>
      </div>
      <Card className="cy-table-card">
        <div className="cy-card-heading"><div><Heading level={2}>Transaction history</Heading><p>All amounts are credits and are persisted in the demo ledger.</p></div><Badge>{transactions.length} records</Badge></div>
        <div className="cy-table-scroll"><table className="cy-table"><thead><tr><th>Description</th><th>Type</th><th>Date</th><th>Status</th><th className="cy-align-right">Amount</th></tr></thead><tbody>
          {transactions.filter(tx=>`${tx.description} ${tx.type}`.toLowerCase().includes(query.toLowerCase())).map(tx=><tr key={tx.id}><td><b>{tx.description}</b></td><td>{tx.type}</td><td>{tx.date}</td><td><Badge tone={tx.status==="COMPLETED"?"green":"yellow"}>{tx.status}</Badge></td><td className={`cy-align-right ${tx.amount<0?"cy-negative":"cy-positive"}`}>{amountLabel(tx.amount)}</td></tr>)}
        </tbody></table></div>
        {transactions.length===0&&<EmptyState title="No transactions yet" body="Credit activity will appear here."/>}
      </Card>
      {role === "FREELANCER" && <Card className="cy-table-card"><div className="cy-card-heading"><div><Heading level={2}>Withdrawal requests</Heading><p>Demo payout request statuses.</p></div></div><WithdrawalList role={role}/></Card>}
    </section>}

    {section === "messages" && <section className="cy-message-layout">
      <Card className="cy-conversation-list">
        <div className="cy-card-heading"><Heading level={2}>Messages</Heading><button aria-label="New message" className="cy-icon-button" onClick={()=>toast.info("Select a demo contact to start a conversation")}><Plus size={16}/></button></div>
        {mockMessages.map(message=><button key={message.id} className={`cy-conversation ${activeMessage.id===message.id?"is-selected":""}`} onClick={()=>setActiveMessage(message)}><span className="cy-avatar">{message.name.split(" ").map(x=>x[0]).join("")}</span><span className="cy-conversation-copy"><b>{message.name}</b><small>{message.message}</small></span><small>{message.time}</small></button>)}
      </Card>
      <Card className="cy-chat">
        <div className="cy-chat-heading"><span className="cy-avatar">{activeMessage.name.split(" ").map(x=>x[0]).join("")}</span><div><b>{activeMessage.name}</b><small>CyGenix demo contact</small></div><Badge>Online</Badge></div>
        <div className="cy-chat-history"><div className="cy-chat-date">TODAY</div><p className="cy-bubble cy-bubble-them">Hi! I have shared the first draft for review.</p><p className="cy-bubble cy-bubble-me">{activeMessage.message}</p></div>
        <form className="cy-chat-compose" onSubmit={event=>{event.preventDefault();if(!messageDraft.trim())return;toast.success("Demo message sent");setMessageDraft("");}}><button type="button" aria-label="Attach demo file" className="cy-icon-button" title="Attach a demo file" onClick={()=>toast.info("Demo file attachment selected")}><Plus size={17}/></button><input aria-label="Write a message" value={messageDraft} onChange={e=>setMessageDraft(e.target.value)} placeholder="Write a message..."/><Button type="submit" aria-label="Send message"><Send size={15}/></Button></form>
      </Card>
    </section>}

    {section === "notifications" && <section className="cy-section"><Card className="cy-table-card"><div className="cy-card-heading"><div><Heading level={2}>Notifications</Heading><p>Stay up to date on proposals, work, and credits.</p></div><Button variant="secondary" onClick={()=>state.notifications.forEach(n=>state.markNotificationRead(n.id))}>Mark all read</Button></div>
      {state.notifications.map(notification=><div className={`cy-notification ${notification.read?"":"is-unread"}`} key={notification.id}><span className="cy-notification-icon"><Activity size={17}/></span><div><b>{notification.title}</b><p>{notification.body}</p><small>{notification.date}</small></div>{!notification.read&&<Button variant="secondary" onClick={()=>state.markNotificationRead(notification.id)}>Mark read</Button>}</div>)}
      {state.notifications.length===0&&<EmptyState title="You're all caught up" body="New notifications will appear here."/>}
    </Card></section>}

    {section === "withdrawals" && role === "SUPER_ADMIN" && <AdminWithdrawals />}

    {section === "projects" && role === "BUSINESS" && <section className="cy-section">
      <div className="cy-page-title"><div><Heading level={1}>My requirements</Heading><p>Manage project briefs and review freelancer applications.</p></div><Button onClick={()=>setProjectModal(true)}><Plus size={16}/> Post a requirement</Button></div>
      <ProjectWorkspace projects={filteredProjects} visibleProjects={visibleProjects} page={page} pages={pages} setPage={setPage} query={query} setQuery={setQuery} category={category} setCategory={setCategory} tab={tab} setTab={setTab} role={role} openDetails={setDetail} onProposal={acceptProposal} proposals={state.proposals}/>
    </section>}

    {section === "proposals" && <section className="cy-section">
      <div className="cy-page-title"><div><Heading level={1}>{role==="BUSINESS"?"Review proposals":"My applications"}</Heading><p>Track proposal status and next steps.</p></div><Badge>{state.proposals.length} proposals</Badge></div>
      <Card className="cy-table-card"><div className="cy-table-scroll"><table className="cy-table"><thead><tr><th>Project</th><th>Freelancer</th><th>Proposal</th><th>Status</th><th>Action</th></tr></thead><tbody>
        {state.proposals.map(proposal=>{const project=state.projects.find(p=>p.id===proposal.projectId);return <tr key={proposal.id}><td><b>{project?.title||"Project"}</b><small className="cy-table-sub">{proposal.coverLetter}</small></td><td>{proposal.freelancerId==="u-freelancer"?"Maya Chen":"Contributor"}</td><td>{proposal.amount.toLocaleString()} credits</td><td><Badge tone={proposal.status==="ACCEPTED"?"green":proposal.status==="REJECTED"?"red":"yellow"}>{proposal.status}</Badge></td><td>{role==="BUSINESS"&&proposal.status==="PENDING"?<div className="cy-inline-actions"><Button onClick={()=>acceptProposal(proposal.id)}><Check size={14}/> Accept</Button><Button variant="secondary" onClick={()=>{state.rejectProposal(proposal.id);toast.success("Proposal declined")}}>Decline</Button></div>:<Button variant="secondary" onClick={()=>project&&setDetail(project)}><Eye size={14}/> View</Button>}</td></tr>})}
      </tbody></table></div>{state.proposals.length===0&&<EmptyState title="No proposals yet" body="Applications will appear when freelancers respond to your project."/>}</Card>
    </section>}

    {section === "profile" && <ProfileEditor role={role} user={state.user} updateProfile={state.updateProfile}/>}

    {section === "settings" && <SettingsPanel role={role}/>}

    {section === "explore" && role === "FREELANCER" && <section className="cy-section">
      <div className="cy-page-title"><div><Heading level={1}>Explore opportunities</Heading><p>Relevant work from businesses in the CyGenix network.</p></div><Badge>Curated for you</Badge></div>
      <ProjectWorkspace projects={filteredProjects.filter(p=>p.status==="OPEN")} visibleProjects={visibleProjects} page={page} pages={pages} setPage={setPage} query={query} setQuery={setQuery} category={category} setCategory={setCategory} tab={tab} setTab={setTab} role={role} openDetails={setDetail} onProposal={()=>{}} proposals={state.proposals} onSubmit={project=>{state.submitProposal({projectId:project.id,freelancerId:state.user?.id||"u-freelancer",amount:project.budget,coverLetter:"I am interested in delivering this project."});toast.success("Proposal submitted")}}/>
    </section>}

    {projectSections.includes(section) && !["projects","explore","proposals","contracts","portfolio","analytics"].includes(section) && <WorkspaceModule role={role} section={section} title={title} query={query} setQuery={setQuery}/>}
    {section === "contracts" && <ContractsPanel projects={state.projects}/>}
    {section === "portfolio" && <PortfolioPanel/>}
    {section === "analytics" && <section className="cy-section"><DashboardOverview role={role} heading="Performance analytics" balance={state.balance} projects={state.projects} transactions={transactions} withdrawals={state.withdrawals} chartData={chartData} notifications={state.notifications}/></section>}

    {!isDashboard&&!isWallet&&!projectSections.includes(section)&&!["messages","notifications","withdrawals","profile","settings"].includes(section)&&<WorkspaceModule role={role} section={section} title={title} query={query} setQuery={setQuery}/>}

    <Modal open={projectModal} title="Post a requirement" onClose={()=>setProjectModal(false)}><ProjectForm onSubmit={createProject} onCancel={()=>setProjectModal(false)}/></Modal>
    <Modal open={Boolean(detail)} title="Project details" onClose={()=>setDetail(null)}>{detail&&<ProjectDetail project={detail} role={role} onSubmit={()=>{state.submitProposal({projectId:detail.id,freelancerId:state.user?.id||"u-freelancer",amount:detail.budget,coverLetter:"I am interested in delivering this project."});setDetail(null);toast.success("Proposal submitted")}}/>}</Modal>
    <Modal open={withdrawalModal} title="Request a demo withdrawal" onClose={()=>setWithdrawalModal(false)}>
      <div className="cy-form">
        <label>Amount in credits<input className="input" type="number" min="1" max={state.balance} value={withdrawalAmount} onChange={e=>setWithdrawalAmount(e.target.value)}/><small className="cy-muted">Available balance: {state.balance.toLocaleString()} credits</small></label>
        <label>Payout method<select className="input" value={withdrawalMethod} onChange={e=>setWithdrawalMethod(e.target.value)}><option>Demo payout</option><option>Simulated bank transfer</option><option>Simulated wallet</option></select></label>
        <div className="cy-form-actions cy-form-wide"><Button variant="secondary" onClick={()=>setWithdrawalModal(false)}>Cancel</Button><Button onClick={requestWithdrawal}>Submit request</Button></div>
      </div>
    </Modal>
  </DashboardShell>;
}

function DashboardOverview({role,heading,balance,projects,transactions,withdrawals,chartData,notifications}:{role:Role;heading:string;balance:number;projects:Project[];transactions:{amount:number;description:string;date:string;type:string}[];withdrawals:{amount:number;status:string}[];chartData:{month:string;credits:number}[];notifications:{id:string;title:string;body:string;date:string}[]}){
  const labels = role==="SUPER_ADMIN"
    ? [["Businesses","15"],["Freelancers","30"],["Projects",String(projects.length)],["Pending withdrawals",String(withdrawals.filter(x=>x.status==="PENDING").length)]]
    : role==="BUSINESS"
      ? [["Credit balance",balance.toLocaleString()],["Active projects",String(projects.filter(p=>p.status==="OPEN"||p.status==="IN_PROGRESS").length)],["Pending proposals","01"],["Contracts", "01"]]
      : [["Earned credits",Math.round(balance*.72).toLocaleString()],["Active projects","08"],["Submitted proposals","12"],["Profile completion","78%"]];
  const icons = [Wallet, BriefcaseBusiness, FolderKanban, ShieldCheck];
  return <section className="cy-section">
    <div className="cy-page-title"><div><span className="cy-eyebrow">CYGENIX WORKSPACE</span><Heading level={1}>{heading}</Heading><p>Here&apos;s what&apos;s happening across your workspace today.</p></div><Button variant="secondary" onClick={()=>toast.info("Date range selector: last 30 days")}><Clock3 size={15}/> Last 30 days <ChevronDown size={14}/></Button></div>
    <div className="cy-stats-grid">{labels.map(([label,value],i)=>{const Icon=icons[i];return <Card className="cy-stat-card" key={label}><div className="cy-stat-top"><span>{label}</span><Icon size={17}/></div><strong>{value}</strong><small>{i===0?"Updated just now":"Compared with last month"}</small></Card>})}</div>
    <div className="cy-overview-grid">
      <Card className="cy-chart-card"><div className="cy-card-heading"><div><Heading level={2}>{role==="FREELANCER"?"Earnings overview":"Credit movement"}</Heading><p>Based on recorded demo transactions.</p></div><Badge>Credits</Badge></div>
        <div className="cy-chart"><ResponsiveContainer width="100%" height="100%"><LineChart data={chartData}><CartesianGrid stroke="var(--cy-soft-line)" vertical={false}/><XAxis dataKey="month" axisLine={false} tickLine={false}/><YAxis axisLine={false} tickLine={false}/><Tooltip formatter={value=>[`${value} credits`,"Ledger volume"]}/><Line type="monotone" dataKey="credits" stroke="var(--cy-brown)" strokeWidth={2.5} dot={{r:3,fill:"var(--cy-brown)"}}/></LineChart></ResponsiveContainer></div>
      </Card>
      <Card className="cy-activity-card"><div className="cy-card-heading"><div><Heading level={2}>Recent activity</Heading><p>Latest workspace updates</p></div><Activity size={17}/></div>
        {notifications.slice(0,4).map(note=><div className="cy-activity-row" key={note.id}><span className="cy-activity-dot"/><div><b>{note.title}</b><p>{note.body}</p><small>{note.date}</small></div></div>)}
        {notifications.length===0&&<EmptyState title="No recent activity" body="Your activity will appear here."/>}
      </Card>
    </div>
    <Card className="cy-table-card"><div className="cy-card-heading"><div><Heading level={2}>Recent transactions</Heading><p>Latest entries in the demo credit ledger.</p></div><a className="cy-text-link" href={`/${role==="BUSINESS"?"business":role==="FREELANCER"?"freelancer":"admin"}/wallet`}>View ledger →</a></div>
      <div className="cy-table-scroll"><table className="cy-table"><thead><tr><th>Description</th><th>Type</th><th>Date</th><th className="cy-align-right">Amount</th></tr></thead><tbody>{transactions.slice(0,4).map((tx,index)=><tr key={`${tx.date}-${index}`}><td><b>{tx.description}</b></td><td>{tx.type}</td><td>{tx.date}</td><td className="cy-align-right">{amountLabel(tx.amount)}</td></tr>)}</tbody></table></div>
    </Card>
  </section>;
}

function ProjectWorkspace({projects,visibleProjects,page,pages,setPage,query,setQuery,category,setCategory,tab,setTab,role,openDetails,onProposal,proposals,onSubmit}:{projects:Project[];visibleProjects:Project[];page:number;pages:number;setPage:(value:number)=>void;query:string;setQuery:(value:string)=>void;category:string;setCategory:(value:string)=>void;tab:string;setTab:(value:string)=>void;role:Role;openDetails:(project:Project)=>void;onProposal:(proposalId:string)=>void;proposals:{id:string;projectId:string;status:string}[];onSubmit?:(project:Project)=>void}){
  const tabs = role==="BUSINESS"?["All","Open","In_progress","Completed"]:["All","Open","In_progress","Completed"];
  return <>
    <div className="cy-toolbar">
      <label className="cy-search"><Search size={16}/><input aria-label="Search projects" value={query} onChange={e=>{setQuery(e.target.value);setPage(1)}} placeholder="Search projects, skills..."/></label>
      <label className="cy-select-wrap"><Filter size={15}/><select aria-label="Filter by category" value={category} onChange={e=>{setCategory(e.target.value);setPage(1)}}>{categoryOptions.map(value=><option key={value}>{value}</option>)}</select></label>
      <button className="cy-icon-button" title="More filters" onClick={()=>toast.info("Additional filters are available in this demo") }><SlidersHorizontal size={16}/></button>
    </div>
    <div className="cy-tabs" role="tablist">{tabs.map(value=><button key={value} role="tab" aria-selected={tab===value} className={tab===value?"is-active":""} onClick={()=>{setTab(value);setPage(1)}}>{value.replace("_"," ")}</button>)}</div>
    {visibleProjects.length===0?<EmptyState title="No matching projects" body="Try a different search or category."/>:<div className="cy-project-grid">{visibleProjects.map(project=>{
      const proposal=proposals.find(item=>item.projectId===project.id);
      return <Card className="cy-project-card" key={project.id}>
        <div className="cy-project-top"><Badge tone={project.status==="OPEN"?"green":project.status==="COMPLETED"?"blue":"yellow"}>{project.status.replace("_"," ")}</Badge><span>{project.category}</span></div>
        <Heading level={3}>{project.title}</Heading><p className="cy-project-description">{project.description}</p>
        <div className="cy-skill-list">{project.skills.map(skill=><span key={skill}>{skill}</span>)}</div>
        <div className="cy-project-meta"><div><small>Project budget</small><b>{project.budget.toLocaleString()} credits</b></div><div><small>Deadline</small><b>{project.deadline}</b></div></div>
        <div className="cy-project-actions"><Button variant="secondary" onClick={()=>openDetails(project)}><Eye size={14}/> Details</Button>
          {role==="FREELANCER"?<Button onClick={()=>onSubmit?.(project)} disabled={Boolean(proposal)}>{proposal?"Applied":"Apply now"}</Button>:<Button onClick={()=>proposal?onProposal(proposal.id):toast.info("No pending proposal for this project")}><BriefcaseBusiness size={14}/> Proposals</Button>}
        </div>
      </Card>;
    })}</div>}
    <div className="cy-pagination"><span>Page {page} of {pages} · {projects.length} results</span><div><Button variant="secondary" disabled={page<=1} onClick={()=>setPage(Math.max(1,page-1))}>Previous</Button><Button variant="secondary" disabled={page>=pages} onClick={()=>setPage(Math.min(pages,page+1))}>Next</Button></div></div>
  </>;
}

function ProjectDetail({project,role,onSubmit}:{project:Project;role:Role;onSubmit:()=>void}){
  return <div className="cy-detail-content"><Badge>{project.status}</Badge><Heading level={2}>{project.title}</Heading><p>{project.description}</p><div className="cy-detail-stats"><div><small>Budget</small><b>{project.budget.toLocaleString()} credits</b></div><div><small>Deadline</small><b>{project.deadline}</b></div><div><small>Category</small><b>{project.category}</b></div></div><Heading level={3}>Required skills</Heading><div className="cy-skill-list">{project.skills.map(skill=><span key={skill}>{skill}</span>)}</div>{role==="FREELANCER"&&<Button onClick={onSubmit}>Submit proposal</Button>}</div>;
}

function AdminWithdrawals(){
  const state=useAppStore();
  return <section className="cy-section"><div className="cy-page-title"><div><Heading level={1}>Withdrawal management</Heading><p>Review simulated freelancer payout requests.</p></div><Badge>{state.withdrawals.filter(item=>item.status==="PENDING").length} pending</Badge></div>
    <Card className="cy-table-card"><div className="cy-table-scroll"><table className="cy-table"><thead><tr><th>Freelancer</th><th>Amount</th><th>Method</th><th>Date</th><th>Status</th><th>Action</th></tr></thead><tbody>{state.withdrawals.map(item=><tr key={item.id}><td>Maya Chen</td><td>{item.amount} credits</td><td>{item.method}</td><td>{item.date}</td><td><Badge tone={item.status==="PENDING"?"yellow":item.status==="COMPLETED"?"green":"red"}>{item.status}</Badge></td><td>{item.status==="PENDING"?<div className="cy-inline-actions"><Button onClick={()=>{state.updateWithdrawal(item.id,"APPROVED");toast.success("Demo withdrawal approved")}}>Approve</Button><Button variant="secondary" onClick={()=>{state.updateWithdrawal(item.id,"REJECTED","Demo rejection");toast.success("Demo withdrawal rejected")}}>Reject</Button></div>:item.status==="APPROVED"?<Button onClick={()=>{state.updateWithdrawal(item.id,"COMPLETED");toast.success("Marked completed")}}>Mark complete</Button>:<span className="cy-muted">{item.reason||"—"}</span>}</td></tr>)}</tbody></table></div>{state.withdrawals.length===0&&<EmptyState title="No withdrawal requests" body="Requests will appear here for review."/>}</Card>
  </section>;
}

function ProfileEditor({role,user,updateProfile}:{role:Role;user:{name:string;email:string}|null;updateProfile:(name:string,email:string)=>void}){
  const [name,setName]=useState(user?.name||"");
  const [email,setEmail]=useState(user?.email||"");
  const [bio,setBio]=useState("");
  return <section className="cy-section"><div className="cy-page-title"><div><Heading level={1}>{role==="BUSINESS"?"Company profile":"My profile"}</Heading><p>Manage the profile shown to your CyGenix network.</p></div><Badge>Demo profile</Badge></div>
    <div className="cy-profile-layout"><Card className="cy-profile-card"><div className="cy-profile-avatar">{name.charAt(0)||"C"}</div><Heading level={2}>{name||"Your name"}</Heading><p>{role==="BUSINESS"?"Verified business workspace":"Independent professional"}</p><div className="cy-profile-progress"><div><span>Profile completion</span><b>78%</b></div><div className="cy-progress-track"><span style={{width:"78%"}}/></div></div><Button variant="secondary" onClick={()=>toast.info("Demo avatar upload selected")}>Upload profile photo</Button></Card>
      <Card className="cy-profile-form"><Heading level={2}>Profile information</Heading><div className="cy-form"><label>{role==="BUSINESS"?"Company name":"Full name"}<input className="input" value={name} onChange={e=>setName(e.target.value)}/></label><label>Email address<input type="email" className="input" value={email} onChange={e=>setEmail(e.target.value)}/></label><label className="cy-form-wide">{role==="BUSINESS"?"Company description":"Professional bio"}<textarea className="input" rows={4} value={bio} onChange={e=>setBio(e.target.value)} placeholder="Write a short introduction"/></label><label>Location<input className="input" placeholder="City, Country"/></label><label>{role==="BUSINESS"?"Industry":"Professional title"}<input className="input" placeholder={role==="BUSINESS"?"e.g. Design":"e.g. Product designer"}/></label><div className="cy-form-actions cy-form-wide"><Button onClick={()=>{updateProfile(name,email);toast.success("Profile changes saved to demo session")}}>Save changes</Button></div></div></Card>
    </div>
  </section>;
}

function SettingsPanel({role}:{role:Role}){
  const [emailUpdates,setEmailUpdates]=useState(true);
  const [productUpdates,setProductUpdates]=useState(false);
  const [privateProfile,setPrivateProfile]=useState(false);
  return <section className="cy-section"><div className="cy-page-title"><div><Heading level={1}>Settings</Heading><p>Manage security, notifications, and workspace preferences.</p></div></div>
    <div className="cy-settings-grid"><Card className="cy-settings-nav">{["Account","Security & privacy","Notifications","Credits & payments","Language & appearance","Help & support"].map((item,index)=><button key={item} className={index===0?"is-active":""} onClick={()=>toast.info(`${item} settings selected`)}>{item}</button>)}</Card>
      <Card className="cy-settings-content"><Heading level={2}>Account preferences</Heading><p>Choose which updates you receive for this {role.toLowerCase().replace("_"," ")} account.</p>
        <ToggleSetting title="Email updates" description="Important activity and account notices." checked={emailUpdates} onChange={setEmailUpdates}/>
        <ToggleSetting title="Product announcements" description="New features and platform updates." checked={productUpdates} onChange={setProductUpdates}/>
        <ToggleSetting title="Private profile" description="Hide your public profile from discovery." checked={privateProfile} onChange={setPrivateProfile}/>
        <div className="cy-settings-bottom"><Button variant="secondary" onClick={()=>toast.info("Demo preferences reset")}>Cancel</Button><Button onClick={()=>toast.success("Settings saved")}>Save preferences</Button></div>
      </Card>
    </div>
  </section>;
}

function ToggleSetting({title,description,checked,onChange}:{title:string;description:string;checked:boolean;onChange:(checked:boolean)=>void}){
  return <label className="cy-toggle-setting"><span><b>{title}</b><small>{description}</small></span><input type="checkbox" checked={checked} onChange={event=>onChange(event.target.checked)}/></label>;
}

function WorkspaceModule({role,section,title,query,setQuery}:{role:Role;section:string;title:string;query:string;setQuery:(query:string)=>void}){
  const [selectedTab,setSelectedTab]=useState("All");
  const [sortAsc,setSortAsc]=useState(true);
  const [selected,setSelected]=useState<string|null>(null);
  const [confirm,setConfirm]=useState(false);
  const labels=section==="businesses"?["Northstar Studio","Vardhan Cold Chain","Kaveri Retail Pvt. Ltd.","TechNova Solutions","Pine & Co."]:
    section==="freelancers"?["Maya Chen","Aarav Mehta","Priya Sharma","Kartik Joshi","Divya Rao"]:
    section==="disputes"?["Late milestone review","Scope clarification","Refund request","Delivery quality review"]:
    section==="support"?["Wallet credit query","Profile verification","Project listing support","Withdrawal status"]:
    section==="categories"?["Design","Development","Writing","Marketing","Operations"]:
    section==="audit-logs"?["Account verified","Credit adjustment","Withdrawal approved","Project archived"]:
    ["Brand identity for sustainable startup","React dashboard redesign","Long-form product content","Mobile app refresh","Analytics implementation"];
  const rows=labels.map((label,index)=>({id:`${section}-${index}`,name:label,owner:index%2===0?"CyGenix demo":role==="BUSINESS"?"Northstar Studio":"Maya Chen",status:["Active","Pending","Review","Completed","Active"][index%5],date:`2026-12-${String(23-index).padStart(2,"0")}`,value:[1800,1200,950,2400,650][index%5]}))
    .filter(row=>`${row.name} ${row.owner} ${row.status}`.toLowerCase().includes(query.toLowerCase()))
    .filter(row=>selectedTab==="All"||row.status===selectedTab)
    .sort((a,b)=>sortAsc?a.name.localeCompare(b.name):b.name.localeCompare(a.name));
  const tabs=["All","Active","Pending","Review","Completed"];
  const sectionDescription:Record<string,string>={
    businesses:"Search, verify, and manage business accounts.",
    freelancers:"Review freelancer profiles, skills, and verification status.",
    analytics:"Explore business growth, platform engagement, and credit movement.",
    categories:"Organize marketplace categories and skill groups.",
    disputes:"Review open disputes and record demo resolution decisions.",
    support:"Manage support tickets submitted by demo users.",
    "audit-logs":"Review administrative actions recorded in the demo environment.",
    contracts:"Monitor active contracts and project milestones.",
  };
  return <section className="cy-section">
    <div className="cy-page-title"><div><Heading level={1}>{title}</Heading><p>{sectionDescription[section]||`Manage and review ${section.replaceAll("-"," ")} in the demo workspace.`}</p></div><Button onClick={()=>toast.success(`${title} action saved in demo mode`)}><Plus size={15}/> Add {section==="categories"?"category":"new"}</Button></div>
    {section==="analytics"&&<div className="cy-stats-grid"><Card className="cy-stat-card"><span>Total credit purchases</span><strong>2,500</strong><small>Credits purchased</small></Card><Card className="cy-stat-card"><span>Credit spending</span><strong>500</strong><small>Credits spent</small></Card><Card className="cy-stat-card"><span>Credit earnings</span><strong>1,850</strong><small>Credits earned</small></Card><Card className="cy-stat-card"><span>Settled withdrawals</span><strong>12</strong><small>Demo requests</small></Card></div>}
    <Card className="cy-table-card">
      <div className="cy-toolbar"><label className="cy-search"><Search size={16}/><input aria-label={`Search ${title}`} value={query} onChange={e=>setQuery(e.target.value)} placeholder={`Search ${title.toLowerCase()}...`}/></label><Button variant="secondary" onClick={()=>toast.info("Date filter opened")}><Filter size={15}/> Date range</Button><Button variant="secondary" onClick={()=>setSortAsc(!sortAsc)}>Sort {sortAsc?"A–Z":"Z–A"} <ChevronDown size={14}/></Button></div>
      <div className="cy-tabs">{tabs.map(value=><button key={value} className={selectedTab===value?"is-active":""} onClick={()=>setSelectedTab(value)}>{value}</button>)}</div>
      <div className="cy-table-scroll"><table className="cy-table"><thead><tr><th>Name / reference</th><th>Owner</th><th>Updated</th><th>Status</th><th>Credits</th><th>Actions</th></tr></thead><tbody>{rows.map(row=><tr key={row.id}><td><b>{row.name}</b><small className="cy-table-sub">ID · {row.id}</small></td><td>{row.owner}</td><td>{row.date}</td><td><Badge tone={row.status==="Active"||row.status==="Completed"?"green":row.status==="Review"?"blue":"yellow"}>{row.status}</Badge></td><td>{row.value.toLocaleString()}</td><td><div className="cy-inline-actions"><button className="cy-icon-button" title="View details" onClick={()=>setSelected(row.id)}><Eye size={15}/></button><button className="cy-icon-button" title="More actions" onClick={()=>setConfirm(true)}><ChevronDown size={15}/></button></div></td></tr>)}</tbody></table></div>
      {rows.length===0&&<EmptyState title="No results found" body="Try another search or status filter."/>}
      <div className="cy-pagination"><span>Showing {rows.length} of {labels.length} records</span><div><Button variant="secondary" disabled>Previous</Button><Button variant="secondary" disabled>Next</Button></div></div>
    </Card>
    <Modal open={Boolean(selected)} title="Record details" onClose={()=>setSelected(null)}><div className="cy-detail-content"><Badge>Demo record</Badge><Heading level={2}>{rows.find(row=>row.id===selected)?.name}</Heading><p>Record details, account activity, and permitted administrative actions appear here.</p><div className="cy-detail-stats"><div><small>Status</small><b>{rows.find(row=>row.id===selected)?.status}</b></div><div><small>Credits</small><b>{rows.find(row=>row.id===selected)?.value} credits</b></div></div><Button variant="secondary" onClick={()=>setSelected(null)}>Close</Button></div></Modal>
    <Modal open={confirm} title="Confirm demo action" onClose={()=>setConfirm(false)}><p>This simulated administrative action will be recorded in the demo interface. Continue?</p><div className="cy-form-actions"><Button variant="secondary" onClick={()=>setConfirm(false)}>Cancel</Button><Button onClick={()=>{setConfirm(false);toast.success("Demo action recorded")}}>Confirm action</Button></div></Modal>
  </section>;
}

function ContractsPanel({projects}:{projects:Project[]}){
  const state=useAppStore();
  return <section className="cy-section"><div className="cy-page-title"><div><Heading level={1}>Contracts &amp; workspace</Heading><p>Monitor active project work and reserved credits.</p></div><Badge>{state.contracts.length} contracts</Badge></div>
    <div className="cy-contract-grid">{state.contracts.map(contract=>{const project=projects.find(item=>item.id===contract.projectId);return <Card className="cy-contract-card" key={contract.id}><div className="cy-project-top"><Badge tone={contract.status==="ACTIVE"?"green":"blue"}>{contract.status}</Badge><span>Contract {contract.id}</span></div><Heading level={2}>{project?.title||"Project workspace"}</Heading><div className="cy-contract-info"><div><small>Reserved credits</small><b>{contract.reservedCredits.toLocaleString()}</b></div><div><small>Freelancer</small><b>Maya Chen</b></div><div><small>Deadline</small><b>{project?.deadline||"To be confirmed"}</b></div></div><div className="cy-progress-track"><span style={{width:"62%"}}/></div><div className="cy-inline-actions"><Button variant="secondary" onClick={()=>toast.info("Milestone details opened")}>View milestones</Button><Button onClick={()=>toast.success("Demo deliverable submitted")}>Submit deliverable</Button></div></Card>})}</div>
  </section>;
}

function PortfolioPanel(){
  return <section className="cy-section"><div className="cy-page-title"><div><Heading level={1}>My portfolio</Heading><p>Showcase selected work, skills, and outcomes.</p></div><Button onClick={()=>toast.success("Portfolio project added")}><Plus size={15}/> Add project</Button></div><div className="cy-project-grid">{["Supplier portal redesign","Climate brand identity","Analytics experience"].map((name,index)=><Card className="cy-portfolio-item" key={name}><div className={`cy-portfolio-art art-${index+1}`}/><div className="cy-portfolio-copy"><span className="cy-eyebrow">FEATURED WORK · 2026</span><Heading level={2}>{name}</Heading><p>Selected project work demonstrating thoughtful collaboration and polished delivery.</p><Button variant="secondary" onClick={()=>toast.info(`${name} portfolio item selected`)}>Edit project</Button></div></Card>)}</div></section>;
}

function EmptyState({title,body}:{title:string;body:string}){
  return <div className="cy-empty"><span><FolderKanban size={20}/></span><Heading level={3}>{title}</Heading><p>{body}</p></div>;
}
