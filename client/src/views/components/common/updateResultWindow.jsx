import { TbCircleXFilled } from "react-icons/tb";
import { RxCross1 } from "react-icons/rx";

export const UpdateResultWindow = ({ result, onClose }) => {
  return (
    <div
      className="fixed inset-0 flex h-screen w-full justify-center items-center
           bg-white-900/60 backdrop-blur-md z-50 "
    >
      <div
        className={`bg-[#12141CD9] backdrop-blur-sm p-4 min-w-[50%] max-w-[80%] min-h-[30vh] md:h-[40vh] lg:h-[50vh] xl:h-[60vh] flex
              justify-center items-center flex-col gap-8 rounded-lg border shadow-md ${
                result.success
                  ? "border-green-500/50 shadow-green-500 "
                  : "border-red-500/50 shadow-red-500 "
              } `}
      >
        <div className="flex flex-col justify-center items-center text-3xl gap-2 ">
          <span>
            {result.success ? (
              ""
            ) : (
              <TbCircleXFilled className="text-red-500 " />
            )}
          </span>
          <h2 className={result.success ? "text-green-500" : "text-red-500"}>
            {result.success ? "Successful" : "Failed"}
          </h2>
        </div>
        <p className="text-gray-400 text-center flex flex-col gap-2 ">
          <span>{result.message}</span>
          {result?.data?.deleteMessage && (
            <span className="text-yellow-500/80">
              Old Thumbnail Delete Failed :{" "}
              <span className="text-red-300/90">
                {result.data.deleteMessage}
              </span>
            </span>
          )}
        </p>
        <button
          onClick={onClose}
          className="flex items-center justify-center gap-2 cursor-pointer border
                    p-[8px_15px] rounded-lg bg-white/30 hover:text-red-500 hover:bg-red-500/30
                    focus:outline-none "
        >
          <RxCross1 className="" /> Close
        </button>
      </div>
    </div>
  );
};
