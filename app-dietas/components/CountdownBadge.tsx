export function CountdownBadge({ daysRemaining }: { daysRemaining: number | null }) {
  if (daysRemaining === null) return null;
  const severity = daysRemaining <= 3 ? "bg-rose-600" : daysRemaining <= 7 ? "bg-amber-600" : "bg-emerald-600";
  return (
    <span className={`inline-flex items-center text-white text-sm px-3 py-1 rounded-full ${severity}`}>
      {daysRemaining} día(s) de acceso
    </span>
  );
}
