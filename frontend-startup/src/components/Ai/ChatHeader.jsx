import { FaBars, FaPlus, FaRobot } from "react-icons/fa";

const ChatHeader = ({ onNewChat, onOpenHistory }) => (
  <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-100 px-5 sm:px-8">
    <div className="flex items-center gap-3">
      <button type="button" onClick={onOpenHistory} aria-label="Open recent chats" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 md:hidden"><FaBars /></button>
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white"><FaRobot /></div>
      <div>
        <h1 className="font-semibold text-slate-900">Startup AI Assistant</h1>
        <p className="text-xs text-emerald-600">Online</p>
      </div>
    </div>
    <div className="flex items-center gap-3">
      <span className="hidden text-sm text-slate-400 sm:block">Startup guidance, on demand</span>
      <button type="button" onClick={onNewChat} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 md:hidden" aria-label="Start a new chat"><FaPlus /></button>
    </div>
  </header>
);

export default ChatHeader;
