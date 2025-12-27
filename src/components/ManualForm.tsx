import { useState } from "react";
import type { Student } from "../types/student";

type Props = {
  onGenerate: (student: Student) => void;
};

export const ManualForm = ({ onGenerate }: Props) => {
  const [student, setStudent] = useState<Student>({
    name: "",
    fatherName: "",
    rollNo: "",
    class: "",
    subject: "",
    examDate: "",
    examTime: "",
    examCentre: "",
  });

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Student Name</label>
          <input
            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="John Doe"
            onChange={(e) => setStudent({ ...student, name: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Father's Name</label>
          <input
            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="Mr. Father Doe"
            onChange={(e) => setStudent({ ...student, fatherName: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Roll Number</label>
          <input
            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="12345678"
            onChange={(e) => setStudent({ ...student, rollNo: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Class</label>
          <input
            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="10th A"
            onChange={(e) => setStudent({ ...student, class: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Subject</label>
          <input
            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="Mathematics"
            onChange={(e) => setStudent({ ...student, subject: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Exam Centre</label>
          <input
            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="Delhi Public School"
            onChange={(e) => setStudent({ ...student, examCentre: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Exam Date</label>
          <input
            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
            type="text"
            placeholder="15 March 2024"
            onChange={(e) => setStudent({ ...student, examDate: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Exam Time</label>
          <input
            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="10:00 AM"
            onChange={(e) => setStudent({ ...student, examTime: e.target.value })}
          />
        </div>
      </div>

      <button
        onClick={() => onGenerate(student)}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 rounded transition-colors"
      >
        Generate Single PDF
      </button>
    </div>
  );
};
