import { Cormorant_Garamond, Hind_Siliguri } from "next/font/google";

export const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-display" });
export const bnFont = Hind_Siliguri({ subsets: ["bengali", "latin"], weight: ["400", "600"], variable: "--font-bn" });