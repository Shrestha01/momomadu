import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className=" text-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        {/* Logo on the right */}
        <div className="flex items-center">
          <img
            src="/logo.png" // replace with your logo path
            alt="Logo"
            className="h-10 w-auto"
          />
        </div>
        {/* Navigation links on the left */}
        <ul className="flex space-x-6 text-lg font-medium">
          <li>
            <Link
              to="/"
              className="hover:text-blue-400 transition duration-200"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className="hover:text-blue-400 transition duration-200"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className="hover:text-blue-400 transition duration-200"
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
