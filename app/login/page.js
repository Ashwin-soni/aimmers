"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Eye, EyeOff, GraduationCap, ShieldCheck } from "lucide-react";
import { useDemo } from "@/components/dashboard/DemoProvider";
import { Logo } from "@/components/Navbar";
import { Atom, Cradle } from "@/components/Physics";

export default function LoginPage() {
  const { login, session, ready } = useDemo();
  const router = useRouter();
  const [id, setId] = useState(""); const [pw, setPw] = useState(""); const [show, setShow] = useState(false); const [err, setErr] = useState("");

  useEffect(() => { if (ready && session) router.replace(session.role === "admin" ? "/admin" : "/student"); }, [ready, session, router]);

  const submit = (e) => {
    e.preventDefault();
    const r = login(id, pw);
    if (!r.ok) setErr(r.error);
  };
  const fill = (a, b) => { setId(a); setPw(b); setErr(""); };

  return (
    <main className="grid min-h-[calc(100vh-64px)] lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-ink via-brand-dark to-brand p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <Logo light />
        <div>
          <h1 className="text-5xl font-extrabold leading-tight">Your attendance, homework and rank. One login.</h1>
          <p className="mt-4 max-w-md text-white/70">Students see only their own records. Admin updates them every day and every week.</p>
        </div>
        <Atom className="absolute -right-10 top-10 h-72 w-72 text-white/30" />
        <Cradle className="text-sun" />
      </div>

      <div className="flex items-center justify-center px-4 py-12">
        <motion.form onSubmit={submit} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md rounded-3xl border border-ink/5 bg-white p-7 shadow-xl sm:p-9">
          <h2 className="text-3xl font-extrabold">Login</h2>
          <p className="mt-1 text-sm text-ink/55">Use the ID and password given by the institute.</p>
          <label className="mt-6 block text-sm font-semibold" htmlFor="uid">Student ID or admin</label>
          <input id="uid" value={id} onChange={(e) => { setId(e.target.value); setErr(""); }} autoComplete="username" className="mt-1.5 w-full rounded-xl border border-ink/15 px-4 py-3 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10" placeholder="AIM001" />
          <label className="mt-4 block text-sm font-semibold" htmlFor="pw">Password</label>
          <div className="relative mt-1.5">
            <input id="pw" type={show ? "text" : "password"} value={pw} onChange={(e) => { setPw(e.target.value); setErr(""); }} autoComplete="current-password" className="w-full rounded-xl border border-ink/15 px-4 py-3 pr-12 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10" />
            <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/50">{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
          </div>
          {err && <motion.p initial={{ x: -8 }} animate={{ x: 0 }} role="alert" className="mt-3 rounded-xl bg-rose-50 px-4 py-2.5 text-sm font-medium text-rose-700">{err}</motion.p>}
          <button className="mt-6 w-full rounded-full bg-brand py-3.5 font-bold text-white shadow-lg shadow-brand/30 transition-all hover:-translate-y-0.5 hover:bg-brand-dark">Login</button>

          <div className="mt-7 rounded-2xl bg-mist p-4 text-sm">
            <p className="font-semibold">Demo accounts (tap to fill)</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={() => fill("AIM001", "pass1")} className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 font-semibold shadow-sm hover:text-brand"><GraduationCap size={15} /> Student AIM001</button>
              <button type="button" onClick={() => fill("admin", "admin123")} className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 font-semibold shadow-sm hover:text-brand"><ShieldCheck size={15} /> Admin</button>
            </div>
          </div>
        </motion.form>
      </div>
    </main>
  );
}
