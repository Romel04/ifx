"use client";
import { createContext, useContext, useState, type ReactNode } from "react";

const en = {
    demo: "Live demo", pricing: "Pricing", faq: "FAQ", cta: "Chat on WhatsApp",
    h1: "Your customers message at 2 AM.", h2: "Your AI answers.",
    sub: "InferHelix builds and runs AI agents that reply to your customers on WhatsApp, Messenger and your website, and hand over to your team when needed.",
    contact: "Get a free demo", name: "Your name", phone: "Phone / WhatsApp", biz: "Business type",
    msg: "What should the AI help with?", send: "Request demo", sent: "Thanks! We'll contact you soon.",
    fail: "Something went wrong. Please use WhatsApp.", perMonth: "/month", custom: "Custom",
};
const bn: Partial<typeof en> = {
    demo: "লাইভ ডেমো", pricing: "প্রাইসিং", faq: "প্রশ্নোত্তর", cta: "হোয়াটসঅ্যাপে কথা বলুন",
    h1: "রাত ২টায়ও কাস্টমার মেসেজ করে।", h2: "আপনার AI উত্তর দেয়।",
    sub: "InferHelix আপনার হোয়াটসঅ্যাপ, মেসেঞ্জার ও ওয়েবসাইটে কাস্টমারদের উত্তর দেওয়ার AI এজেন্ট তৈরি ও পরিচালনা করে।",
    contact: "ফ্রি ডেমো নিন", name: "আপনার নাম", phone: "ফোন / হোয়াটসঅ্যাপ", biz: "ব্যবসার ধরন",
    msg: "AI কীভাবে সাহায্য করবে?", send: "ডেমো চাই", sent: "ধন্যবাদ! শীঘ্রই যোগাযোগ করব।",
    fail: "সমস্যা হয়েছে। অনুগ্রহ করে হোয়াটসঅ্যাপ করুন।", perMonth: "/মাস", custom: "কাস্টম",
};
type Lang = "en" | "bn";
type Key = keyof typeof en;
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string }>(null!);

export function LangProvider({ children }: { children: ReactNode }) {
    const [lang, setLang] = useState<Lang>("en");
    const t = (k: Key) => (lang === "bn" && bn[k]) || en[k]; // falls back to English
    return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}
export const useLang = () => useContext(Ctx);