import { useState } from "react";
import { FaBookmark, FaRegCopy, FaRobot } from "react-icons/fa";

const AnswerCard = ({ answer, isBookmarked, onBookmark }) => {
  const [copyLabel, setCopyLabel] = useState("Copy");

  const copyAnswer = async () => {
    try {
      await navigator.clipboard.writeText(answer);
      setCopyLabel("Copied");
      window.setTimeout(() => setCopyLabel("Copy"), 1500);
    } catch {
      setCopyLabel("Unavailable");
    }
  };

  return (
    <article className="flex items-start gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-sm text-white"><FaRobot /></div>
      <div className="min-w-0 flex-1 pt-1">
        <div className="whitespace-pre-line leading-7 text-slate-700">{answer}</div>
        <div className="mt-3 flex items-center gap-1">
          <button type="button" onClick={copyAnswer} className="rounded-lg px-2 py-1.5 text-xs text-slate-500 hover:bg-slate-100 hover:text-slate-800"><FaRegCopy className="mr-1 inline" />{copyLabel}</button>
          <button type="button" onClick={onBookmark} className="rounded-lg px-2 py-1.5 text-xs text-slate-500 hover:bg-slate-100 hover:text-slate-800"><FaBookmark className="mr-1 inline" />{isBookmarked ? "Saved" : "Save"}</button>
        </div>
      </div>
    </article>
  );
};

export default AnswerCard;
