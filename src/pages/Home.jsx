import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [search, setSearch] = useState("");
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/all?fields=name,capital,flags,region`)
      .then((res) => res.json())
      .then((data) => {
        const mapped = data.map((country) => ({
          id: country.name.common,
          name: country.name.common,
          capital: country.capital?.[0] || "N/A",
          flag: country.flags?.emoji || "🌍",
          region: country.region,
        }));
        const sorted = mapped.sort((a, b) => a.name.localeCompare(b.name));
        setPlaces(sorted);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  const filtered = search.length > 0
    ? places.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.capital.toLowerCase().includes(search.toLowerCase())
      ).slice(0, 6)
    : places.slice(0, 6);
    return (
    <div>
      <div className="bg-slate-800 text-white text-center py-20 px-6">
        <h1 className="text-4xl font-bold mb-3">Plan Your Next Trip 🌍</h1>
        <p className="text-gray-300 text-lg mb-8">
          Search any country, build itinerary and manage your budget.
        </p>
        <div className="flex items-center bg-white rounded-full px-5 py-2 max-w-md mx-auto">
          <span className="text-gray-400 mr-2">🔍</span>
          <input
            type="text"
            placeholder="Search any country..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 outline-none text-gray-700 text-sm bg-transparent"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="text-gray-400 text-sm ml-2"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">
          {search ? `Results for "${search}"` : "Destinations"}
        </h2>
        <p className="text-gray-400 text-sm mb-6">
          {search ? `${filtered.length} countries found` : "Explore top places loved by travellers"}
        </p>

        {loading && (
          <p className="text-gray-400 text-center py-10">⏳ Loading countries...</p>
        )}

        {!loading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {filtered.map((place) => (
              <div
                key={place.id}
                onClick={() => navigate("/destinations")}
                className="bg-white rounded-xl p-4 text-center cursor-pointer shadow-sm hover:-translate-y-1 transition-transform duration-200"
              >
                <div className="text-3xl mb-2">{place.flag}</div>
                <h3 className="text-sm font-semibold text-slate-800">{place.name}</h3>
                <p className="text-xs text-gray-400 mt-1">{place.capital}</p>
              </div>
            ))}
            {filtered.length === 0 && search && (
              <p className="text-gray-400 col-span-6 text-center mt-4">
                No country found. Try another name!
              </p>
            )}
          </div>
        )}
      </div>

      <div className="max-w-4xl mx-auto px-6 pb-16 flex gap-5 flex-wrap">
        <div
          onClick={() => navigate("/itinerary")}
          className="flex-1 min-w-40 bg-white rounded-xl p-6 text-center cursor-pointer shadow-sm border-t-4 border-orange-400 hover:-translate-y-1 transition-transform duration-200"
        >
          <div className="text-3xl mb-2">🗓️</div>
          <h3 className="font-semibold text-slate-800">Itinerary</h3>
          <p className="text-xs text-gray-400 mt-1">Plan your days</p>
        </div>

        <div
          onClick={() => navigate("/budget")}
          className="flex-1 min-w-40 bg-white rounded-xl p-6 text-center cursor-pointer shadow-sm border-t-4 border-orange-400 hover:-translate-y-1 transition-transform duration-200"
        >
          <div className="text-3xl mb-2">💰</div>
          <h3 className="font-semibold text-slate-800">Budget</h3>
          <p className="text-xs text-gray-400 mt-1">Track expenses</p>
        </div>

        <div
          onClick={() => navigate("/destinations")}
          className="flex-1 min-w-40 bg-white rounded-xl p-6 text-center cursor-pointer shadow-sm border-t-4 border-orange-400 hover:-translate-y-1 transition-transform duration-200"
        >
          <div className="text-3xl mb-2">🌍</div>
          <h3 className="font-semibold text-slate-800">Destinations</h3>
          <p className="text-xs text-gray-400 mt-1">Explore places</p>
        </div>
      </div>
    </div>
  );
}

export default Home;