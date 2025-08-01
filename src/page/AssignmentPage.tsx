"use client";
import React, { ChangeEvent, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { EllipsisVerticalIcon } from "lucide-react";
import {
  createAssignmentAPI,
  deleteAssignmentAPI,
  fetchAssignmentsAPI,
  updateAssignmentAPI,
} from "../service/assignment-apis";
import AssignmentPopupModal from "../components/model/AssignmentPopupModal";
import DeleteAssignmentModal from "../components/model/DeleteAssignmentModal";
import { fetchMedicationsAPI } from "../service/medication-apis";
import { fetchPatientsAPI } from "../service/patients-apis";

type AssignmentFormData = {
  patientId: number | "";
  medicationId: number | "";
  startDate: string;
  endDate: string;
};

const AssignmentPage = () => {
  const queryClient = useQueryClient();

  const [selectedAssignment, setSelectedAssignment] = useState<any | null>(null);
  const [formData, setFormData] = useState<AssignmentFormData>({
    patientId: "",
    medicationId: "",
    startDate: "",
    endDate: "",
  });

  const [showModal, setShowModal] = useState(false);
  const [showModalDelete, setShowModalDelete] = useState(false);

  const { data = [], isLoading, isError } = useQuery<any[]>({
    queryKey: ["assignments"],
    queryFn: fetchAssignmentsAPI,
  });

  const createOrUpdateMutation = useMutation({
    mutationFn: async () => {
      const payload = {
        ...formData,
        patientId: formData.patientId === "" ? null : Number(formData.patientId),
        medicationId: formData.medicationId === "" ? null : Number(formData.medicationId),
      };

      if (selectedAssignment?.id) {
        return updateAssignmentAPI(selectedAssignment.id, payload);
      } else {
        return createAssignmentAPI(payload);
      }
    },
    onSuccess: () => {
      toast.success(`Assignment ${selectedAssignment ? "updated" : "created"} successfully`);
      queryClient.invalidateQueries({ queryKey: ["assignments"] });
      setShowModal(false);
    },
    onError: () => {
      toast.error("Failed to save assignment");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteAssignmentAPI(id),
    onSuccess: () => {
      toast.success("Assignment deleted");
      queryClient.invalidateQueries({ queryKey: ["assignments"] });
      setShowModalDelete(false);
    },
    onError: () => {
      toast.error("Delete failed");
    },
  });

  const openEditModal = (assignment: any) => {
    setSelectedAssignment(assignment);
    setFormData({
      patientId: Number(assignment.patientId),
      medicationId: Number(assignment.medicationId),
      startDate: assignment.startDate.split("T")[0],
      endDate: assignment.endDate.split("T")[0],
    });
    setShowModal(true);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "patientId" || name === "medicationId" ? (value === "" ? "" : Number(value)) : value,
    }));
  };

  const handleSubmit = () => {
    createOrUpdateMutation.mutate();
  };


  const { data: patients = [] } = useQuery({
  queryKey: ['patients'],
  queryFn: fetchPatientsAPI,
});

const { data: medications = [] } = useQuery({
  queryKey: ['medications'],
  queryFn: fetchMedicationsAPI,
});



  if (isLoading) return <div className="p-4">Loading assignments...</div>;
  if (isError) return <div className="p-4 text-red-500">Error loading assignments</div>;

  return (
    <div className="flex flex-col min-h-screen">
      <div className="max-w-6xl mx-auto p-6 w-full">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Assignments</h1>
          <button
            onClick={() => {
              setSelectedAssignment(null);
              setFormData({
                patientId: "",
                medicationId: "",
                startDate: "",
                endDate: "",
              });
              setShowModal(true);
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow"
          >
            Add Assignment
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {data.map((assign) => (
            <div key={assign.id} className="relative border p-4 rounded-xl bg-white shadow-md text-center">
              <div className="absolute top-2 right-2">
               <button
  type="button"
  title="More options" // ✅ Tooltip + accessibility
  onClick={() =>
    setSelectedAssignment(
      selectedAssignment?.id === assign.id ? null : assign
    )
  }
  className="text-gray-500 hover:text-gray-800"
>
  <EllipsisVerticalIcon className="h-5 w-5" />
</button>


                {selectedAssignment?.id === assign.id && (
                  <div className="absolute right-0 mt-2 w-28 bg-white border rounded-md shadow-lg z-10">
                    <button
                      onClick={() => openEditModal(assign)}
                      className="block w-full text-left px-4 py-2 text-blue-600 hover:bg-gray-100"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => {
                        setSelectedAssignment(assign);
                        setShowModalDelete(true);
                      }}
                      className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-6 p-4 border rounded shadow bg-white">
                <h2 className="text-lg font-bold mb-2">Patient: {assign?.patient?.name}</h2>
                <p className="text-gray-700 text-sm mb-1">Email: {assign?.patient?.email}</p>
                <p className="text-gray-700 text-sm mb-1">DOB: {new Date(assign?.patient?.dob).toLocaleDateString()}</p>
                <hr className="my-3" />
                <h3 className="text-md font-semibold mb-1">Medication Info</h3>
                <p className="text-gray-700 text-sm mb-1">ID: {assign?.medication?.id}</p>
                <p className="text-gray-700 text-sm mb-1">Name: {assign?.medication?.name}</p>
                <p className="text-gray-700 text-sm mb-1">Dosage: {assign?.medication?.dosage}</p>
                <p className="text-gray-700 text-sm mb-3">Frequency: {assign?.medication?.frequency}</p>
                <hr className="my-3" />
                <p className="text-gray-700 text-sm">Start: {new Date(assign?.startDate).toLocaleDateString()}</p>
                <p className="text-gray-700 text-sm">End: {new Date(assign?.endDate).toLocaleDateString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>




<AssignmentPopupModal
  show={showModal}
  handleClose={() => setShowModal(false)}
  assignment={selectedAssignment}
  formData={formData}
  handleChange={handleChange}
  handleSubmit={handleSubmit}
  patients={patients} // ✅ Add this
  medications={medications} // ✅ Add this
/>


      {/* Delete Modal */}
      <DeleteAssignmentModal
        show={showModalDelete}
        handleClose={() => setShowModalDelete(false)}
        assignment={selectedAssignment}
        onDelete={() =>
          selectedAssignment?.id && deleteMutation.mutate(selectedAssignment.id)
        }
      />
    </div>
  );
};

export default AssignmentPage;
