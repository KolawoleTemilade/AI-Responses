import React, { useReducer } from "react";
import SelectField from "./components/select/SelectField";
import listOfGenreOption from "./store/genre.json";
import listOfMoodOption from "./store/mood.json";


const initialState = {
  genre: "",
  mood: "",
  level: "",
  aiResponses: [],
  loading: false,
};


function reducer(state, action) {
  switch (action.type) {
    case "SET_GENRE":
      return { ...state, genre: action.payload, mood: "" };

    case "SET_MOOD":
      return { ...state, mood: action.payload };

    case "SET_LEVEL":
      return { ...state, level: action.payload };

    case "FETCH_START":
      return { ...state, loading: true };

    case "FETCH_SUCCESS":
      return {
        ...state,
        loading: false,
        aiResponses: action.payload,
      };

    case "FETCH_ERROR":
      return { ...state, loading: false };

    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const availableMoodBasedOnGenre =
    listOfMoodOption[state.genre];

  const fetchRecommendations = async () => {
    const { genre, mood, level } = state;
    if (!genre || !mood || !level) return;

    dispatch({ type: "FETCH_START" });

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

      dispatch({
        type: "FETCH_SUCCESS",
        payload: data?.candidates || [],
      });
    } catch (error) {
      console.error("Gemini Error:", error);
      dispatch({ type: "FETCH_ERROR" });
    }
  };

  return (
    <section>
      <SelectField
        placeholder="Please select a genre"
        id="genre"
        options={listOfGenreOption}
        value={state.genre}
        onSelect={(value) =>
          dispatch({ type: "SET_GENRE", payload: value })
        }
      />

      <SelectField
        placeholder="Please select a mood"
        id="mood"
        options={availableMoodBasedOnGenre || []}
        value={state.mood}
        onSelect={(value) =>
          dispatch({ type: "SET_MOOD", payload: value })
        }
      />

      <SelectField
        placeholder="Please select a level"
        id="level"
        options={["Beginner", "Intermediate", "Expert"]}
        value={state.level}
        onSelect={(value) =>
          dispatch({ type: "SET_LEVEL", payload: value })
        }
      />

      <button onClick={fetchRecommendations} disabled={state.loading}>
        {state.loading ? "Loading..." : "Get Recommendation"}
      </button>

      <br /><br />

      {state.aiResponses.map((recommend, index) => (
        <details key={index}>
          <summary>Recommendation {index + 1}</summary>
          <p>{recommend?.content?.parts?.[0]?.text}</p>
        </details>
      ))}
    </section>
  );
}
