// "use client";
// import { useEffect, useState, useTransition, type ReactNode } from "react";
// import { motion } from "motion/react";
// import { toast } from "sonner";
// import { HugeiconsIcon } from "@hugeicons/react";
// import { WhatsappIcon, Tick02Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons"; // verify names after install
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { Badge } from "@/components/ui/badge";
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
// import { site, plans, niches } from "@/config/site";
// import { useLang } from "@/lib/i18n";
// import { display, bnFont } from "@/lib/fonts";
// import { sendLead } from "@/app/actions";

// const wa = (text: string) => `https://wa.me/${site.wa}?text=${encodeURIComponent(text)}`;

// const Reveal = ({ children, className }: { children: ReactNode; className?: string }) => (
//     <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6 }}>{children}</motion.div>
// );

// function Helix() {
//     const [p, setP] = useState(0);
//     useEffect(() => { const id = setInterval(() => setP((v) => v + 0.08), 50); return () => clearInterval(id); }, []);
//     return (
//         <svg viewBox="0 0 120 280" className="h-72 w-auto" aria-hidden>
//             {Array.from({ length: 14 }, (_, i) => {
//                 const y = 10 + i * 19, a = Math.sin(p + i * 0.6) * 40;
//                 return (<g key={i}><line x1={60 - a} y1={y} x2={60 + a} y2={y} stroke="#34d39955" strokeWidth="2" />
//                     <circle cx={60 - a} cy={y} r="4" fill="#34d399" /><circle cx={60 + a} cy={y} r="4" fill="#e6c88a" /></g>);
//             })}
//         </svg>
//     );
// }

// function Demo() {
//     const [n, setN] = useState(0);
//     const [k, setK] = useState(0);
//     const chat = niches[n].chat;
//     useEffect(() => {
//         setK(0);
//         const id = setInterval(() => setK((v) => (v < chat.length ? v + 1 : v)), 1400);
//         return () => clearInterval(id);
//     }, [n, chat.length]);
//     return (
//         <div className="border border-white/15 bg-white/[0.06] backdrop-blur-xl shadow-[0_8px_40px_rgba(0,0,0,.45)] w-full max-w-sm rounded-3xl p-4">
//             <div className="mb-3 flex flex-wrap gap-1.5">
//                 {niches.map((x, i) => (
//                     <button key={x.id} onClick={() => setN(i)}
//                         className={`rounded-full px-3 py-1 text-xs transition ${i === n ? "bg-emerald-400 text-black" : "bg-secondary text-muted-foreground"}`}>{x.label}</button>
//                 ))}
//             </div>
//             <div className="flex min-h-64 flex-col gap-2">
//                 {chat.slice(0, k).map(([who, text], i) => (
//                     <motion.div key={`${n}-${i}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
//                         className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${who === "u" ? "self-end bg-secondary" : "self-start bg-emerald-400/15 text-emerald-300"}`}>{text}</motion.div>
//                 ))}
//             </div>
//         </div>
//     );
// }

// function ContactForm() {
//     const { t } = useLang();
//     const [pending, start] = useTransition();
//     return (
//         <form className="border border-white/15 bg-white/[0.06] backdrop-blur-xl shadow-[0_8px_40px_rgba(0,0,0,.45)] mx-auto grid max-w-xl gap-3 rounded-3xl p-6"
//             action={(fd) => start(async () => { const r = await sendLead(fd); if (r.ok) toast.success(t("sent")); else toast.error(t("fail")); })}>
//             <input name="company_site" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
//             <Input name="name" required placeholder={t("name")} />
//             <Input name="phone" required placeholder={t("phone")} />
//             <Input name="business" placeholder={t("biz")} />
//             <Textarea name="message" placeholder={t("msg")} rows={3} />
//             <Button type="submit" disabled={pending}>{t("send")}</Button>
//         </form>
//     );
// }

// const tone: Record<string, string> = {
//     starter: "border-white/15 bg-white/[0.05]",
//     standard: "border-emerald-400/70 bg-gradient-to-b from-emerald-400/20 to-emerald-400/[0.03] shadow-[0_0_60px_-10px_rgba(52,211,153,.45)] md:-translate-y-3",
//     pro: "border-amber-200/40 bg-gradient-to-b from-amber-200/15 to-amber-200/[0.02]",
// };

// const faqs = [
//     ["How fast can we go live?", "Usually 3–5 business days after we get your business info. WhatsApp Business approval by Meta can add time we don't control; we'll tell you upfront."],
//     ["What if the AI doesn't know an answer?", "It says so and hands the chat to your team instead of guessing. We review conversations and improve it each month."],
//     ["Is there a setup fee?", "Yes, a one-time setup fee covers building and training your agent. It's confirmed on your free demo call. The monthly fee covers hosting, maintenance and support."],
//     ["Do I need technical skills?", "No. You share your products, prices and FAQs; we build, connect and maintain everything."],
// ];

// export default function Landing() {
//     const { lang, setLang, t } = useLang();
//     const g = site.guarantee;
//     return (
//         <main className={`${display.variable} ${bnFont.variable} relative overflow-hidden bg-[#040807] text-[#eef5f1]`}>
//             <div className="pointer-events-none absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-emerald-400/25 blur-[110px]" />
//             <div className="pointer-events-none absolute -right-40 top-1/3 h-[30rem] w-[30rem] rounded-full bg-[#e6c88a]/15 blur-[120px]" />
//             <div className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] [background-size:48px_48px]" />

//             <header className="sticky top-0 z-30 px-3 pt-3">
//                 <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/15 bg-[#07100d]/70 px-4 py-2 shadow-[0_8px_40px_rgba(0,0,0,.5)] backdrop-blur-xl">
//                     <a href="#" className="flex items-center gap-2">
//                         <svg viewBox="0 0 24 24" className="size-7" aria-hidden>
//                             <path d="M6 2c0 6 12 6 12 10S6 16 6 22M18 2c0 6-12 6-12 10s12 4 12 10" fill="none" stroke="#34d399" strokeWidth="1.8" strokeLinecap="round" />
//                             <path d="M8 7h8M7 12h10M8 17h8" stroke="#e6c88a" strokeWidth="1.4" strokeLinecap="round" />
//                         </svg>
//                         <span className="[font-family:var(--font-display),var(--font-bn),serif] text-2xl font-semibold tracking-tight">Infer<span className="text-emerald-300">Helix</span></span>
//                     </a>
//                     <div className="flex items-center gap-1 text-sm text-white/70">
//                         {([["#demo", "demo"], ["#pricing", "pricing"], ["#faq", "faq"]] as const).map(([h, k]) => (
//                             <a key={k} href={h} className="hidden rounded-full px-3 py-1.5 transition hover:bg-white/10 hover:text-white sm:block">{t(k)}</a>
//                         ))}
//                         <button onClick={() => setLang(lang === "en" ? "bn" : "en")} className="ml-1 rounded-full border border-white/20 px-3 py-1.5 transition hover:bg-white/10">{lang === "en" ? "বাংলা" : "EN"}</button>
//                         <Button asChild size="sm" className="ml-1 bg-emerald-400 text-black hover:bg-emerald-300"><a href="#contact">{t("contact")}</a></Button>
//                     </div>
//                 </nav>
//             </header>

//             <section id="demo" className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
//                 <Reveal>
//                     <h1 className="[font-family:var(--font-display),var(--font-bn),serif] text-4xl font-semibold leading-[1.05] sm:text-5xl md:text-6xl">
//                         {t("h1")}<br /><span className="bg-gradient-to-r from-emerald-300 to-[#e6c88a] bg-clip-text text-transparent">{t("h2")}</span>
//                     </h1>
//                     <p className="mt-5 max-w-lg text-muted-foreground">{t("sub")}</p>
//                     <div className="mt-7 flex flex-wrap gap-3">
//                         <Button asChild size="lg" className="bg-emerald-400 text-black hover:bg-emerald-300"><a href={wa("Hi InferHelix, I'd like a demo.")}><HugeiconsIcon icon={WhatsappIcon} />{t("cta")}</a></Button>
//                         <Button asChild size="lg" variant="outline" className="border-white/25 bg-transparent hover:bg-white/10"><a href="#contact">{t("contact")}<HugeiconsIcon icon={ArrowRight01Icon} /></a></Button>
//                     </div>
//                 </Reveal>
//                 <div className="flex items-center justify-center gap-6"><div className="hidden sm:block"><Helix /></div><Demo /></div>
//             </section>

//             <section id="pricing" className="relative mx-auto max-w-6xl px-5 py-16">
//                 <Reveal><h2 className="[font-family:var(--font-display),var(--font-bn),serif] text-4xl font-semibold">{t("pricing")}</h2>
//                     <p className="mt-2 text-muted-foreground">Flat monthly fee. {site.setupFee ? `One-time setup ৳${site.setupFee.toLocaleString()}.` : "One-time setup fee quoted on your free demo call."}</p></Reveal>
//                 <div className="mt-8 grid gap-5 md:grid-cols-3">
//                     {plans.map((p) => (
//                         <Reveal key={p.id}>
//                             <div className={`h-full rounded-3xl border p-6 backdrop-blur-xl transition hover:border-emerald-300 ${tone[p.id]}`}>
//                                 <div className="flex items-center justify-between"><h3 className="text-lg font-semibold">{p.name}</h3>{p.popular && <Badge className="bg-emerald-400 text-black">Most popular</Badge>}</div>
//                                 <p className="mt-4 font-mono text-4xl font-bold">{p.price ? `৳${p.price.toLocaleString()}` : t("custom")}<span className="text-sm font-normal text-muted-foreground">{p.price ? t("perMonth") : ""}</span></p>
//                                 <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
//                                 <ul className="mt-5 grid gap-2 text-sm">{p.features.map((f) => (
//                                     <li key={f} className="flex gap-2"><HugeiconsIcon icon={Tick02Icon} className="mt-0.5 size-4 shrink-0 text-emerald-300" />{f}</li>))}</ul>
//                                 <Button asChild className={`mt-6 w-full ${p.popular ? "bg-emerald-400 text-black hover:bg-emerald-300" : "border-white/25 bg-transparent hover:bg-white/10"}`} variant={p.popular ? "default" : "outline"}><a href="#contact">{t("contact")}</a></Button>
//                             </div>
//                         </Reveal>
//                     ))}
//                 </div>
//                 <Reveal className="border border-white/15 bg-white/[0.06] backdrop-blur-xl shadow-[0_8px_40px_rgba(0,0,0,.45)] mt-8 rounded-3xl p-6 text-center">
//                     <h3 className="[font-family:var(--font-display),var(--font-bn),serif] text-2xl font-semibold">{g.days}-day result guarantee</h3>
//                     <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground">If your AI agent doesn&apos;t handle at least {g.minConversations} real customer conversations in your first {g.days} days, your second month is free.</p>
//                 </Reveal>
//             </section>

//             <section id="faq" className="relative mx-auto max-w-3xl px-5 py-16">
//                 <Reveal><h2 className="[font-family:var(--font-display),var(--font-bn),serif] mb-6 text-4xl font-semibold">{t("faq")}</h2>
//                     <Accordion type="single" collapsible>{faqs.map(([q, a]) => (
//                         <AccordionItem key={q} value={q}><AccordionTrigger>{q}</AccordionTrigger><AccordionContent>{a}</AccordionContent></AccordionItem>))}</Accordion></Reveal>
//             </section>

//             <section id="contact" className="relative px-5 py-16">
//                 <Reveal><h2 className="[font-family:var(--font-display),var(--font-bn),serif] mb-6 text-center text-4xl font-semibold">{t("contact")}</h2></Reveal>
//                 <ContactForm />
//             </section>

//             <footer className="border-t border-border/60 px-5 py-8 text-center text-sm text-muted-foreground">
//                 © {site.name} · Dhaka, Bangladesh · <a href={`mailto:${site.email}`}>{site.email}</a>
//             </footer>

//             <a href={wa("Hi InferHelix!")} aria-label="WhatsApp" className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-emerald-400 text-black shadow-lg shadow-emerald-400/30">
//                 <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/40" /><HugeiconsIcon icon={WhatsappIcon} className="relative size-7" />
//             </a>
//         </main>
//     );
// }

"use client";
import { useEffect, useState, useTransition } from "react";
import { createPortal } from "react-dom";
import { toast } from "sonner";
import { markup } from "./ifx-markup";
import { sendLead } from "@/app/actions";

const box: React.CSSProperties = { width: "100%", padding: "14px 16px", borderRadius: 12, border: "1px solid var(--glass-border)", background: "var(--panel-bg)", color: "var(--text-main)", font: "inherit", marginBottom: 12 };
const txt = {
    en: { name: "Your name", phone: "Phone / WhatsApp", biz: "Business type", msg: "What should the AI help with?", send: "Request free demo", ok: "Thanks! We'll contact you soon.", fail: "Something went wrong. Please use WhatsApp." },
    bn: { name: "আপনার নাম", phone: "ফোন / হোয়াটসঅ্যাপ", biz: "ব্যবসার ধরন", msg: "AI কীভাবে সাহায্য করবে?", send: "ফ্রি ডেমো চাই", ok: "ধন্যবাদ! শীঘ্রই যোগাযোগ করব।", fail: "সমস্যা হয়েছে। হোয়াটসঅ্যাপ করুন।" },
};

function LeadForm({ bn }: { bn: boolean }) {
    const [pending, start] = useTransition();
    const L = bn ? txt.bn : txt.en;
    return (
        <form onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const fd = new FormData(form);
            start(async () => {
                const r = await sendLead(fd);
                if (r.ok) { toast.success(L.ok); form.reset(); } else toast.error(L.fail);
            });
        }}>
            <input name="company_site" tabIndex={-1} autoComplete="off" style={{ display: "none" }} aria-hidden />
            <input name="name" required placeholder={L.name} style={box} />
            <input name="phone" required placeholder={L.phone} style={box} />
            <input name="business" placeholder={L.biz} style={box} />
            <textarea name="message" rows={3} placeholder={L.msg} style={box} />
            <button type="submit" disabled={pending} className="cta-btn" style={{ width: "100%", border: 0, cursor: "pointer", justifyContent: "center" }}>{L.send}</button>
        </form>
    );
}

export default function Landing() {
    const [slot, setSlot] = useState<HTMLElement | null>(null);
    const [bn, setBn] = useState(false);

    useEffect(() => {
        setSlot(document.getElementById("lead-form-slot"));
        const cleanups: Array<() => void> = [];

        // 1. Scroll reveal
        const io = new IntersectionObserver((entries, o) => entries.forEach((en) => {
            if (en.isIntersecting) { en.target.classList.add("active"); o.unobserve(en.target); }
        }), { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });
        document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
        cleanups.push(() => io.disconnect());

        // 2. Mouse parallax
        const orbs = [".orb-1", ".orb-2", ".orb-3"].map((s) => document.querySelector<HTMLElement>(s));
        const move = (e: MouseEvent) => {
            const x = (window.innerWidth / 2 - e.clientX) / 50, y = (window.innerHeight / 2 - e.clientY) / 50;
            if (orbs[0]) orbs[0].style.transform = `translate(${x}px, ${y}px)`;
            if (orbs[1]) orbs[1].style.transform = `translate(${-x}px, ${-y}px)`;
            if (orbs[2]) orbs[2].style.transform = `translate(${x}px, ${-y}px)`;
        };
        document.addEventListener("mousemove", move);
        cleanups.push(() => document.removeEventListener("mousemove", move));

        // 3. 3D tilt
        document.querySelectorAll<HTMLElement>(".tilt-card").forEach((card) => {
            const mm = (e: MouseEvent) => {
                const r = card.getBoundingClientRect();
                const rx = ((e.clientY - r.top - r.height / 2) / (r.height / 2)) * -10;
                const ry = ((e.clientX - r.left - r.width / 2) / (r.width / 2)) * 10;
                card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02, 1.02, 1.02)`;
            };
            const ml = () => { card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"; };
            card.addEventListener("mousemove", mm); card.addEventListener("mouseleave", ml);
            cleanups.push(() => { card.removeEventListener("mousemove", mm); card.removeEventListener("mouseleave", ml); });
        });

        // 4. Language toggle (his original logic)
        const btn = document.getElementById("lang-toggle");
        const label = document.getElementById("lang-text");
        let lang: "en" | "bn" = document.body.classList.contains("lang-bn") ? "bn" : "en";
        const toggle = () => {
            lang = lang === "en" ? "bn" : "en";
            document.body.classList.toggle("lang-bn", lang === "bn");
            if (label) label.textContent = lang === "en" ? "বাংলা" : "English";
            document.querySelectorAll("[data-en]").forEach((el) => {
                const t = el.getAttribute(`data-${lang}`) ?? "";
                if (el.tagName === "SPAN" && el.closest("h1")) el.innerHTML = t; else el.textContent = t;
            });
            setBn(lang === "bn");
        };
        btn?.addEventListener("click", toggle);
        cleanups.push(() => btn?.removeEventListener("click", toggle));

        return () => cleanups.forEach((c) => c());
    }, []);

    return (
        <>
            <div dangerouslySetInnerHTML={{ __html: markup }} />
            {slot && createPortal(<LeadForm bn={bn} />, slot)}
        </>
    );
}