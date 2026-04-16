export default function Datenschutz() {
  return (
    <div className="min-h-screen bg-white">
      <main className="max-w-3xl mx-auto py-32 px-6 text-gray-800">
        <h1 className="text-3xl md:text-4xl font-bold text-black mb-8">Datenschutzerklärung</h1>
        
        <h2 className="text-2xl font-bold text-black mt-10 mb-4">1. Datenschutz auf einen Blick</h2>
        <p className="mb-4">Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften (DSGVO) sowie dieser Datenschutzerklärung.</p>
        <p className="mb-6"><strong>Verantwortliche Stelle:</strong><br/>Fyllup GmbH i.G.<br/>Vertreten durch: Geschäftsführer Dayan Parastar<br/>Hengsener Str. 8, 44309 Dortmund<br/>Telefon: +49 178 1433541<br/>E-Mail: <a href="mailto:hello@fyllup.club" className="text-indigo-600 hover:underline">hello@fyllup.club</a></p>

        <h2 className="text-2xl font-bold text-black mt-10 mb-4">2. Hosting (Vercel)</h2>
        <p className="mb-6">Wir hosten unsere Website bei Vercel Inc. Wenn Sie unsere Website besuchen, erfasst Vercel standardmäßig Verbindungsdaten, um die Website ausliefern zu können. Die Verarbeitung der Daten erfolgt dabei auf Servern innerhalb der Europäischen Union (EU), um ein hohes Datenschutzniveau zu gewährleisten.</p>

        <h2 className="text-2xl font-bold text-black mt-10 mb-4">3. Datenerfassung auf dieser Website</h2>
        <h3 className="text-xl font-bold text-black mt-6 mb-3">Warteliste / Datenspeicherung via Supabase</h3>
        <p className="mb-6">Wenn Sie sich für unseren Early Access eintragen, speichern wir die von Ihnen angegebene E-Mail-Adresse auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Für die Datenbankverwaltung nutzen wir Supabase.</p>

        <h3 className="text-xl font-bold text-black mt-6 mb-3">Cookies & Google Analytics</h3>
        <p className="mb-6">Diese Website nutzt Funktionen des Webanalysedienstes Google Analytics. Anbieter ist die Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Google Analytics verwendet sogenannte "Cookies" (Textdateien, die auf Ihrem Computer gespeichert werden), die eine Analyse der Benutzung der Website durch Sie ermöglichen. Die Erfassung und Speicherung dieser Daten erfolgt ausschließlich nach Ihrer ausdrücklichen Einwilligung (Art. 6 Abs. 1 lit. a DSGVO) über unser Cookie-Banner. Sie können diese Einwilligung jederzeit für die Zukunft widerrufen.</p>

        <h2 className="text-2xl font-bold text-black mt-10 mb-4">4. App und Zahlungsabwicklung</h2>
        <p className="mb-6">Sobald die Fyllup-App verfügbar ist, erfolgt die Abwicklung von kostenpflichtigen Abonnements vollständig über die In-App-Kaufsysteme der jeweiligen App-Stores (Apple App Store / Google Play Store). Wir speichern und verarbeiten selbst keine sensiblen Zahlungsdaten auf unseren Servern.</p>

        <h2 className="text-2xl font-bold text-black mt-10 mb-4">5. Ihre Rechte</h2>
        <p className="mb-6">Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten, sowie ein Recht auf Berichtigung oder Löschung. Wenden Sie sich hierzu an hello@fyllup.club.</p>
      </main>
    </div>
  );
}
