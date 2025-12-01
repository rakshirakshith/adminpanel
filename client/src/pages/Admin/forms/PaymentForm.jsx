// client/src/pages/Admin/forms/PaymentForm.jsx
import { useForm } from "react-hook-form";

export default function PaymentForm({ open, onClose, onSubmit, defaultValues, students = [], courses = [] }) {
  const { register, handleSubmit } = useForm({ defaultValues });

  const submit = (data) => onSubmit(data);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="bg-white rounded p-6 w-full max-w-md z-10">
        <h3 className="text-lg font-semibold mb-4">{defaultValues?._id ? "Edit Payment" : "Add Payment"}</h3>
        <form onSubmit={handleSubmit(submit)} className="space-y-3">
          <div>
            <label className="block text-sm">Student</label>
            <select {...register("studentId")} className="w-full border px-3 py-2 rounded">
              <option value="">Select student</option>
              {students.map((s) => (
                <option key={s._id || s.id} value={s._id || s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm">Course</label>
            <select {...register("courseId")} className="w-full border px-3 py-2 rounded">
              <option value="">Select course</option>
              {courses.map((c) => (
                <option key={c._id || c.id} value={c._id || c.id}>{c.title}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm">Amount</label>
            <input {...register("amount")} className="w-full border px-3 py-2 rounded" />
          </div>

          <div>
            <label className="block text-sm">Status</label>
            <select {...register("status")} className="w-full border px-3 py-2 rounded">
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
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
