import React, { useEffect, useMemo, useState } from "react";
import { CheckCircle2, ChevronLeft, CircleAlert, ClipboardList, LogOut, RefreshCw, Search, ShieldCheck, Users } from "lucide-react";
import { isSupabaseConfigured, supabase } from "../lib/supabase";
import "./dashboard.css";

const statuses = ["new", "contacted", "qualified", "paid", "in_progress", "completed", "lost"];
const paymentStatuses = ["unpaid", "pending", "paid", "refunded", "failed"];
const label = (value) => value.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

function Login({ onSession }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [state, setState] = useState("idle");
  const [message, setMessage] = useState("");
  async function submit(event) {
    event.preventDefault();
    setState("loading"); setMessage("");
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) { setState("idle"); setMessage(error.message); return; }
    onSession(data.session);
  }
  return <main className="admin-login"><a className="admin-back" href="/"><ChevronLeft size={18} />Back to JobSecure</a><section className="login-card"><div className="admin-mark"><ShieldCheck size={26} /></div><p className="admin-kicker">JOBSECURE ADMIN</p><h1>Welcome back</h1><p>Sign in to manage career-support enquiries.</p><form onSubmit={submit}><label>Email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" /></label><label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required autoComplete="current-password" /></label><button disabled={state === "loading"} className="admin-primary">{state === "loading" ? "Signing in…" : "Sign in securely"}</button>{message && <p className="admin-error"><CircleAlert size={16} />{message}</p>}</form></section></main>;
}

export default function AdminDashboard() {
  const [session, setSession] = useState(null);
  const [leads, setLeads] = useState([]);
  const [selected, setSelected] = useState(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setLoading(false); });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => setSession(nextSession));
    return () => listener.subscription.unsubscribe();
  }, []);

  async function loadLeads() {
    setLoading(true); setError("");
    const { data, error: queryError } = await supabase.from("leads").select("*").order("created_at", { ascending: false });
    if (queryError) setError(queryError.message); else { setLeads(data || []); setSelected((current) => current ? (data || []).find((lead) => lead.id === current.id) || null : null); }
    setLoading(false);
  }
  useEffect(() => { if (session) loadLeads(); }, [session]);

  const filtered = useMemo(() => leads.filter((lead) => {
    const matchesStatus = statusFilter === "all" || lead.status === statusFilter;
    const query = search.trim().toLowerCase();
    const matchesSearch = !query || [lead.full_name, lead.email, lead.phone, lead.selected_package].some((value) => value?.toLowerCase().includes(query));
    return matchesStatus && matchesSearch;
  }), [leads, search, statusFilter]);
  const count = (status) => leads.filter((lead) => lead.status === status).length;

  async function saveLead(event) {
    event.preventDefault();
    if (!selected) return;
    setSaving(true); setError("");
    const form = new FormData(event.currentTarget);
    const updates = { status: form.get("status"), payment_status: form.get("payment_status"), notes: form.get("notes")?.trim() || null };
    if (updates.status === "contacted" && selected.status !== "contacted") updates.last_contacted_at = new Date().toISOString();
    const { data, error: updateError } = await supabase.from("leads").update(updates).eq("id", selected.id).select().single();
    if (updateError) setError(updateError.message); else { setLeads((items) => items.map((lead) => lead.id === data.id ? data : lead)); setSelected(data); }
    setSaving(false);
  }
  if (!isSupabaseConfigured) return <main className="admin-login"><a className="admin-back" href="/"><ChevronLeft size={18} />Back to JobSecure</a><section className="login-card configuration"><div className="admin-mark"><ShieldCheck size={26} /></div><p className="admin-kicker">ONE-TIME SETUP</p><h1>Connect Supabase</h1><p>Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to your local <code>.env</code>, then restart the website. The server also needs the service-role key to save enquiries.</p><p className="admin-note">The exact setup is in <code>SUPABASE_SETUP.md</code>. Never place the service-role key in a VITE variable.</p></section></main>;
  if (!session) return <Login onSession={setSession} />;
  return <main className="admin-shell"><header className="admin-header"><a className="admin-brand" href="/"><span>J</span>JobSecure <small>Admin</small></a><div><span className="admin-user">{session.user.email}</span><button onClick={() => supabase.auth.signOut()} className="sign-out"><LogOut size={16} />Sign out</button></div></header><div className="admin-content"><section className="admin-title"><div><p className="admin-kicker">CAREER SUPPORT PIPELINE</p><h1>Enquiry dashboard</h1><p>Keep every prospective learner moving toward the right next step.</p></div><button className="refresh" onClick={loadLeads} disabled={loading}><RefreshCw size={17} />Refresh</button></section><section className="stat-grid"><article><Users /><div><span>Total enquiries</span><strong>{leads.length}</strong></div></article><article><ClipboardList /><div><span>New to review</span><strong>{count("new")}</strong></div></article><article><CheckCircle2 /><div><span>Qualified</span><strong>{count("qualified")}</strong></div></article><article><ShieldCheck /><div><span>Paid clients</span><strong>{leads.filter((lead) => lead.payment_status === "paid").length}</strong></div></article></section><section className="lead-workspace"><div className="lead-list"><div className="lead-tools"><div className="search-box"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name, email, phone" /></div><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option value="all">All statuses</option>{statuses.map((status) => <option key={status} value={status}>{label(status)}</option>)}</select></div>{error && <p className="admin-error"><CircleAlert size={16} />{error}</p>}{loading ? <p className="admin-empty">Loading enquiries…</p> : filtered.length === 0 ? <p className="admin-empty">No enquiries match this view yet.</p> : <div className="lead-table">{filtered.map((lead) => <button type="button" onClick={() => setSelected(lead)} className={"lead-row " + (selected?.id === lead.id ? "selected" : "")} key={lead.id}><span className="lead-avatar">{lead.full_name.slice(0, 1).toUpperCase()}</span><span className="lead-summary"><strong>{lead.full_name}</strong><small>{lead.selected_package || "Package undecided"} · {new Date(lead.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</small></span><span className={"status status-" + lead.status}>{label(lead.status)}</span></button>)}</div>}</div><aside className="lead-detail">{selected ? <><div className="detail-head"><div><p className="admin-kicker">ENQUIRY DETAILS</p><h2>{selected.full_name}</h2></div><span className={"status status-" + selected.status}>{label(selected.status)}</span></div><div className="contact-data"><a href={`mailto:${selected.email}`}>{selected.email}</a><a href={`https://wa.me/${selected.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">{selected.phone}</a><p>Interested in: <strong>{selected.selected_package || "Not chosen yet"}</strong></p><p>Received: <strong>{new Date(selected.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</strong></p></div><form onSubmit={saveLead}><label>Status<select name="status" defaultValue={selected.status}>{statuses.map((status) => <option key={status}>{status}</option>)}</select></label><label>Payment<select name="payment_status" defaultValue={selected.payment_status}>{paymentStatuses.map((status) => <option key={status}>{status}</option>)}</select></label><label>Private notes<textarea name="notes" defaultValue={selected.notes || ""} placeholder="Follow-up details, package discussion, next action…" /></label><button className="admin-primary" disabled={saving}>{saving ? "Saving…" : "Save changes"}</button></form></> : <div className="detail-placeholder"><ClipboardList size={30} /><h2>Select an enquiry</h2><p>Choose a person from the list to view their contact details and follow-up notes.</p></div>}</aside></section></div></main>;
}
