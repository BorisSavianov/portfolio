"use client";
import dynamic from "next/dynamic";
import { useMind } from "./store";

const Real = dynamic(() => import("./Ending").then((m) => m.Ending), { ssr: false });
/** The ending is fetched once a project has been opened, so it never slows the first page. */
export function Ending(props: React.ComponentProps<typeof Real>) { return useMind().opened ? <Real {...props} /> : null; }
