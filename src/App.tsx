import { useState } from "react";

import { generatePDF } from "./utils/pdf";
import { generateZip } from "./utils/zip";
import { saveAs } from "file-saver";
import UploadExcel from "./components/UploadExcel";
import { ManualForm } from "./components/ManualForm";
import { CanvasPreview } from "./components/CanvasPreview";

import { TemplateForm } from "./components/TemplateForm";
import type { Template } from "./types/types";
import type { Student } from "./types/student";

type Step =
  | "TEMPLATE"
  | "PREVIEW"
  | "INPUT"
  | "DONE";

function App() {
  const [step, setStep] = useState<Step>("TEMPLATE");

  const [template, setTemplate] = useState<Template | null>(null);

  /* -------------------------------
     SINGLE PDF GENERATION
  -------------------------------- */
  const handleSingleGenerate = async (s: Student) => {
    if (!template) return;

    const pdfBytes = await generatePDF(template, s);
    const blob = new Blob([pdfBytes as BlobPart], {
      type: "application/pdf",
    });

    saveAs(blob, `admit-${s.rollNo}.pdf`);
    setStep("DONE");
  };

  /* -------------------------------
     BULK ZIP GENERATION
  -------------------------------- */
  const handleBulkGenerate = async (students: Student[]) => {
    if (!template) return;

    await generateZip(students, template, generatePDF);
    setStep("DONE");
  };

  /* -------------------------------
     UI SWITCHING
  -------------------------------- */
  /* -------------------------------
     UI SWITCHING
  -------------------------------- */
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Header */}
      <header className="bg-indigo-600 text-white p-4 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight">Admit Card Generator</h1>
          <span className="text-indigo-200 text-sm">v2.0</span>
        </div>
      </header>

      {/* Stepper */}
      <div className="max-w-4xl mx-auto mt-8 mb-8">
        <div className="flex items-center justify-center space-x-4">
          {["TEMPLATE", "PREVIEW", "INPUT", "DONE"].map((s, idx) => {
            const steps = ["TEMPLATE", "PREVIEW", "INPUT", "DONE"];
            const currentIdx = steps.indexOf(step);
            const isCompleted = idx < currentIdx;
            const isCurrent = s === step;

            return (
              <div key={s} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all ${isCompleted
                      ? "bg-green-500 border-green-500 text-white"
                      : isCurrent
                        ? "bg-indigo-600 border-indigo-600 text-white"
                        : "bg-white border-gray-300 text-gray-400"
                    }`}
                >
                  {isCompleted ? "✓" : idx + 1}
                </div>
                <span
                  className={`ml-2 text-sm font-medium ${isCurrent ? "text-indigo-600" : "text-gray-500"
                    }`}
                >
                  {s.charAt(0) + s.slice(1).toLowerCase()}
                </span>
                {idx < 3 && <div className="w-12 h-0.5 bg-gray-200 ml-4 hidden sm:block" />}
              </div>
            );
          })}
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 pb-20">
        {step === "TEMPLATE" && (
          <TemplateForm
            setTemplate={(t: Template) => {
              setTemplate(t);
              setStep("PREVIEW");
            }}
          />
        )}

        {step === "PREVIEW" && template && (
          <div className="flex flex-col items-center">
            <div className="mb-6 text-center">
              <h2 className="text-2xl font-bold text-gray-800">Preview Admit Card</h2>
              <p className="text-gray-500 mt-2">This is how your students' admit cards will look.</p>
            </div>

            <CanvasPreview template={template} />

            <div className="mt-8 flex space-x-4">
              <button
                onClick={() => setStep("TEMPLATE")}
                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 font-medium"
              >
                ← Back
              </button>
              <button
                onClick={() => setStep("INPUT")}
                className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow-md font-medium"
              >
                Proceed to Data Entry →
              </button>
            </div>
          </div>
        )}

        {step === "INPUT" && (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800">Enter Student Data</h2>
              <p className="text-gray-500">Choose a method to generate admit cards.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex flex-col">
                <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Manual Entry</h3>
                <p className="text-sm text-gray-500 mb-6 flex-grow">
                  Best for generating a single admit card quickly. Enter details one by one.
                </p>
                <ManualForm onGenerate={handleSingleGenerate} />
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex flex-col">
                <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Bulk Upload (Excel)</h3>
                <p className="text-sm text-gray-500 mb-6 flex-grow">
                  Best for entire classes. Upload an excel sheet with columns:
                  <code className="bg-gray-100 px-1 rounded">name</code>,
                  <code className="bg-gray-100 px-1 rounded">fatherName</code>,
                  <code className="bg-gray-100 px-1 rounded">rollNo</code>, etc.
                </p>
                <UploadExcel onUpload={(data: Student[]) => handleBulkGenerate(data)} />
              </div>
            </div>

            <div className="text-center mt-4">
              <button
                onClick={() => setStep("PREVIEW")}
                className="text-gray-500 hover:text-gray-700 underline"
              >
                Back to Preview
              </button>
            </div>
          </div>
        )}

        {step === "DONE" && (
          <div className="max-w-md mx-auto bg-green-50 p-8 rounded-xl border border-green-200 text-center">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Download Completed!</h3>
            <p className="text-gray-600 mb-8">
              Your admit cards have been generated and downloaded.
            </p>

            <button
              onClick={() => window.location.reload()}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Start Again
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
