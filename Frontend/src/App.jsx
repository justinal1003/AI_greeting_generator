import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [greeting, setGreeting] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) return;

    setLoading(true);
    setError("");
    setGreeting("");

    try {
      const response = await fetch("https://ai-greeting-generator-tint.onrender.com/generator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          prompt: `Generate a warm greeting for ${cleanName}`,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const contentType = response.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        const data = await response.json();
        setGreeting(
          typeof data === "string"
            ? data
            : data.output_text || data.text || data.greeting || JSON.stringify(data, null, 2)
        );
      } else {
        const text = await response.text();
        setGreeting(text);
      }
    } catch (err) {
      setError(err.message || "ஏதோ பிழை ஏற்பட்டுள்ளது");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ maxWidth: 520, margin: "60px auto", padding: 20, fontFamily: "sans-serif" }}>
      <h1>Greeting Generator</h1>
      <form onSubmit={handleGenerate} style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="பெயரை டைப் செய்யவும்..."
          style={{ flex: 1, padding: 10, fontSize: 16 }}
        />
        <button type="submit" disabled={loading} style={{ padding: "10px 18px", fontSize: 16 }}>
          {loading ? "Generating..." : "Generate"}
        </button>
      </form>

      {error && <p style={{ color: "crimson" }}>Error: {error}</p>}
      {greeting && (
        <div style={{ background: "#f4f4f4", padding: 16, borderRadius: 8, whiteSpace: "pre-wrap" }}>
          {greeting}
        </div>
      )}
    </main>
  );
}

export default App;
