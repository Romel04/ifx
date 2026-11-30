"use server";
import { z } from "zod";
import { Resend } from "resend";

const schema = z.object({
    name: z.string().trim().min(2).max(80),
    phone: z.string().trim().min(6).max(25),
    business: z.string().trim().max(120).optional(),
    message: z.string().trim().max(1000).optional(),
});

export async function sendLead(fd: FormData): Promise<{ ok: boolean }> {
    if (fd.get("company_site")) return { ok: true }; // honeypot: bots fill this
    const parsed = schema.safeParse(Object.fromEntries(fd));
    if (!parsed.success || !process.env.RESEND_API_KEY || !process.env.LEAD_TO_EMAIL) return { ok: false };
    const d = parsed.data;
    const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
        from: process.env.RESEND_FROM ?? "InferHelix <onboarding@resend.dev>",
        to: process.env.LEAD_TO_EMAIL,
        subject: `New lead: ${d.name}`,
        text: `Name: ${d.name}\nPhone: ${d.phone}\nBusiness: ${d.business ?? "-"}\n\n${d.message ?? ""}`,
    });
    return { ok: !error };
}