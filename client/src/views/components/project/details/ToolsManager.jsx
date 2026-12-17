import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { MdAdd } from "react-icons/md";
import { RxCross1 } from "react-icons/rx";
import { setFormValue } from "../../../../hooks/useProjectDetails";

export const ToolsManager = () => {
  const dispatch = useDispatch();

  const { isEditMode, formValue, technologiesData } = useSelector(
    (state) => state.projectDetails,
  );

  const { technologies, technologiesError } = technologiesData;

  const [isAddTechnologiesWindow, setIsAddTechnologiesWindow] = useState(false);
  const [isRemainingTools, setIsRemainingTools] = useState(true);

  const handelAddTool = (tool) => {
    if (!formValue.usedTools.includes(tool)) {
      const updatedTools = [...formValue.usedTools, tool];
      dispatch(
        setFormValue({
          ...formValue,
          usedTools: updatedTools,
        }),
      );

      const hasRemaining = Array.isArray(technologies)
        ? technologies.some((prevTool) => !updatedTools.includes(prevTool))
        : false;

      setIsRemainingTools(hasRemaining);

      if (!hasRemaining) {
        handelToolCancel();
      }
    }
  };

  const handelRemoveTool = (tool) => {
    if (formValue.usedTools.includes(tool)) {
      dispatch(
        setFormValue({
          ...formValue,
          usedTools: [
            ...formValue.usedTools.filter((prevTool) => prevTool != tool),
          ],
        }),
      );

      setIsRemainingTools(true);
    }
  };

  const handelToolCancel = () => {
    setIsAddTechnologiesWindow(false);
    document.body.style.overflowY = "auto";
  };

  useEffect(() => {
    const remaining = Array.isArray(technologies)
      ? technologies.some((t) => !formValue.usedTools.includes(t))
      : false;
    setIsRemainingTools(remaining);
  }, [technologies, formValue.usedTools]);

  return (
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
            if (isRemainingTools) {
              setIsAddTechnologiesWindow(true);
              document.body.style.overflowY = "hidden";
            }
          }}
          className={`p-[4px_8px] border border-dashed 
                 rounded-full transition-all duration-300  flex
                 justify-center items-center gap-1
                 ${
                   isRemainingTools
                     ? "text-cyan-300 hover:bg-cyan-500/20 border-cyan-400/70 hover:border-cyan-400 cursor-pointer "
                     : "text-gray-500/70 border-gray-400/70 cursor-not-allowed"
                 } `}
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
      {technologiesError && (
        <div>
          <p>Technologies Load Failed : {technologiesError}</p>
        </div>
      )}
      {!technologiesError && !formValue.usedTools && (
        <div>
          <p>Technologies Load Failed. Somethings went wrong.</p>
        </div>
      )}
    </div>
  );
};
