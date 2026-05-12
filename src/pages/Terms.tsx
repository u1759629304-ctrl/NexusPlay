import { PageTransition } from "@/components/shared/PageTransition";

export function Terms() {
  return (
    <PageTransition>
      <div className="max-w-3xl mx-auto prose prose-invert">
        <h1 className="text-4xl font-display font-bold mb-6">Gebruiksvoorwaarden</h1>
        <p>Door NexusPlay te bezoeken ga je akkoord met deze voorwaarden.</p>
        <h2 className="text-2xl font-display font-semibold mt-8 text-slate-100">1. Toegang tot onze spellen</h2>
        <p>Onze spellen zijn gratis te spelen voor iedereen. We behouden ons het recht voor om spellen te verwijderen of de toegang te beperken indien we misbruik opmerken.</p>
        <h2 className="text-2xl font-display font-semibold mt-8 text-slate-100">2. Highscores en valsspelen</h2>
        <p>Het manipuleren van scores, bots gebruiken, of proberen het bestandssysteem te omzeilen is niet toegestaan. Scores worden regelmatig gefilterd op echtheid.</p>
        <h2 className="text-2xl font-display font-semibold mt-8 text-slate-100">3. Aansprakelijkheid</h2>
        <p>NexusPlay is niet aansprakelijk voor enige schade (virtueel of fysiek) die ontstaat uit frustratie of spelverslaving. Geniet met mate!</p>
      </div>
    </PageTransition>
  );
}
