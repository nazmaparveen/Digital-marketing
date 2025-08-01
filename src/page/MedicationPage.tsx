"use client";
import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { EllipsisVerticalIcon } from "lucide-react";
import MedicationPopupModal from "../components/model/medication-model";
import { createMedicationsAPI, deleteMedicationsAPI, fetchMedicationsAPI, updateMedicationsAPI } from "../service/medication-apis";
import DeleteMedicationModal from "../components/model/DeleteMedicationModal";

type Medication = {
  id: number;
  name: string;
  dosage: string;
  frequency: string;
};

const MedicationPage = () => {
  const queryClient = useQueryClient();
  const [selectedMedication, setSelectedMedication] = useState<Medication | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    dosage: "",
    frequency: "",
  });
  const [showModal, setShowModal] = useState(false);
  const [showModalDelete, setShowModalDelete] = useState(false);

  const { data = [], isLoading, isError } = useQuery<Medication[]>({
    queryKey: ["medications"],
    queryFn: async () => {
      const response = await fetchMedicationsAPI();
      return response || [];
    },
  });

  const createOrUpdateMutation = useMutation({
    mutationFn: async () => {
      if (selectedMedication) {
        return updateMedicationsAPI(selectedMedication.id, formData);
      } else {
        return createMedicationsAPI(formData);
      }
    },
    onSuccess: () => {
      toast.success(`Medication ${selectedMedication ? "updated" : "created"} successfully`);
      queryClient.invalidateQueries({ queryKey: ["medications"] });
      setShowModal(false);
    },
    onError: () => {
      toast.error("Failed to save medication");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteMedicationsAPI(id),
    onSuccess: () => {
      toast.success("Medication deleted");
      queryClient.invalidateQueries({ queryKey: ["medications"] });
      setShowModalDelete(false);
    },
    onError: () => {
      toast.error("Delete failed");
    },
  });

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = () => {
    createOrUpdateMutation.mutate();
  };

  const openEditModal = (medication: Medication) => {
    setSelectedMedication(medication);
    setFormData({
      name: medication.name,
      dosage: medication.dosage,
      frequency: medication.frequency,
    });
    setShowModal(true);
  };

  if (isLoading) return <div className="p-4">Loading medications...</div>;
  if (isError) return <div className="p-4 text-red-500">Error loading medications</div>;

  return (
    <div className="flex flex-col min-h-screen">
      <div className="max-w-6xl mx-auto p-6 w-full">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Medications</h1>
          <button
            onClick={() => {
              setSelectedMedication(null);
              setFormData({ name: "", dosage: "", frequency: "" });
              setShowModal(true);
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow"
          >
            Add Medication
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {data.map((med) => (
            <div key={med.id} className="relative border p-4 rounded-xl bg-white shadow-md text-center">
              <div className="absolute top-2 right-2">
                <button
                  type="button"
                  title="Open medication options"
                  aria-label="Open medication options"
                  onClick={() =>
                    setSelectedMedication(
                      selectedMedication?.id === med.id ? null : med
                    )
                  }
                  className="text-gray-500 hover:text-gray-800"
                >
                  <EllipsisVerticalIcon className="h-5 w-5" />
                </button>


                {selectedMedication?.id === med.id && (
                  <div className="absolute right-0 mt-2 w-28 bg-white border rounded-md shadow-lg z-10">
                    <button
                      onClick={() => openEditModal(med)}
                      className="block w-full text-left px-4 py-2 text-blue-600 hover:bg-gray-100"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        setSelectedMedication(med);
                        setShowModalDelete(true);
                      }}
                      className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-6">
                <h2 className="text-lg font-bold">{med.name}</h2>
                <p className="text-gray-700 text-sm">Dosage: {med.dosage}</p>
                <p className="text-gray-700 text-sm">Frequency: {med.frequency}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Medication Modal */}
      <MedicationPopupModal
        show={showModal}
        handleClose={() => setShowModal(false)}
        medication={selectedMedication}
        formData={formData}
        handleChange={handleFormChange}
        handleSubmit={handleFormSubmit}
      />

      {/* Delete Modal */}
      <DeleteMedicationModal
        show={showModalDelete}
        handleClose={() => setShowModalDelete(false)}
        medication={selectedMedication}
        onDelete={() =>
          selectedMedication && deleteMutation.mutate(selectedMedication.id)
        }
      />
    </div>
  );
};

export default MedicationPage;
