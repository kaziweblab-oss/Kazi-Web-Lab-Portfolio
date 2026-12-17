import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useEffect, useRef, useState } from "react";

import {
  fetchProject,
  fetchTechnologies,
  updateProject,
} from "../../../services/api";

import { TiArrowBack } from "react-icons/ti";
import { BiSolidEdit } from "react-icons/bi";
import { RxCross1 } from "react-icons/rx";
import { MdAdd } from "react-icons/md";
import { TbCircleXFilled } from "react-icons/tb";
import { FiUploadCloud } from "react-icons/fi";

import { LoadingSpinner } from "../../../utils/loadingSpinner";

export const ProjectPage = () => {
  const { id } = useParams();
  const [project, setProject] = useState("loading");
  const [technologies, setTechnologies] = useState("loading");
  const [ProjectError, setProjectError] = useState(null);
  const [isAddTechnologiesWindow, setIsAddTechnologiesWindow] = useState(false);
  const [updateResult, setUpdateResult] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [formValue, setFormValue] = useState({
    name: "",
    desc: "",
    liveUrl: "",
    thumbnail: "",
    usedTools: [],
  });
  const [fileName, setFileName] = useState("No File Chosen.");
  const [isUpdating, setIsUpdating] = useState(false);

  const { name, desc, liveUrl, thumbnail, usedTools } = project;

  const fileInputRef = useRef(null);
  const dispatch = useDispatch();

  const navigate = useNavigate();
  const location = useLocation();
  const pathName = location.pathname;

  const handelFileManagerClick = () => {
    fileInputRef.current.click();
  };

  const handelOnchange = (e) => {
    const { name, value } = e.target;

    setFormValue((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handelFileChange = (e) => {
    const file = e.target.files[0];
    // const imageUrl = URL.createObjectURL(file);

    setFileName(file.name);
    setFormValue((prevData) => ({
      ...prevData,
      thumbnail: file,
    }));
  };

  const handelAddTool = (tool) => {
    if (!formValue.usedTools.includes(tool)) {
      setFormValue((prev) => ({
        ...prev,
        usedTools: [...prev.usedTools, tool],
      }));
    }
  };

  const handelRemoveTool = (tool) => {
    if (formValue.usedTools.includes(tool)) {
      setFormValue((prev) => ({
        ...prev,
        usedTools: [...prev.usedTools.filter((oldTool) => oldTool != tool)],
      }));
    }
  };

  const handelToolCancel = () => {
    setIsAddTechnologiesWindow(false);
    document.body.style.overflowY = "auto";
  };

  const handelOnSubmit = async (e) => {
    e.preventDefault();

    setIsUpdating(true);
    document.body.style.overflowY = "hidden";
    try {
      const data = new FormData();

      data.append("name", formValue.name);
      data.append("desc", formValue.desc);
      data.append("liveUrl", formValue.liveUrl);
      data.append("usedTools", JSON.stringify(formValue.usedTools));

      if (formValue.thumbnail instanceof File) {
        data.append("thumbnail", formValue.thumbnail);
      }

      const result = await updateProject(id, data);
      setUpdateResult(result);
      if (result.success) {
        setIsEditMode(false);
      }
    } catch (error) {
      setUpdateResult({
        success: false,
        message: ("Updating Failed : ", error),
      });
    } finally {
      setIsUpdating(false);
    }
  };

  const handelReset = () => {
    setFormValue({
      name: "",
      desc: "",
      liveUrl: "",
      thumbnail: "",
      usedTools: [],
    });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    document.body.style.overflowY = "auto";

    if (pathName.split("/").includes("admin")) setIsAdmin(true);
    if (!id) return;

    fetchProject(id)
      .then((res) => {
        const project = res.data.data;

        setProject(project);
        setProjectError(null);

        setFormValue({
          name: project.name,
          desc: project.desc,
          liveUrl: project.liveUrl,
          thumbnail: project.thumbnail,
          usedTools: project.usedTools,
        });
      })
      .catch((error) => {
        setProject(null);
        setProjectError("Project load failed : ", error);
      });

    fetchTechnologies()
      .then((res) => {
        setTechnologies(res?.data?.data?.[0]?.technologies);
      })
      .catch((error) => {
        setTechnologies(null);
        setTechnologiesError("Technologies load failed : ", error);
      });
  }, [dispatch, updateResult, isEditMode]);

  if (project === "loading") return <LoadingSpinner />;

  return (
    <div className="flex relative flex-col gap-5 ">
      {/* {console.log(project)} */}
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
      {ProjectError && (
        <div>
          <p>{ProjectError}</p>
        </div>
      )}
      {!ProjectError && !project && (
        <div>
          <p>Something went Wrong. Please try again. </p>
        </div>
      )}
      {project && (
        <form
          onSubmit={handelOnSubmit}
          className="flex flex-col gap-4 md:gap-15"
        >
          <div className="flex flex-col md:flex-row md:gap-10 gap-4">
            <div className="flex flex-col gap-4 ">
              <div className="flex flex-col gap-5 ">
                <div className="relative group ">
                  {thumbnail === "" || formValue.thumbnail === "" ? (
                    <div className="min-h-[40vh] bg-slate-600/60 rounded-lg ">
                      <div
                        className="absolute transition-all duration-300 ease-in-out top-0 flex w-full
                    h-full opacity-0 group-hover:opacity-100 justify-center items-center
                    bg-[rgba(100,118,255,0.4)] invisible group-hover:visible rounded-lg cursor-not-allowed "
                      ></div>
                    </div>
                  ) : (
                    <img
                      src={`${formValue.thumbnail instanceof File ? URL.createObjectURL(formValue.thumbnail) : `${thumbnail}?tr=w-1000, q-80, f-auto`}`}
                      alt={name || "Project Thumbnail"}
                      srcSet={`
                      ${formValue.thumbnail instanceof File ? URL.createObjectURL(formValue.thumbnail) : `${thumbnail}?tr=w-400,q-65,f-auto 400w`},
                      ${formValue.thumbnail instanceof File ? URL.createObjectURL(formValue.thumbnail) : `${thumbnail}?tr=w-800,q-75,f-auto 800w`},
                      ${formValue.thumbnail instanceof File ? URL.createObjectURL(formValue.thumbnail) : `${thumbnail}?tr=w-1200,q-85,f-auto 1200w`}
                      `}
                      sizes="(max-width:640px) 400px, (max-width:1024px) 800px, 1200px"
                      loading="lazy"
                      className={`w-full h-auto rounded-lg 
                      ${isEditMode && "border p-1 border-cyan-500 "} `}
                    />
                  )}
                  <div
                    className="absolute transition-all duration-300 ease-in-out top-0 flex w-full
                    h-full opacity-0 group-hover:opacity-100 justify-center items-center
                    bg-[rgba(100,118,255,0.4)] invisible group-hover:visible rounded-lg cursor-not-allowed "
                  >
                    <p
                      className={`absolute top-1/2 left-1/2 -translate-x-1/2 p-2 rounded-full
                      text-[#6a74ff] bg-white text-sm font-bold group opacity-0 group-hover:opacity-100
                      transition-all duration-300 delay-100 translate-y-2 group-hover:-translate-y-1/2
                        ${
                          !thumbnail || !formValue?.thumbnail
                            ? "cursor-not-allowed"
                            : isEditMode
                              ? "cursor-not-allowed"
                              : "cursor-pointer "
                        } `}
                    >
                      {!thumbnail || !formValue?.thumbnail ? (
                        "Preview Not found"
                      ) : isEditMode ? (
                        "Preview"
                      ) : liveUrl || formValue.liveUrl ? (
                        <a
                          href={liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={name}
                          className="transition-all duration-300 ease-in-out hover:underline "
                        >
                          View Live
                        </a>
                      ) : (
                        "Live Preview Not Found"
                      )}
                    </p>
                  </div>
                </div>
                {isEditMode && (
                  <div
                    className="flex items-center gap-3 p-2 border border-cyan-300/50
                  rounded-lg w-full md:flex-col "
                  >
                    <button
                      type="button"
                      onClick={handelFileManagerClick}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-cyan-500/20
                  hover:bg-cyan-500 text-cyan-300 hover:text-slate-950 font-medium transition-all
                  cursor-pointer shrink-0 md:w-full md:justify-center "
                    >
                      <FiUploadCloud className="text-lg " />
                      <span>Upload Thumbnail</span>
                    </button>
                    <span className="text-sm text-gray-400 truncate md:w-full md:text-center ">
                      {fileName}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      ref={fileInputRef}
                      onChange={handelFileChange}
                      className="hidden "
                    />
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-5 text-sm ">
                {isEditMode && <p className="w-full text-lg ">Used Tools : </p>}
                {formValue.usedTools.map((tool) => {
                  return (
                    <span
                      key={tool}
                      className={`p-[4px_8px] border border-cyan-300/80 rounded-full
                   text-teal-300 flex justify-center items-center gap-1 has-[:hover]:text-red-500
                   has-[:hover]:border-red-500 ${isEditMode ? "" : "cursor-not-allowed "} `}
                    >
                      {tool}
                      {isEditMode && (
                        <RxCross1
                          onClick={() => handelRemoveTool(tool)}
                          className="hover:text-red-500 cursor-pointer "
                        />
                      )}
                    </span>
                  );
                })}
                {isEditMode && (
                  <span
                    onClick={() => {
                      setIsAddTechnologiesWindow(true);
                      document.body.style.overflowY = "hidden";
                    }}
                    className="p-[4px_8px] border border-dashed border-cyan-400/70 hover:border-cyan-400
                 rounded-full transition-all duration-300 text-cyan-300 hover:bg-cyan-500/20 flex
                 justify-center items-center gap-1 cursor-pointer "
                  >
                    Add <MdAdd className="text-xl " />
                  </span>
                )}
                {isAddTechnologiesWindow && (
                  <div
                    className="fixed inset-0 flex h-screen w-full justify-center items-center
                  bg-white-900/60 z-50"
                  >
                    <div
                      className={`bg-[#12141CD9] backdrop-blur-sm p-[16px_16px_30px_16px] w-[80%] md:w-[50%] min-h-[30vh] md:h-[40vh] lg:h-[50vh] xl:h-[40vh] max-h-[40vh] flex
                    flex-col justify-between  gap-8 rounded-lg border shadow-md 
                    overflow-y-scroll scrollbar-thumb-cyan-500/50 scrollbar-none `}
                    >
                      <div className="flex flex-col justify-center items-center gap-8 w-full ">
                        <p className="text-xl ">Add Technology</p>
                        <div className="w-full p-[0_16px] flex flex-wrap justify-around  ">
                          {technologies.map((tool) => {
                            if (!formValue.usedTools.includes(tool)) {
                              return (
                                <div
                                  key={tool}
                                  className="flex gap-4 items-center text-lg border border-dashed rounded-lg p-2 border-gray-500 
                              has-[:hover]:border-green-500 has-[:hover]:text-green-500 "
                                >
                                  <p>{tool}</p>
                                  <MdAdd
                                    className="text-xl hover:cursor-pointer "
                                    onClick={() => handelAddTool(tool)}
                                  />
                                </div>
                              );
                            }
                          })}
                        </div>
                      </div>
                      <button
                        onClick={handelToolCancel}
                        type="button"
                        className="absolute top-2 right-2 flex items-center justify-center gap-2 cursor-pointer border
                      p-2 rounded-full bg-white/30 hover:text-red-500 hover:bg-red-500/30
                      focus:outline-none "
                      >
                        <RxCross1 className="" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-4  ">
              {isEditMode ? (
                <div className="flex gap-4 items-center md:text-lg md:flex-col md:items-start ">
                  <label htmlFor="name">Name : </label>
                  <input
                    type="text"
                    className="flex-1 border-1 rounded-lg border-cyan-300/70 focus:outline-none
                 p-[4px_8px] text-gray-300 md:text-lg md:w-full "
                    placeholder="Enter Project Name"
                    value={formValue.name}
                    name="name"
                    onChange={handelOnchange}
                  />
                </div>
              ) : (
                <h2 className="flex justify-between items-center  ">{name}</h2>
              )}
              {isEditMode ? (
                <div className="flex flex-col gap-4 md:text-lg ">
                  <label htmlFor="desc">Project Description : </label>
                  <textarea
                    type="text"
                    placeholder="Enter Your Project Description Here."
                    value={formValue.desc}
                    name="desc"
                    onChange={handelOnchange}
                    className="w-full min-h-28 border rounded-lg border-cyan-300/70 focus:outline-none
                 p-[4px_8px] resize-none scrollbar-none [field-sizing:content] md:text-lg "
                  />
                </div>
              ) : (
                <p className="flex justify-between items-center gap-8 ">
                  {desc}{" "}
                </p>
              )}
              {isAdmin && (
                <div className="flex justify-between gap-5 items-center ">
                  {isEditMode ? (
                    <div className="flex relative w-full p-[25px_0] gap-4 items-center md:flex-col md:items-start md:text-lg ">
                      <span className="absolute top-0 right-0 text-sm text-yellow-400 border rounded-lg p-[0_2px] md:top-7 ">
                        recommended
                      </span>
                      <label htmlFor="liveUrl">Project Live Url : </label>
                      <input
                        name="liveUrl"
                        type="text"
                        placeholder="Enter Your Project Live Url."
                        value={formValue.liveUrl}
                        onChange={handelOnchange}
                        className="flex-1 border-1 rounded-lg border-cyan-300/70 focus:outline-none
                        p-[4px_8px] text-gray-300 md:w-full "
                      />
                    </div>
                  ) : (
                    <a
                      href={liveUrl}
                      target="_blank"
                      className="text-cyan-300 hover:text-blue-500 hover:underline transition-color duration-300 "
                    >
                      {liveUrl}
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
          {isEditMode && (
            <div className="flex justify-around items-center ">
              <button
                onClick={handelReset}
                type="reset"
                className="p-2 border rounded-lg cursor-pointer hover:scale-105
                  transition-all duration-300 ease-in-out bg-red-300/20 text-rose-500
                  font-bold hover:text-white hover:bg-red-500 hover:border-red-500 
                  hover:shadow-[0px_3px_5px_red]  "
              >
                Reset
              </button>
              <button
                type="submit"
                className="p-2 border rounded-lg cursor-pointer hover:scale-105
                  transition-all duration-300 ease-in-out bg-cyan-500/20 text-cyan-500
                  font-bold hover:shadow-[0px_3px_5px_cyan] hover:bg-cyan-500 hover:text-white
                  hover:border-cyan-500 "
              >
                Save
              </button>
            </div>
          )}

          {isUpdating && (
            <div
              className="fixed inset-0 flex h-screen w-full justify-center items-center
                bg-white-900/60 backdrop-blur-md z-50 "
            >
              <div
                className={`bg-[#12141CD9] backdrop-blur-sm p-4 min-w-[50%] max-w-[80%] min-h-[30vh] md:h-[40vh] lg:h-[50vh] xl:h-[60vh] flex
                  justify-center items-center flex-col gap-8 rounded-lg border shadow-md  `}
              >
                <div className="flex flex-col justify-center items-center text-3xl gap-2 ">
                  <p className="text-xl text-cyan-500/90 ">Project Updating</p>
                  <LoadingSpinner />
                </div>
              </div>
            </div>
          )}

          {updateResult != null && (
            <div
              className="fixed inset-0 flex h-screen w-full justify-center items-center
           bg-white-900/60 backdrop-blur-md z-50 "
            >
              <div
                className={`bg-[#12141CD9] backdrop-blur-sm p-4 min-w-[50%] max-w-[80%] min-h-[30vh] md:h-[40vh] lg:h-[50vh] xl:h-[60vh] flex
              justify-center items-center flex-col gap-8 rounded-lg border shadow-md ${
                updateResult.success
                  ? "border-green-500/50 shadow-green-500 "
                  : "border-red-500/50 shadow-red-500 "
              } `}
              >
                <div className="flex flex-col justify-center items-center text-3xl gap-2 ">
                  <span>
                    {updateResult.success ? (
                      ""
                    ) : (
                      <TbCircleXFilled className="text-red-500 " />
                    )}
                  </span>
                  <h2
                    className={
                      updateResult.success ? "text-green-500" : "text-red-500"
                    }
                  >
                    {updateResult.success ? "Successful" : "Failed"}
                  </h2>
                </div>
                <p className="text-gray-400 text-center flex flex-col gap-2 ">
                  <span>{updateResult.message}</span>
                  {updateResult?.data?.deleteMessage && (
                    <span className="text-yellow-500/80">
                      Old Thumbnail Delete Failed :{" "}
                      <span className="text-red-300/90">
                        {updateResult.data.deleteMessage}
                      </span>
                    </span>
                  )}
                </p>
                <button
                  onClick={() => {
                    setUpdateResult(null);
                    document.body.style.overflowY = "auto";
                  }}
                  className="flex items-center justify-center gap-2 cursor-pointer border
                    p-[8px_15px] rounded-lg bg-white/30 hover:text-red-500 hover:bg-red-500/30
                    focus:outline-none "
                >
                  <RxCross1 className="" /> Close
                </button>
              </div>
            </div>
          )}
        </form>
      )}
    </div>
  );
};
