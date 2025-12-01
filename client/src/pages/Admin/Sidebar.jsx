import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  CreditCard,
  GraduationCap,
  LogOut,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
  { name: "Students", icon: Users, path: "/admin/students" },
  { name: "Courses", icon: BookOpen, path: "/admin/courses" },
  { name: "Enrollments", icon: GraduationCap, path: "/admin/enrollments" },
  { name: "Payments", icon: CreditCard, path: "/admin/payments" },
];

export default function Sidebar() {
  return (
    <div className="w-64 bg-white shadow-md px-4 py-6 flex flex-col">
      <h2 className="text-2xl font-bold mb-8 text-center">Admin Panel</h2>

      <nav className="space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-200"
              }`
            }
          >
            <item.icon size={20} />
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto">
        <button
          className="flex items-center gap-3 w-full mt-6 px-3 py-2 text-red-600 hover:bg-red-100 rounded-lg"
          onClick={() => {
            localStorage.removeItem("adminToken");
            window.location.href = "/admin/login";
          }}
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </div>
  );
}
