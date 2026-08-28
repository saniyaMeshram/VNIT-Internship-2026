import { Bell, Moon, Search, UserCircle } from "lucide-react";

function Navbar() {
  return (
    <nav className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-8">

      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-xl">
          E
        </div>

        <div>
          <h1 className="text-xl font-bold text-white">
            ExplainMate Pro
          </h1>
          <p className="text-xs text-slate-400">
            AI Programming Learning Platform
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="w-[420px]">
        <div className="bg-slate-800 rounded-xl flex items-center px-4 py-2">
          <Search size={18} className="text-slate-400" />

          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none px-3 text-white w-full"
          />
        </div>
      </div>

      {/* Right Icons */}
      <div className="flex items-center gap-5">

        <button className="hover:text-blue-400">
          <Moon />
        </button>

        <button className="hover:text-blue-400">
          <Bell />
        </button>

        <UserCircle
          size={36}
          className="text-blue-400 cursor-pointer"
        />

      </div>

    </nav>
  );
}

export default Navbar;