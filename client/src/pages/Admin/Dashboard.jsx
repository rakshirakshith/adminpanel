// client/src/pages/Admin/Dashboard.jsx
import { useEffect, useState } from "react";
import { Users, BookOpen, CreditCard, GraduationCap } from "lucide-react";
import { getAdminStats } from "@/services/adminapi";

function StatCard({ title, value, Icon }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-gray-600">{title}</h3>
        <Icon className="w-6 h-6 text-gray-400" />
      </div>
      <div className="mt-4">
        <div className="text-3xl font-bold">{value}</div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState({
    students: 0,
    courses: 0,
    payments: 0,
    enrollments: 0,
  });

  useEffect(() => {
    async function fetch() {
      try {
        const res = await getAdminStats();
        if (res?.data?.success) setStats(res.data.data);
      } catch (e) {
        console.error(e);
      }
    }
    fetch();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Dashboard Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard title="Total Students" value={stats.students} Icon={Users} />
        <StatCard title="Total Courses" value={stats.courses} Icon={BookOpen} />
        <StatCard title="Total Payments" value={stats.payments} Icon={CreditCard} />
        <StatCard title="Total Enrollments" value={stats.enrollments} Icon={GraduationCap} />
      </div>
    </div>
  );
}
