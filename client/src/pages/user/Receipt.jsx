// client/src/pages/User/Receipt.jsx
import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPaymentById } from "../../services/payment.service";
import { getEnrollmentById } from "../../services/enrollment.service";
import { getCourseById } from "../../services/course.service";
import { getStudentById } from "../../services/student.service";
import toast from "react-hot-toast";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";

function formatCurrency(value) {
  const n = Number(value) || 0;
  return n.toLocaleString("en-IN", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  });
}

export default function Receipt() {
  const { paymentId } = useParams();
  const navigate = useNavigate();

  const [payment, setPayment] = useState(null);
  const [enrollment, setEnrollment] = useState(null);
  const [course, setCourse] = useState(null);
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(false);

  const receiptRef = useRef();

  useEffect(() => {
    if (!paymentId) {
      toast.error("Missing payment id");
      navigate("/student/dashboard");
      return;
    }

    async function load() {
      setLoading(true);
      try {
        const p = await getPaymentById(paymentId);
        setPayment(p);

        if (p?.enrollmentId) {
          const en = await getEnrollmentById(p.enrollmentId);
          setEnrollment(en);

          const studentId = en?.studentId ?? p?.studentId;

          if (en?.courseId) {
            const c = await getCourseById(en.courseId);
            setCourse(c);
          }
          if (studentId) {
            const s = await getStudentById(studentId);
            setStudent(s);
          }
        } else {
          if (p?.studentId) setStudent(await getStudentById(p.studentId));
          if (p?.courseId) setCourse(await getCourseById(p.courseId));
        }
      } catch (err) {
        console.error(err);
        toast.error("Failed to load receipt");
      }
      setLoading(false);
    }

    load();
  }, [paymentId]);

  async function downloadPDF() {
    try {
      const toastId = toast.loading("Generating PDF…");

      const canvas = await html2canvas(receiptRef.current, {
        scale: 2,
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "pt", "a4");

      const pageWidth = pdf.internal.pageSize.getWidth();
      const imgWidth = canvas.width;
      const ratio = pageWidth / imgWidth;

      pdf.addImage(
        imgData,
        "PNG",
        0,
        0,
        pageWidth,
        canvas.height * ratio
      );

      pdf.save(`receipt-${paymentId}.pdf`);
      toast.dismiss(toastId);
      toast.success("PDF downloaded!");
    } catch (err) {
      console.error(err);
      toast.error("PDF failed");
    }
  }

  if (loading || !payment) {
    return (
      <div className="text-center py-10 text-gray-500">
        Loading receipt…
      </div>
    );
  }

  const amount = Number(payment.amount) || 0;
  const gstRate = 0.18;
  const gstAmount = Math.round(amount * gstRate);
  const subtotal = Math.round(amount - gstAmount);
  const paidOn = payment.createdAt
    ? new Date(payment.createdAt).toLocaleString()
    : "—";

  const studentId = enrollment?.studentId ?? payment?.studentId ?? "—";

  const logoUrl = "/logo.png";
  const fallbackLogoSvg = `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="48"><rect rx="8" width="160" height="48" fill="%234F46E5"/><text x="16" y="32" font-family="Arial" font-size="18" fill="#fff">MyAcademy</text></svg>`
  )}`;

  const receiptUrl = `${window.location.origin}/student/receipt/${paymentId}`;
  const qrUrl = `https://chart.googleapis.com/chart?cht=qr&chs=150x150&chl=${encodeURIComponent(
    receiptUrl
  )}`;

  return (
    <div className="max-w-3xl mx-auto py-10">
      {/* HEADER BUTTONS */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-slate-800">Payment Receipt</h1>

        <div className="flex gap-3">
          <button
            onClick={() => navigate("/student/dashboard")}
            className="px-4 py-2 border rounded-lg bg-white/40 backdrop-blur-md"
          >
            Back
          </button>

          <button
            onClick={downloadPDF}
            className="glass-button px-5 py-2 rounded-lg"
          >
            Download PDF
          </button>
        </div>
      </div>

      {/* RECEIPT CARD */}
      <div
        ref={receiptRef}
        className="glass-card p-8 shadow-xl border border-white/30"
      >
        {/* HEADER */}
        <div className="flex justify-between items-center mb-8">
          {/* LOGO */}
          <div className="flex items-center gap-4">
            <img
              src={logoUrl}
              onError={(e) => (e.target.src = fallbackLogoSvg)}
              alt="logo"
              className="h-12"
            />
            <div className="text-sm text-slate-600">www.myacademy.example</div>
          </div>

          <div className="text-right text-sm text-slate-700">
            <div>Receipt ID: <strong>{payment.id}</strong></div>
            <div>Paid on: <strong>{paidOn}</strong></div>
          </div>
        </div>

        {/* BILLING DETAILS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-6">
          {/* Billed To */}
          <div>
            <h3 className="text-xs text-slate-500 mb-2 uppercase">Billed To</h3>

            <div className="space-y-1 text-sm">
              <div><strong>Student ID:</strong> {studentId}</div>
              <div><strong>Name:</strong> {student?.name}</div>
              <div><strong>Email:</strong> {student?.email}</div>
              {student?.phone && (
                <div><strong>Phone:</strong> {student.phone}</div>
              )}
            </div>
          </div>

          {/* Payment Info */}
          <div>
            <h3 className="text-xs text-slate-500 mb-2 uppercase">
              Payment Info
            </h3>

            <div className="space-y-1 text-sm">
              <div>
                <strong>Amount: </strong>₹{formatCurrency(amount)}
              </div>

              <div>
                <strong>Method: </strong>{payment.method}
              </div>

              {/* STATUS BADGE */}
              <div className="flex items-center gap-2 mt-1">
                <strong>Status:</strong>

                {payment.status === "paid" && (
                  <span className="px-3 py-1 rounded-lg bg-green-600/20 text-green-700 font-medium text-xs">Paid</span>
                )}

                {payment.status === "pending" && (
                  <span className="px-3 py-1 rounded-lg bg-yellow-500/20 text-yellow-700 font-medium text-xs">Pending</span>
                )}

                {payment.status === "failed" && (
                  <span className="px-3 py-1 rounded-lg bg-red-600/20 text-red-700 font-medium text-xs">Failed</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* COURSE DETAILS */}
        <div className="mb-6">
          <h3 className="text-xs text-slate-500 mb-2 uppercase">Course</h3>
          <div className="font-semibold text-slate-800">
            {course?.title}
          </div>
          <div className="text-sm text-slate-600">{course?.description}</div>
        </div>

        {/* PRICE BREAKDOWN */}
        <div className="flex justify-end mb-8">
          <div className="bg-white/40 backdrop-blur-md p-4 rounded-lg shadow border border-white/30 w-72 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Course Fee</span>
              <span>₹{formatCurrency(subtotal)}</span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-slate-600">GST (18%)</span>
              <span>₹{formatCurrency(gstAmount)}</span>
            </div>

            <div className="border-t pt-2 flex justify-between font-semibold">
              <span>Total Paid</span>
              <span>₹{formatCurrency(amount)}</span>
            </div>
          </div>
        </div>

        {/* SIGNATURE + QR */}
        <div className="flex justify-between items-end mt-8">
          {/* Signature */}
          <div>
            <div className="border-t border-slate-700 w-40 mb-1"></div>
            <div className="text-sm text-slate-600">Authorized Signature</div>
            <div className="text-xs text-slate-500">MyAcademy Institute</div>
          </div>

          {/* QR Code */}
          <div className="text-right">
            <img
              src={qrUrl}
              alt="QR Code"
              className="w-28 h-28 border rounded-lg p-2 bg-white"
            />
            <div className="text-xs text-slate-500 mt-1">Scan to verify</div>
          </div>
        </div>

        <div className="border-t pt-4 mt-8 text-sm text-slate-600">
          For support, contact support@myacademy.example
        </div>
      </div>
    </div>
  );
}
