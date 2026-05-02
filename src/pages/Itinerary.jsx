import { useState, useEffect } from "react";

function Itinerary() {
  const [tripName, setTripName] = useState(() => {
    return localStorage.getItem("tripName") || "My Trip";
  });

  const [days, setDays] = useState(() => {
    const saved = localStorage.getItem("days");
    return saved
      ? JSON.parse(saved)
      : [{ id: 1, activities: ["Reach hotel and rest", "Evening walk at beach"] }];
  });

  const [inputs, setInputs] = useState({});

  useEffect(() => {
    localStorage.setItem("tripName", tripName);
  }, [tripName]);

  useEffect(() => {
    localStorage.setItem("days", JSON.stringify(days));
  }, [days]);

  const addDay = () => {
    const id = days.length + 1;
    setDays([...days, { id, activities: [] }]);
  };

  const removeDay = (id) => {
    const updated = days
      .filter((d) => d.id !== id)
      .map((d, i) => ({ ...d, id: i + 1 }));
    setDays(updated);
  };

  const addActivity = (id) => {
    const text = inputs[id]?.trim();
    if (!text) return;
    setDays(
      days.map((d) =>
        d.id === id ? { ...d, activities: [...d.activities, text] } : d
      )
    );
    setInputs({ ...inputs, [id]: "" });
  };

  const removeActivity = (dayId, index) => {
    setDays(
      days.map((d) =>
        d.id === dayId
          ? { ...d, activities: d.activities.filter((_, i) => i !== index) }
          : d
      )
    );
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">

      <h2 className="text-2xl font-bold text-slate-800 mb-1">Trip Itinerary</h2>
      <p className="text-gray-400 text-sm mb-6">Plan what you will do each day of your trip</p>

      <div className="bg-white rounded-xl px-5 py-4 shadow-sm flex items-center gap-3 mb-5">
        <label className="font-semibold text-slate-800 whitespace-nowrap">Trip Name:</label>
        <input
          type="text"
          value={tripName}
          onChange={(e) => setTripName(e.target.value)}
          className="flex-1 border-2 border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-slate-700"
        />
      </div>

      <button
        onClick={addDay}
        className="bg-slate-800 text-white px-5 py-2.5 rounded-lg text-sm font-bold mb-6 cursor-pointer hover:bg-slate-900"
      >
        + Add New Day
      </button>

      <div className="flex flex-col gap-4">
        {days.map((day) => (
          <div key={day.id} className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-orange-400">

            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-slate-800">Day {day.id}</h3>
              <button
                onClick={() => removeDay(day.id)}
                className="text-red-400 border border-red-300 rounded-lg px-3 py-1 text-xs cursor-pointer hover:bg-red-50"
              >
                Remove
              </button>
            </div>

            <ul className="mb-4">
              {day.activities.map((act, i) => (
                <li key={i} className="flex justify-between items-center py-2 border-b border-gray-100 text-sm">
                  <span>📍 {act}</span>
                  <button
                    onClick={() => removeActivity(day.id, i)}
                    className="text-gray-300 hover:text-red-400 cursor-pointer text-xs ml-2"
                  >
                    ✕
                  </button>
                </li>
              ))}
              {day.activities.length === 0 && (
                <li className="text-gray-400 text-xs italic py-2">No activities yet.</li>
              )}
            </ul>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Add activity..."
                value={inputs[day.id] || ""}
                onChange={(e) => setInputs({ ...inputs, [day.id]: e.target.value })}
                onKeyDown={(e) => e.key === "Enter" && addActivity(day.id)}
                className="flex-1 border-2 border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-slate-700"
              />
              <button
                onClick={() => addActivity(day.id)}
                className="bg-orange-400 text-white px-4 py-2 rounded-lg text-sm font-bold cursor-pointer hover:bg-orange-500"
              >
                Add
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Itinerary;