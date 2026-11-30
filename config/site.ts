// Everything the friend may want to change lives here.
export const site = {
    name: "InferHelix",
    email: "inferhelix@gmail.com",
    wa: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "8801610681964",
    setupFee: null as number | null, // TODO: set amount (BDT). null = "quoted on demo call"
    guarantee: { days: 30, minConversations: 100 }, // TODO: confirm with founder
};

export const plans = [
    {
        id: "starter", name: "Starter", price: 5000, popular: false, desc: "For small shops starting out.",
        features: ["1 AI agent (WhatsApp or Messenger)", "Up to 1,000 conversations / month", "Lead capture + simple CRM sheet", "Monthly report"]
    },
    {
        id: "standard", name: "Standard", price: 8333, popular: true, desc: "Our main plan for growing businesses.",
        features: ["WhatsApp + Messenger + Instagram", "Up to 5,000 conversations / month (fair use)", "Order & appointment capture", "Human handover", "Weekly report"]
    },
    {
        id: "pro", name: "Pro", price: null, popular: false, desc: "Custom workflows and voice.",
        features: ["Everything in Standard", "AI voice agent", "Custom integrations", "Dedicated account manager"]
    },
];

export const niches = [
    {
        id: "shop", label: "Online shops", chat: [
            ["u", "Is the black tote bag in stock?"], ["a", "Yes! ৳1,450. Want delivery inside Dhaka (৳60)?"],
            ["u", "Yes, send to Mirpur"], ["a", "Done ✅ Order #1042 noted. A teammate will confirm shortly."]]
    },
    {
        id: "clinic", label: "Clinics", chat: [
            ["u", "Doctor available tomorrow evening?"], ["a", "Dr. Rahman: 6:00 PM or 7:30 PM. Which suits you?"],
            ["u", "6:00 PM"], ["a", "Booked ✅ We'll send a reminder tomorrow."]]
    },
    {
        id: "food", label: "Restaurants", chat: [
            ["u", "Do you have a table for 4 tonight?"], ["a", "Yes, 8:00 PM is open. Name and phone number?"],
            ["u", "Karim, 01700000000"], ["a", "Reserved ✅ See you at 8!"]]
    },
    {
        id: "edu", label: "Coaching", chat: [
            ["u", "SSC math batch fee?"], ["a", "৳2,500/month, 3 days a week. Want a free trial class?"],
            ["u", "Yes please"], ["a", "Great! Share your name and class and we'll book it."]]
    },
] as const;