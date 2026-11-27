const monthFormatter = new Intl.DateTimeFormat("pt-BR", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "2024-03" -> "mar. de 2024"; "2024" -> "2024" */
export function formatDate(value: string): string {
  if (/^\d{4}$/.test(value)) return value;
  const [year, month] = value.split("-").map(Number);
  return monthFormatter.format(new Date(Date.UTC(year, month - 1, 1)));
}

export function formatPeriod(start: string, end?: string): string {
  return `${formatDate(start)} — ${end ? formatDate(end) : "Atual"}`;
}
