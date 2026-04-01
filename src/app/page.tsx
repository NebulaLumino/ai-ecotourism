"use client";
import { useState } from "react";

export default function EcotourismPage() {
  const [destination, setDestination] = useState("");
  const [ecoType, setEcoType] = useState("");
  const [duration, setDuration] = useState("");
  const [budget, setBudget] = useState("");
  const [season, setSeason] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are an ecotourism expert. Create a sustainable eco-travel plan for:

- Destination: ${destination}
- Ecotourism Type: ${ecoType}
- Trip Duration: ${duration}
- Budget Level: ${budget}
- Preferred Season: ${season}

Provide a detailed eco-travel guide covering:
1. Why ${destination} — Ecological highlights, wildlife, and conservation efforts
2. Eco-Friendly Itinerary — Sustainable activities day by day (wildlife watching, nature hikes, farm stays)
3. Certified Eco-Lodges & Stays — Accommodation with genuine sustainability certifications (Green Key, LEED, EarthCheck)
4. Wildlife & Nature Experiences — Ethical animal encounters, best nature reserves, national parks
5. Sustainable Transport — How to get there and around using low-carbon options
6. Zero-Waste Travel Tips — Reducing plastic, responsible waste disposal, eco-friendly packing
7. Local Community Tourism — Homestays, community-led tours, supporting indigenous communities
8. Carbon Offset Guide — How to calculate and offset your travel footprint
9. Conservation Projects — Volunteer opportunities, donations, and ways to give back
10. Responsible Travel Checklist — What to do before, during, and after your trip

Format as clear markdown with headers, bullet points, emojis, and specific eco-certifications and operator names.`,
        }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "An error occurred.");
    } catch {
      setOutput("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-lime-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(100, 70%, 45%)" }}>
            🌿 AI Ecotourism Planner
          </h1>
          <p className="text-gray-400">Plan sustainable, low-impact travel that supports conservation and local communities</p>
        </div>

        <form onSubmit={handleGenerate} className="bg-gray-800/80 rounded-2xl p-6 space-y-4 shadow-xl mb-8 border border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Destination</label>
              <input value={destination} onChange={e => setDestination(e.target.value)} required placeholder="e.g. Costa Rica, Borneo, Norway" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-lime-400 transition" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Ecotourism Type</label>
              <select value={ecoType} onChange={e => setEcoType(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-lime-400 transition">
                <option value="">Select type</option>
                <option value="Wildlife Safari">Wildlife Safari</option>
                <option value="Rainforest Exploration">Rainforest Exploration</option>
                <option value="Marine & Coral Reef">Marine & Coral Reef</option>
                <option value="Mountain & Wilderness">Mountain & Wilderness</option>
                <option value="Birdwatching">Birdwatching</option>
                <option value="Farm & Agro-Tourism">Farm & Agro-Tourism</option>
                <option value="Community-Based Tourism">Community-Based Tourism</option>
                <option value="Mixed Eco-Adventure">Mixed Eco-Adventure</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Trip Duration</label>
              <select value={duration} onChange={e => setDuration(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-lime-400 transition">
                <option value="">Select duration</option>
                <option value="Weekend (2-3 days)">Weekend (2-3 days)</option>
                <option value="Short trip (4-7 days)">Short trip (4-7 days)</option>
                <option value="1-2 weeks">1-2 weeks</option>
                <option value="2-4 weeks">2-4 weeks</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Budget Level</label>
              <select value={budget} onChange={e => setBudget(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-lime-400 transition">
                <option value="">Select budget</option>
                <option value="Budget ($40-80/day)">Budget ($40-80/day)</option>
                <option value="Moderate ($80-150/day)">Moderate ($80-150/day)</option>
                <option value="Comfortable ($150-250/day)">Comfortable ($150-250/day)</option>
                <option value="Luxury Eco-Lodge ($250+/day)">Luxury Eco-Lodge ($250+/day)</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-gray-300 mb-1">Preferred Season</label>
              <select value={season} onChange={e => setSeason(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-lime-400 transition">
                <option value="">Select season</option>
                <option value="Spring">Spring</option>
                <option value="Summer">Summer</option>
                <option value="Fall">Fall</option>
                <option value="Winter">Winter</option>
                <option value="Any season works">Any season works</option>
              </select>
            </div>
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-gray-900 transition hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: "hsl(100, 70%, 45%)" }}>
            {loading ? "🌿 Planning Eco Trip..." : "🌱 Generate Ecotourism Plan"}
          </button>
        </form>

        {output && (
          <div className="bg-gray-800/80 rounded-2xl p-6 shadow-xl border border-gray-700">
            <h2 className="text-xl font-semibold mb-4" style={{ color: "hsl(100, 70%, 45%)" }}>Your Eco-Travel Guide</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
          </div>
        )}
      </div>
    </div>
  );
}
