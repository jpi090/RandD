const STYLES: Record<string, string> = {
  planned: "bg-accent-yellow/20 text-[#8a660f]",
  ongoing: "bg-ink text-surface",
  completed: "bg-accent-green/15 text-accent-green",
  pending: "bg-accent-yellow/20 text-[#8a660f]",
  approved: "bg-accent-green/15 text-accent-green",
  rejected: "bg-accent-red/15 text-accent-red",
  paid: "bg-accent-green/15 text-accent-green",
  unpaid: "bg-accent-red/15 text-accent-red",
  school: "bg-ink text-surface",
  external: "bg-accent-yellow/20 text-[#8a660f]",
};

export default function Badge({ value }: { value: string }) {
  const style = STYLES[value] || "bg-surface-soft text-ink-soft";
  return <span className={`badge-pill ${style}`}>{value}</span>;
}
