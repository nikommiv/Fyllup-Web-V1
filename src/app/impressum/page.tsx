export default function Impressum() {
  return (
    <div className="min-h-screen bg-white">
      <main className="max-w-3xl mx-auto py-32 px-6 text-gray-800">
        <h1 className="text-3xl md:text-4xl font-bold text-black mb-8">Impressum</h1>
        <p className="mb-6">Angaben gemäß § 5 TMG.</p>
        
        <h3 className="text-xl font-bold text-black mt-8 mb-4">Betreiber der Website</h3>
        <p className="mb-6">
          <strong>Fyllup GmbH i.G.</strong><br />
          Hengsener Straße 8<br />
          44309 Dortmund
        </p>

        <h3 className="text-xl font-bold text-black mt-8 mb-4">Vertreten durch</h3>
        <p className="mb-6">Geschäftsführer: Dayan Parastar</p>

        <h3 className="text-xl font-bold text-black mt-8 mb-4">Kontakt</h3>
        <p className="mb-6">
          E-Mail: <a href="mailto:hello@fyllup.club" className="text-indigo-600 hover:underline">hello@fyllup.club</a><br />
          Telefon: +49 178 1433541
        </p>

        <h3 className="text-xl font-bold text-black mt-8 mb-4">Registereintrag</h3>
        <p className="mb-6">Die Gesellschaft befindet sich in Gründung. Die Eintragung in das zuständige Handelsregister erfolgt in Kürze.</p>

        <h3 className="text-xl font-bold text-black mt-8 mb-4">Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h3>
        <p className="mb-6">
          Nikolas Indries<br />
          Hengsener Straße 8<br />
          44309 Dortmund
        </p>
      </main>
    </div>
  );
}
