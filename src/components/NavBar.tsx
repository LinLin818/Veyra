import { NavLink } from "react-router-dom";

export function NavBar() {
  return (
    <nav className="flex gap-6 p-4">
      <NavLink
        to="/closet"
        className="hover:text-blue-600 font-medium"
      >
        Closet
      </NavLink>

      <NavLink
        to="/stylist"
        className="hover:text-blue-600 font-medium"
      >
        AI Stylist
      </NavLink>

      <NavLink
        to="/saved"
        className="hover:text-blue-600 font-medium"
      >
        Saved
      </NavLink>
    </nav>
  );
}