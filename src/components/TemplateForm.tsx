import { useState } from "react";
import type { Template } from "../types/types";

type Props = {
  setTemplate: (t: Template) => void;
};

export const TemplateForm = ({ setTemplate }: Props) => {
  const [collegeName, setCollegeName] = useState("");
  const [instructions, setInstructions] = useState("");

  const createTemplate = () => {
    if (!collegeName.trim()) {
      alert("Please enter a college name");
      return;
    }

    setTemplate({
      collegeName,
      instructions: instructions.split("\n").filter((line) => line.trim() !== ""),
    });
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-lg border border-gray-100 mt-10">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Create Template
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            College Name
          </label>
          <input
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            placeholder="e.g. Springfield University"
            value={collegeName}
            onChange={(e) => setCollegeName(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Instructions
          </label>
          <textarea
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all h-32 resize-none"
            placeholder="Enter instructions (one per line)..."
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
          />
          <p className="text-xs text-gray-400 mt-1">
            Separate each instruction with a new line.
          </p>
        </div>

        <button
          onClick={createTemplate}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0"
        >
          Start Designing →
        </button>
      </div>
    </div>
  );
};
