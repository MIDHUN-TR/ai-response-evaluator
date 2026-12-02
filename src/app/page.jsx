"use client"
import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [result, setResult] = useState(null);
  const [errorMessage,setErrorMessage] = useState("")
 

  function handleEvaluate(e) {
    e.preventDefault()
    setResult(null)
    const cleanPrompt = prompt?.trim();

    const cleanResponse = response?.trim();
    

    if (!cleanPrompt || !cleanResponse) return setErrorMessage( "Please enter both a prompt and an AI response");
    setErrorMessage("")
    
    
    // Dummy evaluation data (we will connect real Gemini API in Morning 3)
    const dummyEvaluation = {
      score: 3,
      issues: ["Slightly verbose tone", "Missed edge case mentioned in prompt"],
      improved: "Here is a clearer, more concise version of the response.",
    };

    setResult({
      score : dummyEvaluation.score,
      issues:[...dummyEvaluation.issues],
      improved:dummyEvaluation.improved
    });
  }
 

  return (
    <main className="min-h-screen p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold">AI Response Evaluator</h1>
      <p className="text-gray-600 mt-1 mb-6">
        Paste a prompt and an LLM response to grade quality.
      </p>

      <form onSubmit={handleEvaluate} className="space-y-4" >
        <div>
          <label className="block font-medium mb-1" htmlFor="prompt">User Prompt</label>
          <textarea
          id="prompt"
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter the original prompt..."
            className="w-full border rounded p-2"
          />
        </div>

        <div>
          <label className="block font-medium mb-1" htmlFor="response">AI Response</label>
          <textarea
          id="response"
            rows={4}
            value={response}
            onChange={(e) => setResponse(e.target.value)}
            placeholder="Paste the AI response to evaluate..."
            className="w-full border rounded p-2"
          />
        </div>
        {
          errorMessage&&  <p className="text-red-600">{errorMessage}</p>
        }
       
        <button
  
          type="submit"
          className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
        >
          Evaluate Response
        </button>
      </form>

      {result && (
        <div className="mt-8 border rounded p-4 bg-gray-50">
          <h2 className="font-bold text-lg">QA Result (Score: {result.score}/5)</h2>
          <p className="mt-2 font-medium">Detected Issues:</p>
          <ul className="list-disc ml-5 text-sm text-red-600">
            {result.issues.map((issue, idx) => (
              <li key={idx}>{issue}</li>
            ))}
          </ul>
          <p className="mt-3 font-medium">Suggested Improvement:</p>
          <p className="text-sm text-gray-800 mt-1">{result.improved}</p>
        </div>
      )}
    </main>
  );
}
