import { Link } from 'react-router-dom';
import { Search, Bell, User } from "lucide-react";

function Navbar() {
  // Simulating an authenticated user state for Screen 2
  const isLoggedIn = true; 

  return (
    <header className="bg-white border-b border-[#E0E3FF] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo wrapped with a Home link */}
        <div>
          <Link to="/" className="text-3xl font-black tracking-tight text-blue-600">
            Stack<span className="text-[#2D3142]">It</span>
          </Link>
        </div>

        {/* Desktop Search Bar */}
        <div className="hidden md:flex flex-1 justify-center px-10">
          <div className="relative w-full max-w-xl">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />
            <input
              type="text"
              placeholder="Search questions..."
              className="w-full border border-gray-300 rounded-full py-2.5 pl-12 pr-4
                         focus:outline-none focus:ring-2 focus:ring-blue-500
                         focus:border-blue-500 transition"
            />
          </div>
        </div>

        {/* Right Side Controls: Authenticated vs Unauthenticated */}
        <div className="flex items-center gap-5">
          {isLoggedIn ? (
            <>
              {/* Home Navigation Link */}
              <Link 
                to="/" 
                className="font-semibold text-sm text-blue-600 hover:text-blue-700 transition"
              >
                Home
              </Link>
              
              {/* Notification Icon Component with indicator badge */}
              <button className="p-2 text-gray-500 transition rounded-full hover:bg-gray-100 relative">
                <Bell size={22} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              
              {/* Profile Avatar Icon Component */}
              <div className="flex items-center justify-center w-9 h-9 rounded-full bg-blue-600 text-white cursor-pointer transition shadow-sm hover:bg-blue-700">
                <User size={18} />
              </div>
            </>
          ) : (
            /* Fallback to original Login button if unauthenticated */
            <button
              className="bg-blue-600 text-white px-5 py-2 rounded-lg
                         hover:bg-blue-700 transition duration-200
                         font-medium shadow-sm"
            >
              Login
            </button>
          )}
        </div>

      </div>

      {/* Mobile Search Bar Component */}
      <div className="md:hidden px-6 pb-4">
        <div className="relative">
          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
          />
          <input
            type="text"
            placeholder="Search questions..."
            className="w-full border border-gray-300 rounded-full py-2.5 pl-12 pr-4
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </header>
  );
}

export default Navbar;