import { RxCross1 } from "react-icons/rx";
import { BiSolidEdit } from "react-icons/bi";

export const EditBtn = ({ isEditMode, className }) => {
  return (
    <button
      type="button"
      className={`flex gap-2 items-center  border p-2 rounded-lg
                     cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-sm
                     hover:shadow-cyan-300/50 ${isEditMode ? "text-red-500 " : "text-cyan-500 "} ${className}`}
    >
      <span> {isEditMode ? <RxCross1 /> : <BiSolidEdit />}</span>
      <p>{isEditMode ? "Cancel" : "Edit"}</p>
    </button>
  );
};
