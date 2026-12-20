import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { FaGlobe } from "react-icons/fa";

//import dynamic icons
import * as FaIcons from "react-icons/fa";
import { BiSolidEdit } from "react-icons/bi";
import { MdAdd } from "react-icons/md";

import { getTechnologiesData } from "../../../store/slices/technologiesSlice";
import { useLocation, useNavigate } from "react-router-dom";
import { SectionTitle } from "../common/sectionTitle";
import { LoadingSpinner } from "../../../utils/loadingSpinner";
import {
  setAdmin,
  setEditMode,
  setTechWindow,
} from "../../../hooks/useTechSection";
import { getAllDevTools } from "../../../store/slices/allDevToolsSlice";
import { AddTechWindow } from "./details/addTechnologiesWindow";

export const TechnologiesSection = () => {
  const {
    isEditMode,
    isAdmin,
    technologies,
    isLoading,
    isUpdating,
    technologiesError,
    isTechWindow,
  } = useSelector((state) => state.techDetails);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname, hash } = useLocation();

  const getDynamicIcon = (name) => {
    if (!name) return <FaGlobe />;

    const cleanedName = name.toLowerCase().trim();

    const iconKey = `Fa${cleanedName.charAt(0).toUpperCase() + cleanedName.slice(1)}`;

    const colorMap = {
      html: "text-orange-500",
      html5: "text-orange-500",
      css: "text-blue-500",
      css3: "text-blue-500",
      js: "text-yellow-400",
      javascript: "text-yellow-400",
      react: "text-cyan-400",
      reactjs: "text-cyan-400",
      bootstrap: "text-purple-500",
      tailwind: "text-teal-400",
      node: "text-green-500",
      nodejs: "text-green-500",
      git: "text-red-500",
      github: "text-white",
    };

    const IconComponent = FaIcons[iconKey];

    const iconColor = colorMap[cleanedName] || "text-gray-300";
    return IconComponent ? (
      <div className="flex flex-col justify-center items-center gap-1 ">
        <IconComponent
          className={`${iconColor} transition-all duration-300 ease-in-out
          group-hover:scale-110 group-hover:-translate-y-1 `}
        />{" "}
        <p className="text-lg ">{name}</p>
      </div>
    ) : (
      <FaGlobe />
    );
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
          <button
            className="flex gap-1 justify-center items-center right-0 text-sm w-20 py-1 px-2 border-cyan-500/50 hover:border-cyan-400
              rounded-full text-cyan-400 hover:text-cyan-200 cursor-pointer  bg-cyan-950/40 border
              hover:bg-cyan-900/60 hover:scale-105 transition-all duration-300 group "
            onClick={() => {
              if (pathname !== "/admin/profile") {
                navigate("/admin/profile#technologies");
                dispatch(setEditMode(true));
              } else {
                dispatch(setEditMode(!isEditMode));
              }
            }}
          >
            <BiSolidEdit className="group-hover:scale-[1.2] transition-all duration-300 ease-in-out group-hover:text-white " />{" "}
            Edit
          </button>
        )}
      </div>

      {isLoading && <LoadingSpinner />}
      {technologiesError && (
        <p className="text-xl text-red-600 ">{technologiesError}</p>
      )}
      {!technologiesError && technologies.length === 0 && (
        <p className="text-center text-red-200 text-lg ">
          Somethings Went Wrong.
        </p>
      )}
      {technologies.length === 0 && (
        <p className="text-center text-red-200 text-xl">
          No technologies found.
        </p>
      )}
      {technologies !== 0 && (
        <div className="flex flex-wrap items-center gap-10 justify-center py-10">
          {technologies.map((tech, index) => {
            return (
              <div
                key={index}
                className="group p-8 w-40 flex justify-center items-center 
                bg-[rgba(30,41,59,0.5)] border border-[rgb(100,118,255,0.1)]
                rounded-2xl cursor-pointer transition-all duration-300 ease-in-out
                hover:scale-110 hover:-translate-y-2 hover:border-[#6476ff] 
                hover:shadow-[0_10px_30px_rgb(100,118,255,0.2)] hover:bg-[rgb(100,118,255,0.05)] "
              >
                <span className="text-4xl md:text-5xl   ">
                  {getDynamicIcon(tech)}
                </span>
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
          {isTechWindow && <AddTechWindow />}
        </div>
      )}
    </div>
  );
};
