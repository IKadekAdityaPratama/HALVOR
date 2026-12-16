export default function NotesPyramid({ productNotes = [] }) {
  const layers = [
    { key: 'top', label: 'Top Notes', desc: 'Kesan pertama saat disemprotkan' },
    { key: 'middle', label: 'Middle Notes', desc: 'Karakter inti setelah 30 menit' },
    { key: 'base', label: 'Base Notes', desc: 'Aroma akhir yang bertahan lama' },
  ];

  return (
    <div className="border border-neutral-200 bg-[#FAF9F7] p-6 space-y-5">
      <div className="border-b border-neutral-200 pb-3">
        <p className="text-[10px] uppercase tracking-[0.22em] text-[#9A7B3E] font-semibold">
          Olfactory Profile
        </p>
        <h3 className="font-display text-2xl text-neutral-950 mt-0.5">Komposisi Notes Aroma</h3>
      </div>

      <div className="space-y-4">
        {layers.map((layer) => {
          const notes = productNotes.filter((pn) => pn.note_layer === layer.key);
          return (
            <div
              key={layer.key}
              className="grid grid-cols-1 sm:grid-cols-3 gap-2 pb-4 border-b border-neutral-200/70 last:border-b-0 last:pb-0"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-900">
                  {layer.label}
                </p>
                <p className="text-[11px] text-neutral-500 mt-0.5">{layer.desc}</p>
              </div>
              <div className="sm:col-span-2 flex flex-wrap gap-2 items-center">
                {notes.length > 0 ? (
                  notes.map((pn) => (
                    <span
                      key={pn.id}
                      className="px-3 py-1 text-xs border border-neutral-300 bg-white text-neutral-800"
                    >
                      {pn.fragrance_note?.name}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-neutral-400 italic">—</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
