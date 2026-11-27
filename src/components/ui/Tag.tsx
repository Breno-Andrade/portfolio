export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <li className="border border-border px-2.5 py-1 font-mono text-[0.8rem] font-medium tracking-wide text-foreground">
      {children}
    </li>
  );
}
