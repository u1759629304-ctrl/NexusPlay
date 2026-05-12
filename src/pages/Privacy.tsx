import { PageTransition } from "@/components/shared/PageTransition";

export function Privacy() {
  return (
    <PageTransition>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-display font-bold mb-6">Privacy Policy</h1>
        <div className="prose prose-invert max-w-none text-slate-300">
          <p>Laatst bijgewerkt: {new Date().toLocaleDateString('nl-NL')}</p>
          
          <h2 className="text-2xl font-display font-semibold mt-10 mb-4 text-slate-100">1. Inleiding</h2>
          <p>
            Bij NexusPlay nemen wij jouw privacy erg serieus. In deze privacyverklaring 
            leggen wij uit welke gegevens wij verzamelen, waarom wij dat doen en hoe we 
            jouw gegevens beschermen.
          </p>

          <h2 className="text-2xl font-display font-semibold mt-10 mb-4 text-slate-100">2. Gegevens die wij verzamelen</h2>
          <p>
            Omdat we een gratis platform zijn zonder account-verplichtingen verzamelen 
            we slechts minimale gegevens:
          </p>
          <ul className="list-disc pl-5 mt-2 space-y-2">
            <li>We gebruiken <strong>Local Storage</strong> in jouw browser om highscores op te slaan.</li>
            <li>We slaan op of je de cookie-melding hebt geaccepteerd of niet.</li>
            <li>We gebruiken geanonimiseerde statistieken om te checken hoeveel mensen onze spellen spelen.</li>
          </ul>

          <h2 className="text-2xl font-display font-semibold mt-10 mb-4 text-slate-100">3. Bewaartermijn</h2>
          <p>
            Omdat we Local Storage gebruiken, bepaal je zelf hoe lang jouw highscore 
            en voorkeuren bewaard blijven. Wis je je browsergeschiedenis/data? Dan worden
            je gegevens bij ons ook gereset!
          </p>

          <h2 className="text-2xl font-display font-semibold mt-10 mb-4 text-slate-100">4. Contact opnemen</h2>
          <p>
            Als je vragen hebt over ons privacybeleid, neem dan contact met ons op via de contactpagina.
          </p>
        </div>
      </div>
    </PageTransition>
  );
}
