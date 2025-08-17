import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Menu, X, Code2, FileText, Mic, BarChart2, User } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
} from "@/components/ui/navigation-menu";

const features = [
  {
    icon: <Code2 size={24} className="text-emerald-400" />,
    title: "Quiz Practice",
    description:
      "Practice with a wide range of coding quizzes designed to improve your problem-solving speed and accuracy.",
    link: "/quiz",
  },
  {
    icon: <FileText size={24} className="text-emerald-400" />,
    title: "Resume Builder",
    description:
      "Create professional, ATS-optimized resumes with AI guidance that highlights your strengths.",
    link: "/resume",
  },
  {
    icon: <Mic size={24} className="text-emerald-400" />,
    title: "Mock Interviews",
    description:
      "Simulate real technical interviews with AI-powered feedback to boost your confidence and skills.",
    link: "/selectRole",
  },
  {
    icon: <BarChart2 size={24} className="text-emerald-400" />,
    title: "Dashboard & Analytics",
    description:
      "Monitor your performance with detailed analytics including quiz results, interview feedback, and progress tracking.",
    link: "/dashboard",
  },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const user = JSON.parse(localStorage.getItem("user"));
  const [profileOpen, setProfileOpen] = useState(false);

  const navigate = useNavigate();
  // Check auth status on mount and on storage change (optional)
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);

    // Optional: listen for changes in localStorage from other tabs
    const handleStorageChange = () => {
      setIsLoggedIn(!!localStorage.getItem("token"));
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setIsOpen(false);
    // optionally redirect user to homepage or login page here
  };

  return (
    <header className="w-full bg-black/60 backdrop-blur-md shadow-sm fixed top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold text-emerald-500 cursor-pointer">
          InterviewPrep
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-6">
          {[
            { page: "Home", link: "/" },
            { page: "About", link: "/about" },
            { page: "contact", link: "/contact" },
          ].map((item) => (
            <div key={item} className="relative group">
              <Link
                to={item.link}
                smooth={true}
                duration={500}
                offset={-70}
                className="text-white font-medium cursor-pointer hover:text-emerald-400"
              >
                {item.page}
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-emerald-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200" />
              </Link>
            </div>
          ))}

          {/* Features Dropdown */}
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="hover:text-emerald-600 font-medium text-lg">
                  Features
                </NavigationMenuTrigger>
                <NavigationMenuContent className="bg-white p-4 shadow-lg rounded-lg">
                  <ul className="grid gap-3 w-[400px] md:w-[500px] md:grid-cols-2">
                    {features.map((feature) => (
                      <li
                        key={feature.title}
                        onClick={() => navigate(feature.link)}
                        className="flex items-start gap-3 p-3 rounded-md hover:bg-gray-100 transition-all cursor-pointer"
                      >
                        <div className="text-emerald-400">{feature.icon}</div>
                        <div>
                          <p className="font-semibold text-gray-800">
                            {feature.title}
                          </p>
                          <p className="text-sm text-gray-600">
                            {feature.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </nav>

        {/* Auth Buttons & Profile */}
        <div className="hidden md:flex gap-4 items-center">
          {!isLoggedIn && (
            <>
              <Button variant="outline">Login</Button>
              <Button className="bg-emerald-500 text-white hover:bg-emerald-600">
                Get Started
              </Button>
            </>
          )}

          {isLoggedIn && (
            <>
              {/* Profile Dropdown or simple Profile Button */}
              <div className="relative group">
                <button className="flex items-center text-white font-semibold cursor-pointer hover:text-emerald-400 gap-2">
                  <User size={20} />
                  {user.name}
                </button>

                {/* Example dropdown for Profile */}
                <div className="absolute right-0 mt-2 w-40 bg-white rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto">
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-800"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: "auto" }}
          className="md:hidden px-6 pb-4 bg-white border-t"
        >
          <div className="flex flex-col gap-4">
            {["Home", "About", "Contact"].map((item) => (
              <Link
                key={item}
                to={item.toLowerCase()}
                smooth={true}
                duration={500}
                offset={-70}
                className="text-gray-800 font-medium cursor-pointer"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </Link>
            ))}

            {!isLoggedIn && (
              <>
                <Button variant="outline">Login</Button>
                <Button className="bg-emerald-500 text-white hover:bg-emerald-600">
                  Get Started
                </Button>
              </>
            )}

            {isLoggedIn && (
              <>
                <button
                  onClick={handleLogout}
                  className="text-red-600 font-semibold"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Navbar;
