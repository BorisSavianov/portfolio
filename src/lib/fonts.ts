import { Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";

export const body = Sofia_Sans({ subsets: ["latin", "cyrillic"], variable: "--face-body", display: "swap" });
export const poster = Sofia_Sans_Extra_Condensed({ subsets: ["latin", "cyrillic"], weight: "900", variable: "--face-poster", display: "swap" });
