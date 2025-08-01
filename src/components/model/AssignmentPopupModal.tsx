import React, { ChangeEvent } from "react";

interface Patient {
  id: number;
  name: string;
}

interface Medication {
  id: number;
  name: string;
}

interface AssignmentFormData {
  patientId: number | "";
  medicationId: number | "";
  startDate: string;
  endDate: string;
}

interface Props {
  show: boolean;
  handleClose: () => void;
  assignment: any;
  formData: AssignmentFormData;
  handleChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  handleSubmit: () => void;
  patients: Patient[]; // ✅ Add this
  medications: Medication[]; // ✅ Add this
}

const AssignmentPopupModal: React.FC<Props> = ({
  show,
  handleClose,
  assignment,
  formData,
  handleChange,
  handleSubmit,
  patients,
  medications,
}) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">
          {assignment ? "Edit Assignment" : "Add Assignment"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Patient Selector */}
          <div>
            <label className="block mb-1 font-medium" htmlFor="patientId">
              Patient
            </label>
            <select
              id="patientId"
              name="patientId"
              value={formData.patientId}
              onChange={handleChange}
              required
              className="w-full border px-3 py-2 rounded"
            >
              <option value="">Select patient</option>
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          {/* Medication Selector */}
          <div>
            <label className="block mb-1 font-medium" htmlFor="medicationId">
              Medication
            </label>
            <select
              id="medicationId"
              name="medicationId"
              value={formData.medicationId}
              onChange={handleChange}
              required
              className="w-full border px-3 py-2 rounded"
            >
              <option value="">Select medication</option>
              {medications.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>

          {/* Start Date */}
          <div>
            <label className="block mb-1 font-medium" htmlFor="startDate">
              Start Date
            </label>
            <input
              type="date"
              id="startDate"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
              className="w-full border px-3 py-2 rounded"
            />
          </div>

          {/* End Date */}
          <div>
            <label className="block mb-1 font-medium" htmlFor="endDate">
              End Date
            </label>
            <input
              type="date"
              id="endDate"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              required
              className="w-full border px-3 py-2 rounded"
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 rounded border border-gray-300"
            >
              Cancel
            </button>
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
              Save Assignment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AssignmentPopupModal;
