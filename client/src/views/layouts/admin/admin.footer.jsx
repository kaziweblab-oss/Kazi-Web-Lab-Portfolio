import { useNavigate } from "react-router-dom";

export const AdminFooter = () => {
  const navigate = useNavigate();
  return (
    <footer className="p-4 ">
      <p className="text-center font-bold  ">
        <span
          className="hover:cursor-pointer hover:text-blue-500 hover:underline "
          onClick={() => navigate("/")}
        >
          Kazi Web Lab (KWL)
        </span>{" "}
        &copy; 2026. All right Reserved.
      </p>
    </footer>
  );
};
