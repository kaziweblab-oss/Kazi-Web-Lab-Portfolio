import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { getAllDevTools } from "../../../../store/slices/allDevToolsSlice";

/*
Import Icon Here
*/
import { RxCross1 } from "react-icons/rx";
import { CiSearch } from "react-icons/ci";
import { LuSearchX } from "react-icons/lu";
import { BiErrorCircle } from "react-icons/bi";

import { TechIcon } from "../../../../utils/techIcon";
import { addTechnology, setTechWindow } from "../../../../hooks/useTechSection";
import { LoadingSpinner } from "../../../../utils/loadingSpinner";

export const AddTechWindow = ({ allTechnologies }) => {
  const [isSearch, setIsSearch] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const { data, loading, error } = useSelector((state) => state.allDevTools);

  const dispatch = useDispatch();

  const handelSearchValue = (e) => {
    setSearchValue(e.target.value);
  };

  const allDevTools = data.filter((tool) => {
    return !allTechnologies.some((technology) => technology.name === tool.name);
  });

  const filteredTools = allDevTools.filter((tool) => {
    const query = searchValue.toLowerCase().trim();
    const matchName = tool.name.toLowerCase().includes(query);
    const matchAltName = tool.altNames?.some((alt) => {
      alt.toLowerCase().includes(query);
    });
    return matchName || matchAltName;
  });

  const handelTechClose = () => {
    dispatch(setTechWindow(false));
    document.body.style.overflowY = "auto";
  };

  useEffect(() => {
    if (searchValue.trim() !== "" && filteredTools?.length === 0) {
      setSearchValue("");
    }
    if (!data || data.length === 0) {
      dispatch(getAllDevTools());
    }
  }, [filteredTools?.length]);
  return (
    <div
      className="fixed inset-0 flex h-screen w-full justify-center items-center
                      bg-white-900/60 z-50"
    >
      {data && (
        <div className=" flex justify-center w-full ">
          <div
            className={` bg-[#12141CD9] backdrop-blur-sm w-[80%] md:w-[60%] xl:w-[50%] min-h-[60vh] md:h-[65vh] lg:h-[70vh] xl:h-[75vh] max-h-[40vh] flex
                        flex-col   gap-8 rounded-lg border shadow-md 
                        overflow-y-scroll scrollbar-thumb-cyan-500/50 scrollbar-none `}
          >
            <div className="sticky top-0 w-full p-4 bg-indigo-950 z-30 ">
              <span
                onClick={() => {
                  if (isSearch) {
                    setSearchValue("");
                  }
                  setIsSearch(!isSearch);
                }}
                className={`absolute text-xl border p-2 top-3 rounded-full cursor-pointer
                hover:scale-105 ${
                  isSearch
                    ? "bg-indigo-950/30 text-white/80 hover:bg-red-500/30 hover:text-red-500 "
                    : "bg-indigo-950/30 hover:bg-cyan-500/30 text-cyan-500 "
                } `}
              >
                {isSearch ? <LuSearchX /> : <CiSearch />}
              </span>
              <p className="text-xl text-center ">Add Technology</p>
              <button
                onClick={handelTechClose}
                type="button"
                className="absolute text-xl top-3 right-6 flex items-center justify-center gap-2 cursor-pointer border
                          p-2 rounded-full bg-indigo-950/30 hover:text-red-500 hover:bg-red-500/30
                          focus:outline-none "
              >
                <RxCross1 />
              </button>
              {isSearch && (
                <div className=" flex p-[15px_0_0_0] w-full">
                  <input
                    type="text"
                    placeholder="Search Your Dev Tool Here"
                    value={searchValue}
                    onChange={handelSearchValue}
                    autoFocus
                    className="w-full border border-cyan-500 p-[4px_16px] rounded-lg focus:outline-none "
                  />
                </div>
              )}
            </div>
            <div className="flex flex-col justify-center items-center gap-8 w-full ">
              <div className="w-full p-[0_16px] flex flex-wrap justify-around gap-4 ">
                {filteredTools?.length > 0 ? (
                  filteredTools.map((tool) => {
                    const svgVersion = tool?.versions?.svg?.[0];

                    if (!svgVersion) return null;

                    const iconUrl = `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${tool.name}/${tool.name}-${svgVersion}.svg`;

                    return (
                      <div
                        key={tool.name}
                        onClick={() =>
                          dispatch(
                            addTechnology({ name: tool.name, icon: iconUrl }),
                          )
                        }
                        className="flex flex-col justify-center items-center gap-1 cursor-pointer hover:scale-103 "
                      >
                        <TechIcon iconUrl={iconUrl} name={tool.name} />
                        <p>{tool.name}</p>
                      </div>
                    );
                  })
                ) : loading ? (
                  <div className="flex flex-col gap-1 justify-center items-center ">
                    <LoadingSpinner />
                    <p className="text-cyan-500">Dev Tools Loading...</p>
                  </div>
                ) : error ? (
                  <div className="flex flex-col gap-4 justify-center items-center text-red-300  ">
                    <BiErrorCircle className="text-4xl " />
                    <p>Dev Tools Load Failed.</p>
                    <p>{error}</p>
                  </div>
                ) : (
                  <div className="flex gap-4 justify-center items-center ">
                    <LuSearchX className="text-4xl text-cyan-500/70 " />
                    <p>No Technology found for " {searchValue} "</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
