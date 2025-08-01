// components/model/DeleteMedicationModal.tsx

import React from "react";

type Props = {
  show: boolean;
  handleClose: () => void;
  medication: { name: string } | null;
  onDelete: () => void;
};

const DeleteMedicationModal: React.FC<Props> = ({
  show,
  handleClose,
  medication,
  onDelete,
}) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">Confirm Delete</h2>
        <p>
          Are you sure you want to delete{" "}
          <strong>{medication?.name || "this medication"}</strong>?
        </p>
        <div className="mt-6 flex justify-end space-x-3">
          <button
            onClick={handleClose}
            className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onDelete();
              handleClose();
            }}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteMedicationModal;

