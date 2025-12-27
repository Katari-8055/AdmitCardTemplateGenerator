import { useState } from "react";
import * as XLSX from "xlsx";
import type { Student } from "../types/student";

type Props = {
  onUpload: (students: Student[]) => void;
};

const UploadExcel = ({ onUpload }: Props) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setError("");

    try {
      const buffer = await file.arrayBuffer();
      const workbook = XLSX.read(buffer);
      const sheet = workbook.Sheets[workbook.SheetNames[0]];

      // Convert to JSON
      const data = XLSX.utils.sheet_to_json<Student>(sheet);

      if (data.length === 0) {
        throw new Error("Sheet is empty or invalid");
      }

      onUpload(data);
    } catch (err) {
      setError("Failed to parse Excel file. Please check the format.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
      <div className="mb-4 p-4 bg-indigo-50 rounded-full">
        <svg className="w-8 h-8 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
      </div>

      <p className="mb-2 font-medium text-gray-700">Click to upload Excel file</p>
      <p className="text-xs text-gray-400 mb-6">Supports .xlsx, .xls</p>

      <input
        type="file"
        accept=".xlsx,.xls"
        className="block w-full text-sm text-gray-500
          file:mr-4 file:py-2 file:px-4
          file:rounded-full file:border-0
          file:text-sm file:font-semibold
          file:bg-indigo-50 file:text-indigo-700
          hover:file:bg-indigo-100
          cursor-pointer
        "
        onChange={handleFile}
        disabled={loading}
      />

      {loading && <p className="mt-4 text-indigo-500 text-sm animate-pulse">Processing...</p>}
      {error && <p className="mt-4 text-red-500 text-sm">{error}</p>}
    </div>
  );
};

export default UploadExcel;
