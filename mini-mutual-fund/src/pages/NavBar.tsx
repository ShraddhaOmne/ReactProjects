// src/components/NavBar.tsx
import "../css/output.css";
import { Link, useLocation } from "react-router-dom";

function NavBar() {
    const location = useLocation();

    const isLogin = true;

    const navLinks = [
        { name: "Home", path: "/" },
        { name: isLogin ? "Place Order" : "Login", path: isLogin ? "/place-order" : "/login" },
        { name: "Order Book", path: "/order-book" },
    ];

    return (
        <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur 
      dark:border-gray-800 dark:bg-gray-900/80">
            <div className="mx-auto flex h-16 max-w-screen-xl items-center justify-center px-6">
                {/* Logo on the left with absolute positioning */}
                <Link to="/" className="absolute left-6 flex items-center">
                    <img src="/vite.svg" alt="Logo" className="h-8 w-auto" />
                    <span className="ml-2 text-xl font-semibold text-gray-900 dark:text-white">
                        Spanlet
                    </span>
                </Link>

                {/* Links centered */}
                <ul className="flex items-center gap-8 text-gray-700 dark:text-gray-200">
                    {navLinks.map((link) => (
                        <li key={link.path}>
                            <Link
                                to={link.path}
                                className={`hover:text-blue-600 dark:hover:text-blue-400 transition ${location.pathname === link.path
                                        ? "font-semibold text-blue-600 dark:text-blue-400"
                                        : ""
                                    }`}
                            >
                                {link.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

        </nav>
    );
}

export default NavBar;
