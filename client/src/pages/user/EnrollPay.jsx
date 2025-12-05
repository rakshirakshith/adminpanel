import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { createEnrollment, getEnrollmentsByStudent } from "../../services/enrollment.service";
import { createPayment } from "../../services/payment.service";
import { getCourseById } from "../../services/course.service";
import toast from "react-hot-toast";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function EnrollPay() {
  const query = useQuery();
  const navigate = useNavigate();

  const courseId = query.get("courseId");
  const enrollmentIdFromQuery = query.get("enrollmentId") || null;

  const studentToken = typeof window !== "undefined" && localStorage.getItem("studentToken");

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [processingPay, setProcessingPay] = useState(false);
  const [existingEnrollment, setExistingEnrollment] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("card");

  useEffect(() => {
    if (!studentToken) {
      toast.error("Please login to enroll");
      navigate("/user/login");
      return;
    }
    if (!courseId) {
      toast.error("Missing courseId");
      navigate("/courses");
      return;
    }

    async function load() {
      setLoading(true);
      try {
        const c = await getCourseById(courseId);
        setCourse(c);

        const enrolls = await getEnrollmentsByStudent(studentToken);
        const found = (enrolls || []).find((e) => String(e.courseId) === String(courseId));
        if (found) setExistingEnrollment(found);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load enrollment data");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [studentToken, courseId, navigate]);

  async function handleEnrollAndPay() {
    if (!course) {
      toast.error("Course not loaded");
      return;
    }

    // If existing enrollment -> create payment only
    if (existingEnrollment) {
      setProcessingPay(true);
      const toastId = toast.loading("Processing payment...");
      try {
        const payload = {
          enrollmentId: existingEnrollment.id ?? existingEnrollment._id,
          amount: course.price ?? 0,
          method: paymentMethod,
          createdAt: new Date().toISOString(),
        };

        const payment = await createPayment(payload);
        toast.dismiss(toastId);

        if (payment && (payment.id ?? payment._id)) {
          toast.success("Payment successful");
          navigate(`/student/receipt/${payment.id ?? payment._id}`);
          return;
        }

        toast.error("Payment failed");
      } catch (err) {
        console.error(err);
        toast.dismiss(toastId);
        toast.error("Payment failed");
      } finally {
        setProcessingPay(false);
      }
      return;
    }

    // New enrollment + payment
    setProcessingPay(true);
    const toastId = toast.loading("Creating enrollment & processing payment...");
    try {
      const enrollmentPayload = {
        studentId: studentToken,
        courseId,
        createdAt: new Date().toISOString(),
      };

      const enrollment = await createEnrollment(enrollmentPayload);
      if (!enrollment || !(enrollment.id ?? enrollment._id)) {
        toast.dismiss(toastId);
        toast.error("Failed to create enrollment");
        setProcessingPay(false);
        return;
      }

      const paymentPayload = {
        enrollmentId: enrollment.id ?? enrollment._id,
        amount: course.price ?? 0,
        method: paymentMethod,
        createdAt: new Date().toISOString(),
      };

      const payment = await createPayment(paymentPayload);
      toast.dismiss(toastId);

      if (!payment || !(payment.id ?? payment._id)) {
        toast.error("Enrollment saved but payment failed");
        navigate("/student/dashboard");
        setProcessingPay(false);
        return;
      }

      toast.success("Enrolled and payment successful");
      navigate(`/student/receipt/${payment.id ?? payment._id}`);
    } catch (err) {
      console.error(err);
      toast.dismiss(toastId);
      toast.error("Enroll / Payment failed");
    } finally {
      setProcessingPay(false);
    }
  }

  if (loading || !course) {
    return (
      <div className="text-center py-8 text-gray-500">
        <div className="w-8 h-8 mx-auto animate-spin border rounded-full border-t-indigo-600"></div>
        <div className="mt-2">Preparing checkout…</div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto glass-card p-6">
      <h2 className="text-xl font-semibold mb-4">Enroll & Pay</h2>

      <div className="mb-4">
        <div className="text-lg font-medium">{course.title}</div>
        <div className="text-sm text-slate-600">{course.description}</div>
        <div className="mt-2 text-2xl font-bold text-indigo-600">₹{course.price ?? 0}</div>
      </div>

      {existingEnrollment && (
        <div className="mb-4 p-3 rounded border bg-yellow-50 text-yellow-800">
          You are already enrolled in this course (Enrollment ID: {existingEnrollment.id ?? existingEnrollment._id}).
          You can make a payment or view it from your dashboard.
        </div>
      )}

      <div className="mb-4">
        <label className="block mb-2 font-medium">Payment method</label>
        <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} className="w-full border rounded-lg px-4 py-2 bg-white/40 backdrop-blur-lg">
          <option value="card">Card</option>
          <option value="upi">UPI</option>
          <option value="netbanking">Netbanking</option>
          <option value="cod">Cash on delivery</option>
        </select>
      </div>

      <div className="flex items-center gap-3">
        <button onClick={handleEnrollAndPay} className="glass-button px-4 py-2 rounded-lg" disabled={processingPay}>
          {processingPay ? "Processing…" : existingEnrollment ? "Pay Now" : "Enroll & Pay"}
        </button>

        <button onClick={() => navigate(-1)} className="px-3 py-2 border rounded-lg">
          Cancel
        </button>
      </div>
    </div>
  );
}
