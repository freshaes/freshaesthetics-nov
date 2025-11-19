export function FontComparison() {
  const fonts = [
    {
      name: "Playfair Display",
      family: "'Playfair Display', serif",
      description: "High-contrast editorial serif. Very popular for luxury brands."
    },
    {
      name: "DM Serif Display",
      family: "'DM Serif Display', serif",
      description: "Modern geometric serif. Clean and sharp for digital brands."
    },
    {
      name: "Fraunces",
      family: "'Fraunces', serif",
      description: "Variable font with unique 'wonky' character. Very trendy 2024-2025."
    },
    {
      name: "Instrument Serif",
      family: "'Instrument Serif', serif",
      description: "Newer Google Font. Sharp, modern, rising in popularity."
    },
    {
      name: "Crimson Pro",
      family: "'Crimson Pro', serif",
      description: "Strong and traditional. Great readability at large sizes."
    },
    {
      name: "Libre Baskerville",
      family: "'Libre Baskerville', serif",
      description: "Classic Baskerville revival. Traditional but sharp."
    }
  ];

  return (
    <div className="fixed inset-0 bg-slate-900/95 z-50 overflow-y-auto">
      <div className="min-h-screen p-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-white mb-12">
            <h2 className="text-3xl mb-2">Trending Serif Fonts Comparison</h2>
            <p className="text-slate-400">Click anywhere to close this panel</p>
          </div>

          <div className="grid gap-8">
            {fonts.map((font) => (
              <div
                key={font.name}
                className="bg-white rounded-lg p-8 border-4 border-transparent hover:border-slate-400 transition-colors"
              >
                <div className="mb-4">
                  <h3 className="text-xl text-slate-900 mb-1">{font.name}</h3>
                  <p className="text-sm text-slate-600">{font.description}</p>
                </div>
                
                <div className="border-t border-slate-200 pt-6">
                  <h1
                    className="text-5xl md:text-7xl text-slate-900 tracking-tight"
                    style={{ fontFamily: font.family }}
                  >
                    Your Website Looks Like Everyone Else's
                  </h1>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button className="px-6 py-3 bg-white text-slate-900 rounded-lg hover:bg-slate-100 transition-colors">
              Close Comparison
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
