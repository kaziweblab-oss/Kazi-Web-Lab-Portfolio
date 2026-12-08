import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";

import { fetchProject } from "../../../services/api";

import { TiArrowBack } from "react-icons/ti";
import { BiSolidEdit } from "react-icons/bi";
import { RxCross1 } from "react-icons/rx";
import { MdAdd } from "react-icons/md";
import { LoadingSpinner } from "../../../utils/loadingSpinner";

export const ProjectPage = () => {
  const { id } = useParams();
  const [project, setProject] = useState("loading");
  const [Error, setError] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);

  const { name, desc, liveUrl, thumbnail, usedTools } = project;

  const dispatch = useDispatch();

  const navigate = useNavigate();
  const location = useLocation();
  const pathName = location.pathname;

  useEffect(() => {
    window.scrollTo(0, 0);

    if (pathName.split("/").includes("admin")) setIsAdmin(true);
    if (!id) return;

    fetchProject(id)
      .then((res) => {
        setProject(res.data.data);
        setError(null);
      })
      .catch((error) => {
        console.log(error)(
          setProject(null),
          setError("Project load failed : ", error),
        );
      });
  }, [dispatch]);

  if (project === "loading") return <LoadingSpinner />;

  return (
    <div className="flex flex-col gap-5 ">
      {console.log(project)}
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
        {pathName.split("/").includes("admin") && (
          <button
            className={`flex gap-2 items-center  border p-2 rounded-lg
              cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-sm
              hover:shadow-cyan-300/50 ${isEditMode ? "text-red-500 " : "text-cyan-500 "} `}
            onClick={() => setIsEditMode(!isEditMode)}
          >
            <span> {isEditMode ? <RxCross1 /> : <BiSolidEdit />}</span>
            <p>{isEditMode ? "Cancel" : "Edit"}</p>
          </button>
        )}
      </div>
      {Error && (
        <div>
          <p>{Error}</p>
        </div>
      )}
      {!Error && !project && (
        <div>
          <p>Something went Wrong. Please try again. </p>
        </div>
      )}
      {project && (
        <div className="flex flex-col gap-4">
          <div className="relative group ">
            <img
              src={`${thumbnail}?tr=w-1000, q-80, f-auto`}
              alt={name || "Project Thumbnail"}
              srcSet={`
                ${thumbnail}?tr=w-400,q-65,f-auto 400w,
                ${thumbnail}?tr=w-800,q-75,f-auto 800w,
                ${thumbnail}?tr=w-1200,q-85,f-auto 1200w
                `}
              sizes="(max-width:640px) 400px, (max-width:1024px) 800px, 1200px"
              loading="lazy"
              className={`w-full md:w-[50%] h-auto rounded-lg 
                ${isEditMode && "border p-1 border-cyan-500 "} `}
            />
            <div
              className="absolute transition-all duration-300 ease-in-out top-0 flex w-full
                h-full opacity-0 group-hover:opacity-100 justify-center items-center
                bg-[rgba(100,118,255,0.4)] invisible group-hover:visible rounded-t-lg cursor-not-allowed "
            >
              <p
                className={`absolute top-1/2 left-1/2 -translate-x-1/2 p-2 rounded-full
                text-[#6a74ff] bg-white text-sm font-bold group opacity-0 group-hover:opacity-100
                transition-all duration-300 delay-100 translate-y-2 group-hover:-translate-y-1/2
                ${isEditMode ? "cursor-not-allowed" : "cursor-pointer "} `}
              >
                {isEditMode ? (
                  "Preview"
                ) : (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={name}
                    className="transition-all duration-300 ease-in-out hover:underline "
                  >
                    View Live
                  </a>
                )}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-5 text-sm ">
            {usedTools.map((tool) => {
              return (
                <span
                  className={`p-[4px_8px] border border-cyan-300/80 rounded-full
                   text-teal-300 flex justify-center items-center gap-1 has-[:hover]:text-red-500
                   has-[:hover]:border-red-500 ${isEditMode ? "" : "cursor-not-allowed "} `}
                >
                  {tool}
                  {isEditMode && (
                    <RxCross1 className="hover:text-red-500 cursor-pointer " />
                  )}
                </span>
              );
            })}
            {isEditMode && (
              <span
                className="p-[4px_8px] border border-dashed border-cyan-400/70 hover:border-cyan-400
                 rounded-full transition-all duration-300 text-cyan-300 hover:bg-cyan-500/20 flex
                 justify-center items-center gap-1 cursor-pointer "
              >
                Add <MdAdd className="text-xl " />
              </span>
            )}
          </div>
          <h2 className="flex justify-between items-center ">{name}</h2>
          <p className="flex justify-between items-center gap-8 ">{desc} </p>
          {isAdmin && (
            <p className="flex justify-between gap-5 items-center ">
              <a
                href={liveUrl}
                target="_blank"
                className="text-cyan-300 hover:text-blue-500 hover:underline transition-color duration-300 "
              >
                {liveUrl}
              </a>
            </p>
          )}
        </div>
      )}
    </div>
  );
};
