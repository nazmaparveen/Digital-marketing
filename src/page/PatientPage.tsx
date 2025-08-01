"use client";
import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { EllipsisVerticalIcon } from "lucide-react";
import DeleteModal from "../components/model/DeleteModel";
import PopUpModal from "../components/model/popup-model";
import {
  createPatientAPI,
  deletePatientAPI,
  fetchPatientsAPI,
  updatePatientAPI,
} from "../service/patients-apis";

// types/patient.ts
type Patient = {
  id: number;
  name: string;
  email: string;
  dob: string;
};

const PatientPage = () => {
  const queryClient = useQueryClient();
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", dob: "" });
  const [showModal, setShowModal] = useState(false);
  const [showModalDelete, setShowModalDelete] = useState(false);

  // ✅ Fetch patients
  const { data = [], isLoading, isError } = useQuery<Patient[]>({
    queryKey: ["patients"],
    queryFn: async () => {
      const response = await fetchPatientsAPI();
      return response || [];
    },
  });

  // ✅ Update mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) =>
      createPatientAPI({ id, data }),
    onSuccess: () => {
      toast.success("Patient updated successfully");
      setShowModal(false);
      queryClient.invalidateQueries({ queryKey: ["patients"] });
    },
    onError: () => toast.error("Failed to update patient"),
  });

  // ✅ Delete mutation
  const deleteMutation = useMutation({
    mutationFn: (id: number) => deletePatientAPI(id),
    onSuccess: () => {
      toast.success("Patient deleted successfully");
      setShowModalDelete(false);
      queryClient.invalidateQueries({ queryKey: ["patients"] });
    },
    onError: () => toast.error("Failed to delete patient"),
  });

  // ✅ Edit form submit
  const handleEditSubmit = () => {
    if (selectedPatient) {
      updateMutation.mutate({
        id: selectedPatient.id,
        data: formData,
      });
    }
  };

  // ✅ Input change
  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Open edit modal
  const openEditModal = (patient: Patient) => {
    setSelectedPatient(patient);
    setFormData({
      name: patient.name,
      email: patient.email,
      dob: patient.dob.split("T")[0], // Remove time part
    });
    setShowModal(true);
  };

  if (isLoading) return <div className="p-4">Loading patients...</div>;
  if (isError) return <div className="p-4 text-red-500">Failed to load patients.</div>;

  return (
    <div className="flex flex-col min-h-screen">
      <div className="max-w-6xl mx-auto p-6 w-full">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Patients</h1>
          <button
            onClick={() => {
              setSelectedPatient(null);
              setFormData({ name: "", email: "", dob: "" });
              setShowModal(true);
            }}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md"
          >
            Add Patient
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {data.map((patient) => (
            <div
              key={patient.id}
              className="relative border rounded-xl shadow-md p-4 flex flex-col items-center text-center bg-white"
            >
              {/* Dropdown Button */}
              <div className="absolute top-2 right-2">
                <button
                  type="button"
                  aria-label="Open patient options"
                  onClick={() =>
                    setSelectedPatient(
                      selectedPatient?.id === patient.id ? null : patient
                    )
                  }
                  className="text-gray-500 hover:text-gray-700"
                >
                  <EllipsisVerticalIcon className="h-5 w-5" />
                </button>

                {selectedPatient?.id === patient.id && (
                  <div className="absolute right-0 mt-2 w-28 bg-white border rounded-md shadow-lg z-10">
                    <button
                      onClick={() => openEditModal(patient)}
                      className="block w-full text-left px-4 py-2 text-sm text-blue-500 hover:bg-gray-100"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        setSelectedPatient(patient);
                        setShowModalDelete(true);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-pink-600 hover:bg-gray-100"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-6">
                <h2 className="text-lg font-bold">{patient.name}</h2>
                <p className="text-gray-700 text-sm mt-1">{patient.email}</p>
                <p className="text-gray-700 text-sm">DOB: {patient.dob}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ✅ Edit Modal */}
      <PopUpModal
        show={showModal}
        handleClose={() => setShowModal(false)}
        patient={selectedPatient}
        formData={formData}
        handleChange={handleEditChange}
        handleSubmit={handleEditSubmit}
      />

      {/* ✅ Delete Modal */}
      <DeleteModal
        show={showModalDelete}
        handleClose={() => setShowModalDelete(false)}
        patient={selectedPatient}
        onDelete={() => selectedPatient && deleteMutation.mutate(selectedPatient.id)}
      />
    </div>
  );
};

export default PatientPage;
