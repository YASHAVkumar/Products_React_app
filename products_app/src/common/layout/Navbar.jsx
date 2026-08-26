import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="h-16 bg-white border-b flex items-center justify-between px-6">

            <Link
                to="/products"
                className="text-xl font-bold text-gray-800"
            >
                Products Web
            </Link>

            <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600">
                    Admin
                </span>

                <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
                    A
                </div>
            </div>

        </nav>
    );
}

export default Navbar;