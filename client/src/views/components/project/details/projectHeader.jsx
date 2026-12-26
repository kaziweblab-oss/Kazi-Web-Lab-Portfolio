import { useDispatch, useSelector } from "react-redux";

import { TiArrowBack } from "react-icons/ti";
import { BiSolidEdit } from "react-icons/bi";
import { RxCross1 } from "react-icons/rx";
import { setEditMode } from "../../../../hooks/useProjectDetails";
import { useNavigate } from "react-router-dom";
import { EditBtn } from "../../common/editBtn";

export const ProjectHeader = () => {
  const { isEditMode, isAdmin } = useSelector((state) => state.projectDetails);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  return (
    <div className="text-xl flex justify-between ">
      <button
        className="flex gap-2 items-center hover:cursor-pointer hover:text-red-300 border-1
           border-cyan-500 hover:border-red-300 p-2 rounded-lg text-cyan-500 transition-all
           duration-300 ease-in-out hover:-translate-x-[2%] hover:shadow-sm hover:shadow-red-300 group "
        onClick={() => {
          isAdmin
            ? navigate("/admin/projects-management")
            : navigate("/projects");
        }}
      >
        <TiArrowBack
          className="text-2xl transition-transform duration-300 ease-in-out
             group-hover:-translate-x-1/6 group-hover:-translate-y-1/8 "
        />
        Back
      </button>
      {isAdmin && (
        <div
          onClick={() => {
            dispatch(setEditMode(!isEditMode));
            console.log("clicked");
          }}
        >
          <EditBtn isEditMode={isEditMode} />
        </div>
      )}
    </div>
  );
};
