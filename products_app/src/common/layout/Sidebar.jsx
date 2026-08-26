import { NavLink } from "react-router-dom";

function Sidebar() {

  const linkClass = ({ isActive }) =>
    `block px-4 py-3 rounded-lg transition ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-gray-700 hover:bg-gray-100"
    }`;

  return (
    <aside className="w-64 bg-white border-r min-h-[calc(100vh-64px)] p-4">
      <div className="space-y-2">

        <NavLink
          to="/products"
          className={linkClass}
          end
        >
          Products
        </NavLink>

        <NavLink
          to="/products/create"
          className={linkClass}
        >
          Add Product
        </NavLink>

      </div>
    </aside>
  );
}

export default Sidebar;