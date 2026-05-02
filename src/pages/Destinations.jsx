import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Destinations() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    setError("");
    fetch(`https://restcountries.com/v3.1/all?fields=name,capital,population,flags,region,languages,currencies`)
      .then((res) => res.json())
      .then((data) => {
        const mapped = data.map((country) => ({
          id: country.name.common,
          name: country.name.common,
          capital: country.capital?.[0] || "N/A",
          flag: country.flags?.emoji || "🌍",
          region: country.region,
          language: Object.values(country.languages || {})[0] || "N/A",
          currency: Object.values(country.currencies || {})[0]?.name || "N/A",
        }));
        const sorted = mapped.sort((a, b) => a.name.localeCompare(b.name));
        setPlaces(sorted);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load. Check internet connection.");
        setLoading(false);
      });
  }, []);

  const filtered = places.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.capital.toLowerCase().includes(search.toLowerCase()) ||
    p.region.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="max-w-4xl mx-auto px-6 py-10">

      <h2 className="text-2xl font-bold text-slate-800 mb-1">Explore Destinations</h2>
      <p className="text-gray-400 text-sm mb-6">Search any country in the world</p>

      <input
        type="text"
        placeholder="Search any country, capital or region..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-md border-2 border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-slate-700 mb-6 block"
      />

      {loading && (
        <div className="text-center py-20">
          <p className="text-gray-400 text-lg">⏳ Loading countries...</p>
        </div>
      )}

      {error && (
        <div className="text-center py-20">
          <p className="text-red-400">{error}</p>
        </div>
      )}

      {!loading && !error && (
        <>
          <p className="text-gray-400 text-xs mb-4">{filtered.length} countries found</p>
          <div className="flex flex-col gap-3">
            {filtered.map((p) => (
              <div
                key={p.id}
                onClick={() => navigate(`/destinations/${p.name}`)}
                className="bg-white rounded-xl px-5 py-4 flex items-center gap-4 shadow-sm cursor-pointer hover:shadow-md transition-shadow duration-200"
              >
                <span className="text-4xl">{p.flag}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-slate-800 text-sm">{p.name}</h3>
                    <span className="bg-orange-50 text-orange-500 text-xs px-2 py-0.5 rounded-full">
                      {p.region}
                    </span>
                  </div>
                  <p className="text-gray-400 text-xs mb-1">🏙️ Capital: {p.capital}</p>
                 
                </div>
                <span className="text-gray-300 text-lg">›</span>
              </div>
            ))}
            {filtered.length === 0 && (
              <p className="text-center text-gray-400 py-10">No country found.</p>
            )}
          </div>
        </>
      )}

    </div>
  );
}

export default Destinations;