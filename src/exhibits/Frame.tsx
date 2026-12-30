type Note = { title: string; text: string };

/** An exhibit between two notes. Notes sit beside the object on wide screens and follow it elsewhere. */
export function Frame({ a, b, actions, says, children }: { a: Note; b: Note; actions?: React.ReactNode; says?: string; children: React.ReactNode }) {
  const note = (n: Note) => <><h2 className="text-[32px]">{n.title}</h2><p className="mt-1.5">{n.text}</p></>;
  return (
    <div className="grid gap-x-7 gap-y-5 wide:grid-cols-[minmax(150px,1fr)_minmax(0,35rem)_minmax(150px,1fr)]">
      <div className="max-wide:order-2">{note(a)}
        {actions && <div className="mt-4 flex flex-wrap gap-2.5">{actions}</div>}
        <p role="status" className="mt-4 font-semibold max-wide:empty:mt-0 wide:min-h-[4.5em]">{says}</p>
      </div>
      <div className="min-w-0 max-wide:order-1">{children}</div>
      <div className="max-wide:order-3">{note(b)}</div>
    </div>
  );
}
export function Act(p: React.ComponentProps<"button">) {
  return <button type="button" {...p} className="tap cursor-pointer border-2 border-current px-4 font-bold hover:bg-[var(--t)] hover:text-[var(--c)]" />;
}
