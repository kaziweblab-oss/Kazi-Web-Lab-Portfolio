import { useLocation, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";

import {
  fetchProject,
  fetchTechnologies,
  updateProject,
} from "../../../services/api";

import { LoadingSpinner } from "../../../utils/loadingSpinner";
import { ProjectHeader } from "./details/projectHeader";
import {
  setAdmin,
  setEditMode,
  setFormValue,
  setProjectData,
  setTechnologiesData,
} from "../../../hooks/useProjectDetails";
import { ProjectThumbnail } from "./details/thumbnailSection";
import { ToolsManager } from "./details/ToolsManager";
import { ProjectInfoFiled } from "./details/ProjectInfoFields";
import { UpdatingWindow } from "../common/updatingWindow";
import { UpdateResultWindow } from "../common/updateResultWindow";

export const ProjectPage = () => {
  const { id } = useParams();

  const dispatch = useDispatch();

  const location = useLocation();
  const pathName = location.pathname;

  const { projectData, isEditMode, formValue } = useSelector(
    (state) => state.projectDetails,
  );

  const { project, projectError } = projectData;

  const [isUpdating, setIsUpdating] = useState(false);
  const [updateResult, setUpdateResult] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  const handelReset = () => {
    dispatch(
      setFormValue({
        ...formValue,
        name: "",
        desc: "",
        liveUrl: "",
        thumbnail: "",
        usedTools: [],
      }),
    );
  };

  const handelSubmit = async (e) => {
    e.preventDefault();

    setIsUpdating(true);
    document.body.style.overflowY = "hidden";
    try {
      const data = new FormData();

      data.append("name", formValue.name);
      data.append("desc", formValue.desc);
      data.append("liveUrl", formValue.liveUrl);
      data.append("usedTools", JSON.stringify(formValue.usedTools));

      if (selectedFile) {
        data.append("thumbnail", selectedFile);
      }

      const result = await updateProject(id, data);

      setUpdateResult(result);
      if (result.success) {
        dispatch(setEditMode(false));
      }
    } catch (error) {
      setUpdateResult({
        success: false,
        message: `updating Failed : ${error?.message || error}`,
      });
    } finally {
      setIsUpdating(false);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);

    if (pathName.split("/").includes("admin")) {
      dispatch(setAdmin(true));
    } else {
      dispatch(setAdmin(false));
    }

    if (!id) return;

    fetchProject(id)
      .then((res) => {
        const project = res.data.data;
        dispatch(setProjectData({ project, projectError: null }));
        dispatch(
          setFormValue({
            name: project.name || "",
            desc: project.desc || "",
            liveUrl: project.liveUrl || "",
            thumbnail: project.thumbnail || "",
            usedTools: project.usedTools || [],
          }),
        );
      })
      .catch((error) => {
        dispatch(
          setProjectData({
            project: null,
            projectError: `Project Load Failed : ${error} `,
          }),
        );
      });

    fetchTechnologies()
      .then((res) => {
        const technologies = res?.data?.data?.[0]?.technologies;
        dispatch(
          setTechnologiesData({
            technologies: technologies,
            technologiesError: null,
          }),
        );
      })
      .catch((error) => {
        dispatch(
          setTechnologiesData({
            technologies: null,
            technologiesError: `Technologies load failed : ${error}`,
          }),
        );
      });
  }, [dispatch, isEditMode]);

  if (project === "loading") return <LoadingSpinner />;

  return (
    <div className="flex relative flex-col gap-10 ">
      <ProjectHeader />
      <form onSubmit={handelSubmit} className="flex flex-col gap-10 ">
        <div className="flex flex-col gap-4 md:flex-row md:gap-10 ">
          <div className="flex flex-col gap-4 ">
            <ProjectThumbnail setSelectedFile={setSelectedFile} />
            <ToolsManager />
          </div>
          <ProjectInfoFiled />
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
      </form>

      {projectError && (
        <div>
          <p>{projectError}</p>
        </div>
      )}
      {!projectError && !project && (
        <div>
          <p>Something went Wrong. Please try again. </p>
        </div>
      )}
      {isUpdating && <UpdatingWindow message={"Project Updating"} />}
      {updateResult != null && (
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
