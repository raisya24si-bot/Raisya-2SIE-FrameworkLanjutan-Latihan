import { NavLink } from "react-router-dom";
import {
  MdDashboard,
  MdShoppingBag,
  MdPeople,
  MdError,
} from "react-icons/md";
import { FaPlus } from "react-icons/fa";

export default function Sidebar() {
  const menuClass = ({ isActive }) =>
    `flex items-center rounded-xl p-4 font-medium transition ${
      isActive
        ? "bg-green-200 text-green-500 font-extrabold"
        : "text-gray-600 hover:bg-green-200 hover:text-green-500 hover:font-extrabold"
    }`;

  return (
    <div className="flex min-h-screen w-90 flex-col bg-white p-10 shadow-lg">
      <div className="flex flex-col">
        <span className="font-poppins text-[48px] text-gray-900">
          Sedap <b className="text-green-500">.</b>
        </span>
        <span className="font-semibold text-gray-400">
          Modern Admin Dashboard
        </span>
      </div>

      <div className="mt-10">
        <ul className="space-y-3">
          <li>
            <NavLink to="/" className={menuClass}>
              <MdDashboard className="mr-4 text-xl" />
              Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink to="/orders" className={menuClass}>
              <MdShoppingBag className="mr-4 text-xl" />
              Orders
            </NavLink>
          </li>

          <li>
            <NavLink to="/customers" className={menuClass}>
              <MdPeople className="mr-4 text-xl" />
              Customers
            </NavLink>
          </li>

          <li>
            <NavLink to="/error-400" className={menuClass}>
              <MdError className="mr-4 text-xl" />
              Error 400
            </NavLink>
          </li>

          <li>
            <NavLink to="/error-401" className={menuClass}>
              <MdError className="mr-4 text-xl" />
              Error 401
            </NavLink>
          </li>

          <li>
            <NavLink to="/error-403" className={menuClass}>
              <MdError className="mr-4 text-xl" />
              Error 403
            </NavLink>
          </li>
        </ul>
      </div>

      <div className="mt-auto">
        <div className="mb-10 flex items-center rounded-md bg-green-500 px-4 py-2 shadow-lg">
          <div className="text-sm text-white">
            <span>Please organize your menus through button below!</span>

            <div className="mt-3 flex items-center justify-center space-x-2 rounded-md bg-white p-2">
              <FaPlus />
              <span className="text-gray-600">Add Menus</span>
            </div>
          </div>
        </div>

        <span className="font-bold text-gray-400">
          Sedap Restaurant Admin Dashboard
        </span>

        <p className="font-light text-gray-400">
          © 2025 All Right Reserved
        </p>
      </div>
    </div>
  );
}