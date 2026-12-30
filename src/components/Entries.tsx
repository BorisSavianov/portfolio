import type { Entry } from "@/content/types";

export function Entries({ items }: { items: Entry[] }) {
  return (
    <ul className="grid gap-6">
      {items.map((e) => (
        <li key={e.title}>
          <h3 className="text-[32px]">{e.href ? <a href={e.href}>{e.title}</a> : e.title}</h3>
          {e.meta && <p className="font-semibold">{e.meta}</p>}
          {e.text && <p>{e.text}</p>}
        </li>
      ))}
    </ul>
  );
}
