import { PageTransition } from "@/components/shared/PageTransition";

export function About() {
  return (
    <PageTransition>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-display font-bold mb-6">Over Ons</h1>
        <div className="prose prose-invert prose-indigo max-w-none">
          <p className="text-lg text-slate-300 leading-relaxed mb-6">
            Welkom bij <strong>NexusPlay</strong>. Wij zijn toegewijd aan het maken van het beste
            online gratis gaming platform in Nederland. Wat begon als een klein project, 
            is uitgegroeid tot een uitgebreide verzameling van retro en moderne minigames.
          </p>
          <h2 className="text-2xl font-display font-semibold mt-10 mb-4 text-slate-100">Onze Missie</h2>
          <p className="text-slate-400 mb-6">
            We willen zorgen voor simpel en plezierig vermaak zonder afleidingen. 
            Daarom kozen we voor een super strak donker thema, bliksemsnelle laadtijden 
            en prachtige animaties. Geniet van meer dan 10 kwalitatieve spellen in je webbrowser.
          </p>
          <h2 className="text-2xl font-display font-semibold mt-10 mb-4 text-slate-100">Het Team</h2>
          <p className="text-slate-400 mb-6">
            Gemaakt met passie voor coding en UI/UX design. We proberen elke keer nieuwe dingen toe 
            te voegen en bestaande spellen flink te verbeteren op basis van spelers feedback.
          </p>
        </div>
      </div>
    </PageTransition>
  );
}
