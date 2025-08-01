import { ChangeEvent } from "react";

interface Props {
  show: boolean;
  handleClose: () => void;
  patient:any;
  formData: {
    name: string;
    email: string;
    dob: string;
  };
  handleChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: () => void;
}

const PopUpModal = ({
  show,
  handleClose,
  patient,
  formData,
  handleChange,
  handleSubmit,
}: Props) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg">
        <h2 className="text-xl font-bold mb-4">
          {patient ? "Edit Patient" : "Add Patient"}
        </h2>
        <form onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}>
          <div className="mb-4">
        <label htmlFor="name" className="block mb-1 font-medium">Name</label>
<input
  id="name"
  name="name"
  type="text"
  value={formData.name}
  onChange={handleChange}
  className="w-full border px-3 py-2 rounded"
  required
/>

          </div>
          <div className="mb-4">
            <label className="block mb-1 font-medium">Email</label>
       <input
  aria-label="Name"
  name="name"
  type="text"
  value={formData.name}
  onChange={handleChange}
  className="w-full border px-3 py-2 rounded"
  required
/>

          </div>
          <div className="mb-4">
            <label className="block mb-1 font-medium">DOB</label>
         <input
  placeholder="Enter name"
  name="name"
  type="text"
  value={formData.name}
  onChange={handleChange}
  className="w-full border px-3 py-2 rounded"
  required
/>

          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleClose}
              className="mr-2 bg-gray-300 px-4 py-2 rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              {patient ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PopUpModal;
