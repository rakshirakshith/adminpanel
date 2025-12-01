// client/src/pages/Admin/forms/StudentForm.jsx
import { useForm } from "react-hook-form";

export default function StudentForm({ open, onClose, onSubmit, defaultValues }) {
  const { register, handleSubmit, reset } = useForm({
    defaultValues,
  });

  const submit = (data) => {
    onSubmit(data);
    reset();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="bg-white rounded p-6 w-full max-w-md z-10">
        <h3 className="text-lg font-semibold mb-4">{defaultValues?._id ? "Edit Student" : "Add Student"}</h3>
        <form onSubmit={handleSubmit(submit)} className="space-y-3">
          <div>
            <label className="block text-sm">Name</label>
            <input {...register("name")} className="w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label className="block text-sm">Email</label>
            <input {...register("email")} className="w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label className="block text-sm">Phone</label>
            <input {...register("phone")} className="w-full border px-3 py-2 rounded" />
          </div>
          <div className="flex gap-2 mt-4">
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Save</button>
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
