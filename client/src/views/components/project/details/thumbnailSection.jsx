import { useDispatch, useSelector } from "react-redux";
import { setFormValue } from "../../../../hooks/useProjectDetails";
import { useRef, useState } from "react";

import { FiUploadCloud } from "react-icons/fi";

export const ProjectThumbnail = ({ setSelectedFile }) => {
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);

  const { projectData, isEditMode, formValue } = useSelector(
    (state) => state.projectDetails,
  );

  const { liveUrl, name } = projectData.project;

  const [fileName, setFileName] = useState(
    "No File Selected. Old Image Shown.",
  );
  const [previewUrl, setPreviewUrl] = useState(null);

  const activeImageUrl = formValue.thumbnail;
  const isBlobUrl = activeImageUrl?.startsWith("blob:");

  const handelFileManagerClick = () => {
    fileInputRef.current.click();
  };

  const handelFileChange = (e) => {
    const file = e.target.files[0];

    setFileName(file.name);
    setSelectedFile(file);

    const fileUrl = URL.createObjectURL(file);

    dispatch(
      setFormValue({
        ...formValue,
        thumbnail: fileUrl,
      }),
    );
  };
  return (
    <div className="flex flex-col gap-5 ">
      <div className="relative group ">
        {formValue.thumbnail === "" ? (
          <div className="min-h-[40vh] bg-slate-600/60 rounded-lg ">
            <div
              className="absolute transition-all duration-300 ease-in-out top-0 flex w-full
                    h-full opacity-0 group-hover:opacity-100 justify-center items-center
                    bg-[rgba(100,118,255,0.4)] invisible group-hover:visible rounded-lg cursor-not-allowed "
            ></div>
          </div>
        ) : (
          <img
            src={
              isBlobUrl
                ? activeImageUrl
                : `${activeImageUrl}?tr=w-1000,q-80,f-auto`
            }
            alt={name || "Project Thumbnail"}
            srcSet={
              isBlobUrl
                ? undefined
                : `${activeImageUrl}?tr=w-400,q-65,f-auto 400w,
                   ${activeImageUrl}?tr=w-800,q-75,f-auto 800w,
                   ${activeImageUrl}?tr=w-1200,q-85,f-auto 1200w
                  `
            }
            sizes="(max-width:640px) 400px, (max-width:1024px) 800px, 1200px"
            loading="lazy"
            className={`w-full h-auto rounded-lg 
                      ${isEditMode ? "border p-1 border-cyan-500 " : ""} `}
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
                          !formValue?.thumbnail
                            ? "cursor-not-allowed"
                            : isEditMode
                              ? "cursor-not-allowed"
                              : "cursor-pointer "
                        } `}
          >
            {!formValue?.thumbnail ? (
              "Preview Not found"
            ) : isEditMode ? (
              "Preview"
            ) : (
              <a
                href={liveUrl || formValue?.liveUrl}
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
  );
};
