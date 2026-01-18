import React from "react";
import SelectField from "./components/select/SelectField";
import listOfGenreOption from "./store/genre.json";
import listOfMoodOption from "./store/mood.json";

export default function App() {
  const [genre, setGenre] = React.useState("");
  const [mood, setMood] = React.useState("");
  const [level, setLevel] = React.useState("");
  const [aiResponses, setAiResponses] = React.useState([]);
  const [loading, setLoading] = React.useState(false);

  const availableMoodBasedOnGenre = listOfMoodOption[genre];

  const fetchRecommendations = async () => {
    if (!genre || !mood || !level) return;

    setLoading(true);

    try {
      const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Recommend 6 books for a ${level} ${genre} reader feeling ${mood}. Explain why.`,
                  },
                ],
              },
            ],
          }),
        }
      );

      const data = await response.json();
      console.log(data)

      setAiResponses(data?.candidates || []);
    } catch (error) {
      console.error("Gemini Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <SelectField
        placeholder="Please select a genre"
        id="genre"
        options={listOfGenreOption}
        onSelect={setGenre}
        value={genre}
      />

      <SelectField
        placeholder="Please select a mood"
        id="mood"
        options={availableMoodBasedOnGenre || []}
        onSelect={setMood}
      />

      <SelectField
        placeholder="Please select a level"
        id="level"
        options={["Beginner", "Intermediate", "Expert"]}
        onSelect={setLevel}
      />

      <button onClick={fetchRecommendations} disabled={loading}>
        {loading ? "Loading..." : "Get Recommendation"}
      </button>

      <br /><br />

      {aiResponses.map((recommend, index) => (
        <details key={index}>
          <summary>Recommendation {index + 1}</summary>
          <p>{recommend?.content?.parts?.[0]?.text}</p>
        </details>
      ))}
    </section>
  );
}
