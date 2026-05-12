import { PageTransition } from "@/components/shared/PageTransition";

export function Updates() {
  const updatesList = [
    { version: "v1.0.0", date: new Date().toLocaleDateString('nl-NL'), notes: ["Lancering van NexusPlay", "12 gloednieuwe spellen", "Donkere thema en animaties geactiveerd"] },
    { version: "v0.9.0", date: "Vorige Week", notes: ["Beta tests uitgevoerd", "Minesweeper is gebalanceerd", "Score systeem toegevoegd aan Snake"] }
  ];

  return (
    <PageTransition>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-display font-bold mb-10">Laatste Updates</h1>
        <div className="space-y-8">
          {updatesList.map((update, i) => (
            <div key={i} className="bg-slate-900 border border-slate-800 rounded-3xl p-8 relative overflow-hidden">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                <h2 className="text-2xl font-display font-semibold text-indigo-400">{update.version}</h2>
                <div className="text-sm font-medium text-slate-500 bg-slate-950 px-3 py-1 rounded-full w-fit mt-2 md:mt-0 border border-slate-800">{update.date}</div>
              </div>
              <ul className="space-y-3">
                {update.notes.map((note, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <span className="text-emerald-500 font-bold mt-0.5">•</span>
                    <span className="text-slate-300">{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
