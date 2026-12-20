export const TechIcon = ({ iconUrl, name, className = "w-12 h-12" }) => {
  return (
    <img
      src={iconUrl}
      alt={name}
      loading="lazy"
      className={`${className} p-2 rounded-xl bg-slate-100/90 border border-slate-700/60 object-contain shadow-sm`}
    />
  );
};
