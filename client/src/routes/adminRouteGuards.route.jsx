import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAdminAuth } from "../hooks/useAdminAuth";
import { AdminLoginPage } from "../views/pages/admin/adminLogin.page";

const AuthStatusMessage = () => {
  const { status, error } = useAdminAuth();

  if (status === "checking") return <p>Checking Admin Session</p>;

  return (
    <div className="flex h-[80vh] justify-center items-center ">
      <p
        role="alert"
        className="text-center text-red-300 text-xl md:text-2xl lg:text-3xl"
      >
        Admin Session Checking Failed : {error}
      </p>
    </div>
  );
};

export const AdminEntryRoute = () => {
  const { status } = useAdminAuth();

  if (status === "checking" || status === "error") {
    return <AuthStatusMessage />;
  }
  return (
    <Navigate
      to={status === "authenticated" ? "/admin/dashboard" : "/admin/login"}
      replace
    />
  );
};

export const AdminLoginRoute = () => {
  const { status } = useAdminAuth();
  const location = useLocation();

  if (status === "checking" || status === "error") {
    return <AuthStatusMessage />;
  }

  if (status === "authenticated") {
    const from = location.state?.from;

    const nextPath =
      from?.pathname?.startsWith("/admin/") && from.pathname !== "/admin/login"
        ? `${from.pathname}${from.search || ""}${from.hash || ""}`
        : "/admin/dashboard";

    return <Navigate to={nextPath} replace />;
  }
  return <AdminLoginPage />;
};

export const RequireAdmin = () => {
  const { status } = useAdminAuth();
  const location = useLocation();

  if (status === "checking" || status === "error") {
    return <AuthStatusMessage />;
  }

  if (status !== "authenticated") {
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  }

  return (
    <div>
      <Outlet />
    </div>
  );
};
