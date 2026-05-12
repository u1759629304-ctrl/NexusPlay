import { PageTransition } from "@/components/shared/PageTransition";

export function Faq() {
  const faqs = [
    { q: "Is NexusPlay volledig gratis?", a: "Ja, alle spellen op het platform zijn momenteel 100% gratis zonder premium muren." },
    { q: "Komen er ook multiplayer spellen?", a: "We werken hard aan online multiplayer ondersteuning! Blijf terugkomen voor updates." },
    { q: "Waar worden mijn scores opgeslagen?", a: "Tijdelijk worden scores lokaal in je browser opgeslagen (Local Storage). Binnenkort introduceren we accounts." },
    { q: "Kan ik het spelen op mijn telefoon?", a: "Absoluut, vrijwel alle spellen zijn ontworpen om ook op mobiele schermen te werken." }
  ];

  return (
    <PageTransition>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-display font-bold mb-10 text-center">Veelgestelde Vragen</h1>
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-xl font-display font-semibold mb-3 text-slate-200">{faq.q}</h3>
              <p className="text-slate-400">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
