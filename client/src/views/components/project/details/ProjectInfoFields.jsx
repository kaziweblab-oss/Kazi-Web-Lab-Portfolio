import { useDispatch, useSelector } from "react-redux";
import { setFormValue } from "../../../../hooks/useProjectDetails";

export const ProjectInfoFiled = () => {
  const dispatch = useDispatch();

  const { isEditMode, isAdmin, projectData, formValue } = useSelector(
    (state) => state.projectDetails,
  );

  const { project } = projectData;
  const { desc, liveUrl, name } = project;

  const handelOnchange = (e) => {
    const { name, value } = e.target;

    dispatch(
      setFormValue({
        ...formValue,
        [name]: value,
      }),
    );
  };

  return (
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
        <p className="flex justify-between items-center gap-8 ">{desc} </p>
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
  );
};
