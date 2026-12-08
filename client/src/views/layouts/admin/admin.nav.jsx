import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { RxCross2, RxHamburgerMenu } from "react-icons/rx";

import logo from "../../../assets/kwl-nexus-icon-dark.png";
import { useAdminAuth } from "../../../hooks/useAdminAuth";

const adminNavMenus = {
  Dashboard: "/dashboard",
  Project: "/projects-management",
  About: "/about-us-management",
  Contact: "/contact-management",
  User: "/setting",
  Profile: "/profile",
};

export const AdminNav = () => {
  const navigate = useNavigate();
  const { logout, status } = useAdminAuth();
  const isAuthenticated = status === "authenticated";

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isLogoutConfirmOpen, setIsLogoutConfirmOpen] = useState(false);
  const [logoutError, setLogoutError] = useState("");
  const menuRef = useRef(null);

  useEffect(() => {
    const closeMenu = () => setIsMenuOpen(false);

    const closeMenuOnOutsideClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        closeMenu();
      }
    };

    window.addEventListener("scroll", closeMenu);
    window.addEventListener("mousedown", closeMenuOnOutsideClick);
    window.addEventListener("resize", closeMenu);

    return () => {
      window.removeEventListener("scroll", closeMenu);
      window.removeEventListener("mousedown", closeMenuOnOutsideClick);
      window.removeEventListener("resize", closeMenu);
    };
  }, []);

  const handleLogout = async () => {
    setLogoutError("");
    setIsLoggingOut(true);

    try {
      await logout();
      setIsMenuOpen(false);
      setIsLogoutConfirmOpen(false);
      navigate("/admin/login", { replace: true });
    } catch (error) {
      setLogoutError(
        error.response?.data?.message || error.message || "Log out failed.",
      );
    } finally {
      setIsLoggingOut(false);
    }
  };

  const openLogoutConfirmation = () => {
    setLogoutError("");
    setIsMenuOpen(false);
    setIsLogoutConfirmOpen(true);
  };

  return (
    <>
      <nav
        ref={menuRef}
        className="relative flex h-25 w-full items-center justify-between border-b-2
         border-[rgb(100,118,255,0.1)] bg-[rgb(15,23,42)] p-4 shadow-[0px_5px_10px_rgba(132,116,240,0.5)]"
      >
        {/* Brand and compact-screen controls */}
        <div className="left-0 flex h-20 w-20 shrink-0 items-center justify-around xl:ml-4">
          <Link to="/">
            <img className="rounded-xl" src={logo} alt="KWL Logo" />
          </Link>
        </div>

        {isAuthenticated ? (
          <button
            type="button"
            aria-label={isMenuOpen ? "Close admin menu" : "Open admin menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
            className="shrink-0 cursor-pointer text-3xl text-white transition-transform
             duration-300 ease-in-out hover:scale-110 md:hidden"
          >
            <span
              className={`block transition-transform duration-500 ${
                isMenuOpen ? "rotate-90" : "rotate-0"
              }`}
            >
              {isMenuOpen ? <RxCross2 /> : <RxHamburgerMenu />}
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex h-[52px] min-w-[150px] items-center justify-center
              gap-3 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500
              to-purple-600 text-lg font-bold text-white transition-all duration-300
              hover:brightness-110 hover:shadow-[0_0_25px_rgba(6,182,212,0.4)]
              hover:cursor-pointer xl:hidden"
          >
            Back to Home
          </button>
        )}

        {/* Compact-screen slide-in navigation */}
        {isAuthenticated && (
          <ul
            className={`fixed bottom-0 right-0 top-[6.25rem] z-[999] flex
              w-[min(85vw,25rem)] flex-col gap-5 overflow-x-hidden overflow-y-auto
              bg-[rgb(15,23,42,0.97)] p-5 shadow-[0px_5px_10px_rgb(132,116,240,0.4)]
              transition-transform duration-500 ease-in-out ${
                isMenuOpen ? "translate-x-0" : "translate-x-full"
              } xl:hidden`}
          >
            {Object.entries(adminNavMenus).map(([label, path]) => (
              <li className="group cursor-pointer" key={label}>
                <button
                  type="button"
                  onClick={() => {
                    navigate(`/admin${path}`);
                    setIsMenuOpen(false);
                  }}
                  className="relative inline-block text-lg font-medium text-white
                    hover:text-[#6a74ff] hover:cursor-pointer "
                >
                  {label}
                  <span
                    className="absolute bottom-0 left-0 h-[0.1rem] w-0 rounded-full
                      bg-[#6a74ff] transition-all duration-300 ease-in-out group-hover:w-full"
                  />
                </button>
              </li>
            ))}

            <li className="group">
              <button
                type="button"
                onClick={openLogoutConfirmation}
                disabled={isLoggingOut}
                className="group inline-flex items-center gap-2 text-lg font-semibold text-red-500
                  transition-colors duration-200 border p-[5px_20px] rounded-lg border-2 hover:border-red-400 disabled:cursor-not-allowed
                  disabled:opacity-60 hover:cursor-pointer font-bold "
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 shrink-0"
                >
                  <path d="M13 4H5v16h8" />
                  <path
                    d="M10 12h10m-4-4 4 4-4 4"
                    className="transition-transform duration-300 ease-out
                       group-hover:translate-x-1 motion-reduce:transition-none"
                  />
                </svg>
                Sign out
              </button>
              {logoutError && (
                <p className="mt-2 text-sm text-red-300" role="alert">
                  {logoutError}
                </p>
              )}
            </li>
          </ul>
        )}

        {/* Wide-screen inline navigation */}
        {isAuthenticated && (
          <ul className="hidden min-w-0 flex-1 items-center justify-around px-3 text-white md:flex">
            {Object.entries(adminNavMenus).map(([label, path]) => (
              <li className="group shrink-0" key={label}>
                <button
                  type="button"
                  onClick={() => navigate(`/admin${path}`)}
                  className="relative whitespace-nowrap text-base font-medium hover:cursor-pointer
                   hover:text-[#6a74ff] 2xl:text-lg"
                >
                  {label}
                  <span
                    className="absolute bottom-0 left-0 h-[0.1rem] w-0 rounded-full bg-[#6a74ff]
                     transition-all duration-300 ease-in-out group-hover:w-full"
                  />
                </button>
              </li>
            ))}
            <li className="group shrink-0">
              <button
                type="button"
                onClick={openLogoutConfirmation}
                disabled={isLoggingOut}
                className="group inline-flex items-center gap-2 whitespace-nowrap rounded-lg
                 border-2 p-[5px_20px] text-base font-semibold font-bold text-red-500 transition-colors
                 duration-200 hover:cursor-pointer hover:border-red-400 disabled:cursor-not-allowed
                 disabled:opacity-60 2xl:text-lg"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 shrink-0"
                >
                  <path d="M13 4H5v16h8" />
                  <path
                    d="M10 12h10m-4-4 4 4-4 4"
                    className="transition-transform duration-300 ease-out group-hover:translate-x-1
                     motion-reduce:transition-none"
                  />
                </svg>
                Sign out
              </button>
              {logoutError && (
                <p className="mt-2 text-sm text-red-300" role="alert">
                  {logoutError}
                </p>
              )}
            </li>
          </ul>
        )}

        {!isAuthenticated && (
          <button
            type="button"
            onClick={() => navigate("/")}
            className="hidden h-[52px] min-w-[150px] shrink-0 items-center justify-center gap-3
              rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600
              text-lg font-bold text-white transition-all duration-300 hover:cursor-pointer
              hover:brightness-110 hover:shadow-[0_0_25px_rgba(6,182,212,0.4)] xl:flex "
          >
            Back to Home
          </button>
        )}
      </nav>

      {/* Animated feedback while the server ends the admin session */}
      {isLogoutConfirmOpen && (
        <div
          className="fixed inset-0 z-[10000] flex items-center justify-center
           bg-slate-950/75 px-4 backdrop-blur-sm"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-logout-title"
            aria-describedby="admin-logout-description"
            className="relative w-full max-w-sm overflow-hidden rounded-2xl border
             border-cyan-400/20 bg-slate-900 p-7 text-center shadow-[0_0_50px_rgba(34,211,238,0.15)]"
          >
            <div
              className="absolute inset-x-0 top-0 h-px animate-pulse bg-gradient-to-r
               from-transparent via-cyan-300 to-transparent"
            />
            {isLoggingOut ? (
              <>
                <div
                  className="relative mx-auto mb-5 flex h-16 w-16 items-center justify-center
                   rounded-full bg-cyan-400/10 text-cyan-300"
                >
                  <span
                    className="absolute inset-0 animate-ping rounded-full border border-cyan-300/30
                     motion-reduce:animate-none"
                  />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="relative h-7 w-7"
                  >
                    <path d="M13 4H5v16h8" />
                    <path d="M10 12h10m-4-4 4 4-4 4" />
                  </svg>
                </div>
                <h2
                  id="admin-logout-title"
                  className="text-xl font-semibold text-white"
                >
                  Signing you out
                </h2>
                <p
                  id="admin-logout-description"
                  className="mt-2 text-sm text-slate-400"
                  aria-live="polite"
                >
                  Safely ending your admin session...
                </p>
                <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full w-2/5 animate-pulse rounded-full bg-gradient-to-r
                     from-cyan-400 to-blue-500"
                  />
                </div>
              </>
            ) : (
              <>
                <div
                  className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full
                   bg-red-400/10 text-red-300"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-7 w-7"
                  >
                    <path d="M13 4H5v16h8" />
                    <path d="M10 12h10m-4-4 4 4-4 4" />
                  </svg>
                </div>
                <h2
                  id="admin-logout-title"
                  className="text-xl font-semibold text-white"
                >
                  Sign out?
                </h2>
                <p
                  id="admin-logout-description"
                  className="mt-2 text-sm text-slate-400"
                >
                  Are you sure you want to end your admin session?
                </p>
                {logoutError && (
                  <p className="mt-4 text-sm text-red-300" role="alert">
                    {logoutError}
                  </p>
                )}
                <div className="mt-6 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsLogoutConfirmOpen(false)}
                    className="rounded-lg border border-slate-600 px-4 py-2 text-sm font-medium
                      text-slate-200 transition-colors hover:cursor-pointer hover:bg-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white
                      transition-colors hover:cursor-pointer hover:bg-red-600"
                  >
                    Sign out
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};
