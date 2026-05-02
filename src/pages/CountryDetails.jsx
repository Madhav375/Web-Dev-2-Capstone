import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function CountryDetail() {
  const { countryName } = useParams();
  const navigate = useNavigate();

  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
      .then((res) => res.json())
      .then((data) => {
        setCountry(data[0]);
        setLoading(false);
      })
      .catch(() => {
        setError("Country not found.");
        setLoading(false);
      });
  }, [countryName]);

  if (loading)
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 text-lg">⏳ Loading travel info...</p>
      </div>
    );

  if (error)
    return (
      <div className="text-center py-20">
        <p className="text-red-400">{error}</p>
        <button
          onClick={() => navigate("/destinations")}
          className="mt-4 bg-slate-800 text-white px-5 py-2 rounded-lg text-sm"
        >
          Go Back
        </button>
      </div>
    );

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <button
        onClick={() => navigate("/destinations")}
        className="text-slate-600 text-sm mb-6 hover:text-slate-800"
      >
        ← Back to Destinations
      </button>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <img
          src={`https://picsum.photos/1600/900?random=${country.name.common}`}
          alt={country.name.common}
          className="w-full h-64 object-cover"
        />

        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">{country.flags?.emoji}</span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">
                Explore {country.name?.common}
              </h2>
              <p className="text-gray-400 text-sm">
                {country.name?.official}
              </p>
            </div>
          </div>

          <p className="text-gray-600 text-sm mb-6">
            {country.name?.common} is a beautiful travel destination in{" "}
            {country.region}. Tourists love visiting{" "}
            {country.capital?.[0]} for its culture, food, and attractions.
            It offers a mix of history, nature, and modern experiences.
          </p>

          <div className="bg-blue-50 p-4 rounded-xl mb-6">
            <p className="font-semibold mb-2">✨ Why Visit?</p>
            <ul className="list-disc ml-5 text-sm text-gray-700">
              <li>Rich culture and traditions</li>
              <li>Famous tourist attractions</li>
              <li>Delicious local cuisine</li>
              <li>Beautiful landscapes and nature</li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-gray-400 text-xs mb-1">🏙️ Capital</p>
              <p className="font-semibold text-sm">
                {country.capital?.[0] || "N/A"}
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-gray-400 text-xs mb-1">🌍 Region</p>
              <p className="font-semibold text-sm">
                {country.region || "N/A"}
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-gray-400 text-xs mb-1">👥 Population</p>
              <p className="font-semibold text-sm">
                {country.population?.toLocaleString() || "N/A"}
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-gray-400 text-xs mb-1">🗣️ Language</p>
              <p className="font-semibold text-sm">
                {country.languages
                  ? Object.values(country.languages)[0]
                  : "N/A"}
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-gray-400 text-xs mb-1">💵 Currency</p>
              <p className="font-semibold text-sm">
                {country.currencies
                  ? Object.values(country.currencies)[0]?.name
                  : "N/A"}
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-gray-400 text-xs mb-1">🗺️ Subregion</p>
              <p className="font-semibold text-sm">
                {country.subregion || "N/A"}
              </p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-gray-400 text-xs mb-2">🏳️ Coat of Arms</p>
            {country.coatOfArms?.png ? (
              <img
                src={country.coatOfArms.png}
                alt="Coat of Arms"
                className="h-20 object-contain"
              />
            ) : (
              <p className="text-gray-400 text-sm">Not available</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CountryDetail;