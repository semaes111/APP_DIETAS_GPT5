export type Recipe = { id: string; title: string; image_url?: string; tags?: string[]; gi?: number; };

export function MenuPicker({
  slot,
  dateISO,
  recipes,
  selectedId,
  onSelect
}: {
  slot: string;
  dateISO: string;
  recipes: Recipe[];
  selectedId?: string;
  onSelect: (recipeId: string) => void;
}) {
  return (
    <div className="rounded-xl border p-3">
      <h3 className="font-medium mb-2">Selecciona {slot}</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {recipes.map(r => (
          <button
            key={r.id}
            onClick={() => onSelect(r.id)}
            className={`rounded-lg p-2 border shadow-sm ${selectedId===r.id ? "ring-2 ring-emerald-500" : ""}`}
          >
            {r.image_url ? <img src={r.image_url} alt={r.title} className="rounded-md w-full h-28 object-cover" /> : null}
            <div className="mt-1 text-sm">{r.title}</div>
            <div className="text-xs opacity-70">{r.gi ? `IG ${r.gi}` : ""}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
