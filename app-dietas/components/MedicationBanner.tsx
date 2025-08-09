export type Med = { id: string; drug_name: string; dose: string; frequency: string; nextDoseISO?: string; };
export function MedicationBanner({ meds }: { meds: Med[] }) {
  if (!meds.length) return null;
  return (
    <div className="rounded-xl p-4 bg-indigo-50 border border-indigo-200">
      <h4 className="font-semibold mb-2">Medicación activa</h4>
      <ul className="space-y-1 text-sm">
        {meds.map(m => (
          <li key={m.id}>
            <span className="font-medium">{m.drug_name}</span> — {m.dose} · {m.frequency}
            {m.nextDoseISO ? <em className="ml-2 opacity-70">Próxima: {new Date(m.nextDoseISO).toLocaleString()}</em> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
