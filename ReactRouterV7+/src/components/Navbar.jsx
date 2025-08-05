import React from "react";
import { Link, NavLink, Outlet } from "react-router";
export default function Navbar() {
  return (
    <>
      <div className="w-[90%] flex items-center justify-around mx-auto bg-amber-400 p-5">
        <Link to="/">HOME</Link>
        <Link to="/about">ABOUT</Link>
        <Link to="/login">LOGIN</Link>
        <Link to="/college">COLLEGE</Link>
      </div>
      <Outlet />
    </>
  );
}
