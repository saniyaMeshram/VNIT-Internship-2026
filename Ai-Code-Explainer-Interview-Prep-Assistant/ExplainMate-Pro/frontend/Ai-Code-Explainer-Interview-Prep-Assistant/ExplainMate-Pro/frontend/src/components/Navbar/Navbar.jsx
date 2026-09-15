import { Bell, Moon, Search, UserCircle } from "lucide-react";

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-slate-900 border-b border-slate-700">

      {/* Logo */}
      <div className="flex items-center gap-3">
        <span className="text-3xl">🚀</span>

        <h1 className="text-2xl font-bold text-blue-400">
          ExplainMate Pro
        </h1>
      </div>

      {/* Search */}
      <div className="w-96">
        <div className="flex items-center bg-slate-800 rounded-xl px-4 py-2">
          <Search size={18} />
          <input
            className="bg-transparent outline-none px-3 w-full"
            placeholder="Search..."
          />
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-6">

        <Moon className="cursor-pointer" />

        <Bell className="cursor-pointer" />

        <UserCircle size={36} />

      </div>

    </nav>
  );
}

export default Navbar;