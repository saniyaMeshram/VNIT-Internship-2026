import {
  LayoutDashboard,
  Code2,
  Brain,
  Bug,
  History,
  Settings,
  BookOpen,
  Sparkles,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menus = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    path: "/",
  },
  {
    title: "Editor",
    icon: Code2,
    path: "/editor",
  },
  {
    title: "AI Code Generator",
    icon: Sparkles,
    path: "/ai-code-generator",
  },
  {
    title: "DSA Problems",
    icon: BookOpen,
    path: "/dsa",
  },
  {
    title: "Interview",
    icon: Brain,
    path: "/interview",
  },
  {
    title: "Quiz",
    icon: Bug,
    path: "/quiz",
  },
  {
    title: "History",
    icon: History,
    path: "/history",
  },
  {
    title: "Settings",
    icon: Settings,
    path: "/settings",
  },
];

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 border-r border-slate-800 p-6">

      <h2 className="text-2xl font-bold text-white mb-8">
        Navigation
      </h2>

      <div className="space-y-3">

        {menus.map((menu) => {
          const Icon = menu.icon;

          return (
            <NavLink
              key={menu.title}
              to={menu.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300
                ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-slate-300 hover:bg-slate-800 hover:text-blue-400"
                }`
              }
            >
              <Icon size={20} />
              <span>{menu.title}</span>
            </NavLink>
          );
        })}

      </div>
    </aside>
  );
}

export default Sidebar;