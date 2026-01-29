import React from 'react';
import { Link, NavLink } from 'react-router';

const Navbar = () => {

    const link = (
        <>
            <li>
                <NavLink
                    to="/about"
                    className={({ isActive }) =>
                        isActive ? "text-primary font-bold" : ""
                    }
                >
                    About
                </NavLink>
            </li>

            <li>
                <NavLink
                    to="/game"
                    className={({ isActive }) =>
                        isActive ? "text-primary font-bold" : ""
                    }
                >
                    game
                </NavLink>
            </li>

            <li>
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        isActive ? "text-primary font-bold" : ""
                    }
                >
                    Home
                </NavLink>
            </li>
        </>
    );

    return (
        <div className="navbar bg-base-100 shadow-sm">
            {/* Navbar Start */}
            <div className="navbar-start">
                <div className="dropdown">
                    <div
                        tabIndex={0}
                        role="button"
                        className="btn btn-ghost lg:hidden"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M4 6h16M4 12h8m-8 6h16"
                            />
                        </svg>
                    </div>

                    <ul
                        tabIndex={-1}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow"
                    >
                        {link}
                    </ul>
                </div>

                <Link to="/" className="btn btn-ghost text-xl">Ruhan</Link>
            </div>

            {/* Navbar Center */}
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {link}
                </ul>
            </div>

            {/* Navbar End */}
            <div className="navbar-end">
                <a className="btn btn-primary">Button</a>
            </div>
        </div>
    );
};

export default Navbar;
