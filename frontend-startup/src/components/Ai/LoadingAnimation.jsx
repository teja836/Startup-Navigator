import { FaRobot } from "react-icons/fa";

const LoadingAnimation = () => (
  <div className="flex items-start gap-3">
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-sm text-white"><FaRobot /></div>
    <div className="flex items-center gap-1 rounded-2xl bg-slate-100 px-4 py-3">
      <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400" />
      <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:150ms]" />
      <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:300ms]" />
    </div>
  </div>
);

export default LoadingAnimation;
