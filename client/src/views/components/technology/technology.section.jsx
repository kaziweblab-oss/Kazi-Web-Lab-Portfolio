import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { FaGlobe } from "react-icons/fa";

//import icons
import { BiSolidEdit } from "react-icons/bi";
import { MdAdd } from "react-icons/md";

import { getTechnologiesData } from "../../../store/slices/technologiesSlice";
import { useLocation, useNavigate } from "react-router-dom";
import { SectionTitle } from "../common/sectionTitle";
import { LoadingSpinner } from "../../../utils/loadingSpinner";
import {
  addTechnology,
  removeTechnology,
  resetTechUpdate,
  setAdmin,
  setEditMode,
  setTechWindow,
  setUpdating,
} from "../../../hooks/useTechSection";
import { AddTechWindow } from "./details/addTechnologiesWindow";
import { RxCross1 } from "react-icons/rx";
import { EditBtn } from "../common/editBtn";
import { TechIcon } from "../../../utils/techIcon";
import { SaveBtn } from "../common/saveBtn";
import { removeTechnologyAPI, updateTechnologies } from "../../../services/api";
import { UpdatingWindow } from "../common/updatingWindow";
import { UpdateResultWindow } from "../common/updateResultWindow";

export const TechnologiesSection = () => {
  const [updateResult, setUpdateResult] = useState();

  const {
    isEditMode,
    isAdmin,
    technologies,
    addTechnologies,
    removeTechnologies,
    isLoading,
    isUpdating,
    technologiesError,
    isTechWindow,
  } = useSelector((state) => state.techDetails);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname, hash } = useLocation();

  const allTechnologies = [...technologies, ...addTechnologies].filter(
    (tech) =>
      !removeTechnologies.some(
        (removeTech) => removeTech.toLowerCase() == tech.name.toLowerCase(),
      ),
  );

  const handelTechUpdate = async () => {
    if (addTechnologies.length === 0 && removeTechnologies.length === 0) {
      setUpdateResult({
        success: false,
        message: "No Data was Changed for Update.",
      });
      return;
    }
    document.body.style.overflowY = "hidden";
    dispatch(setUpdating(true));
    let addResult = null;
    let removeResult = null;
    try {
      if (addTechnologies.length > 0) {
        addResult = await updateTechnologies(addTechnologies);
      }
      if (removeTechnologies.length > 0) {
        removeResult = await removeTechnologyAPI(removeTechnologies);
      }

      const isSuccess =
        (addResult ? addResult.success : true) &&
        (removeResult ? removeResult.success : true);

      const combinedMessage = [addResult?.message, removeResult?.message]
        .filter(Boolean)
        .join(" & ");

      setUpdateResult({
        success: isSuccess,
        message: combinedMessage,
      });
    } catch (error) {
      setUpdateResult({
        success: false,
        message: error.message || "Something Went Wrong.",
      });
    } finally {
      dispatch(setUpdating(false));
      dispatch(setEditMode(false));
      dispatch(resetTechUpdate());
      dispatch(getTechnologiesData());
    }
  };

  useEffect(() => {
    if (pathname.split("/").includes("admin")) {
      dispatch(setAdmin(true));
    }

    dispatch(getTechnologiesData());
  }, [dispatch, isEditMode]);

  /*-------------
   Start Ui Here 
   -------------*/
  return (
    <div className="text-white flex flex-col gap-5 justify-center items-center ">
      <div className="flex w-full justify-between ">
        <div className="w-full flex justify-center items-center ">
          <SectionTitle title="Technology I Used" />
        </div>
        {isAdmin && (
          <div className="flex gap-5 items-center ">
            {isEditMode &&
              !technologiesError &&
              (addTechnologies.length > 0 || removeTechnologies.length > 0) && (
                <div onClick={handelTechUpdate}>
                  <SaveBtn />
                </div>
              )}
            <div
              onClick={() => {
                if (pathname !== "/admin/profile") {
                  navigate("/admin/profile#technologies");
                  dispatch(setEditMode(true));
                } else {
                  if (isEditMode) {
                    dispatch(resetTechUpdate());
                  }
                  dispatch(setEditMode(!isEditMode));
                }
              }}
            >
              <EditBtn
                isEditMode={isEditMode}
                className={`justify-center text-sm w-20 py-2 px-2  md:text-lg md:w-25
              rounded-full cursor-pointer hover:scale-105 transition-all duration-300 group`}
              />
            </div>
          </div>
        )}
      </div>

      {/*-----------
       Working Here
       ------------*/}

      {isLoading && <LoadingSpinner />}
      {!isLoading && technologiesError && (
        <p className="text-xl text-red-600 ">{technologiesError}</p>
      )}
      {!isLoading &&
        !technologiesError &&
        technologies.length === 0 &&
        addTechnologies.length === 0 && (
          <p className="text-center text-red-200 text-xl">
            No technologies found.
          </p>
        )}
      {!technologiesError && (
        <div className="flex flex-wrap items-center gap-10 justify-center py-10">
          {allTechnologies.length > 0 &&
            allTechnologies.map((tech, index) => {
              return (
                <div
                  key={index}
                  className={`group relative p-8 p-8 w-40 h-35 flex flex-col gap-2 justify-center items-center 
                bg-[rgba(30,41,59,0.5)] border border-[rgb(100,118,255,0.1)]
                rounded-2xl cursor-pointer transition-all duration-300 ease-in-out
                ${
                  isEditMode
                    ? "hover:border-[#6a76ff] hover:-translate-y-1"
                    : `hover:scale-110 hover:-translate-y-2 hover:border-[#6476ff] 
                       hover:shadow-[0_10px_30px_rgb(100,118,255,0.2)] hover:bg-[rgb(100,118,255,0.05)]`
                }
                 `}
                >
                  {isEditMode && (
                    <span
                      onClick={() => dispatch(removeTechnology(tech.name))}
                      className="absolute top-2 right-2  p-1 rounded-full border border-red-500/0 text-gray-500 transition-all duration-300
                     hover:border-red-500 hover:bg-red-500/30 hover:text-red-500 "
                    >
                      <RxCross1 />
                    </span>
                  )}
                  <TechIcon iconUrl={tech.icon} />
                  <p>{tech.name}</p>
                </div>
              );
            })}
          {isEditMode && (
            <div
              onClick={() => {
                dispatch(setTechWindow(true));
                document.body.style.overflowY = "hidden";
              }}
              className="group p-8 w-40 h-35 flex justify-center items-center 
                bg-[rgba(30,41,59,0.5)] border border-[rgb(100,118,255,0.1)]
                rounded-2xl cursor-pointer transition-all duration-300 ease-in-out
                hover:scale-110 hover:-translate-y-2 hover:border-[#6476ff] 
                hover:shadow-[0_10px_30px_rgb(100,118,255,0.2)] hover:bg-[rgb(100,118,255,0.05)] "
            >
              <span className="text-4xl md:text-5xl   ">
                <MdAdd />
              </span>
            </div>
          )}
          {isTechWindow && <AddTechWindow allTechnologies={allTechnologies} />}
        </div>
      )}
      {isUpdating && <UpdatingWindow message={"Technologies Updating"} />}
      {updateResult && (
        <UpdateResultWindow
          result={updateResult}
          onClose={() => {
            setUpdateResult(null);
            document.body.style.overflowY = "auto";
          }}
        />
      )}
    </div>
  );
};
