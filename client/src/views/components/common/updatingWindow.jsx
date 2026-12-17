import { LoadingSpinner } from "../../../utils/loadingSpinner";

export const UpdatingWindow = ({ message }) => {
  return (
    <div
      className="fixed inset-0 flex h-screen w-full justify-center items-center
                bg-white-900/60 backdrop-blur-md z-50 "
    >
      <div
        className={`bg-[#12141CD9] backdrop-blur-sm p-4 min-w-[50%] max-w-[80%] min-h-[30vh] md:h-[40vh] lg:h-[50vh] xl:h-[60vh] flex
                  justify-center items-center flex-col gap-8 rounded-lg border shadow-md  `}
      >
        <div className="flex flex-col justify-center items-center text-3xl gap-2 ">
          <p className="text-xl text-cyan-500/90 ">{message}</p>
          <LoadingSpinner />
        </div>
      </div>
    </div>
  );
};
