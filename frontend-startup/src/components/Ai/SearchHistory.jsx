import { FaHistory, FaPlus, FaTimes, FaTrash } from "react-icons/fa";

const SearchHistory = ({ history, onNewChat, onSelectQuestion, removeHistory, clearHistory, mobileOpen, onCloseMobile }) => (
  <>
  <aside className="hidden w-72 shrink-0 flex-col border-r border-slate-200 bg-slate-50 p-3 md:flex">
    <button type="button" onClick={onNewChat} className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-700">
      <FaPlus /> New chat
    </button>

    <div className="mt-7 flex items-center justify-between px-2">
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400"><FaHistory /> Recent</p>
      {history.length > 0 && <button type="button" onClick={clearHistory} className="text-xs text-slate-400 hover:text-red-500">Clear</button>}
    </div>

    <div className="mt-3 flex-1 space-y-1 overflow-y-auto">
      {history.length === 0 ? (
        <p className="px-2 py-4 text-sm leading-6 text-slate-400">Your recent questions will appear here.</p>
      ) : (
        history.map((item) => (
          <div key={item.id} className="group flex items-center gap-1 rounded-lg hover:bg-slate-200">
            <button type="button" onClick={() => onSelectQuestion(item.question)} title={item.question} className="min-w-0 flex-1 truncate px-3 py-2.5 text-left text-sm text-slate-600">
              {item.question}
            </button>
            <button type="button" onClick={() => removeHistory(item.id)} aria-label={`Delete ${item.question}`} className="mr-1 hidden rounded-md p-2 text-slate-400 hover:bg-white hover:text-red-500 group-hover:block">
              <FaTimes />
            </button>
          </div>
        ))
      )}
    </div>

    {history.length > 0 && <button type="button" onClick={clearHistory} className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-sm text-slate-500 hover:border-red-200 hover:text-red-500"><FaTrash /> Clear history</button>}
  </aside>

  {mobileOpen && (
    <div className="fixed inset-0 z-[60] md:hidden" role="dialog" aria-modal="true" aria-label="Recent chats">
      <button type="button" onClick={onCloseMobile} aria-label="Close history" className="absolute inset-0 bg-slate-900/40" />
      <aside className="relative flex h-full w-80 max-w-[85vw] flex-col bg-slate-50 p-3 shadow-2xl">
        <div className="mb-4 flex items-center justify-between px-2"><h2 className="font-semibold text-slate-800">Chats</h2><button type="button" onClick={onCloseMobile} className="rounded-lg p-2 text-slate-500 hover:bg-slate-200"><FaTimes /></button></div>
        <button type="button" onClick={() => { onNewChat(); onCloseMobile(); }} className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white"><FaPlus /> New chat</button>
        <div className="mt-7 flex items-center justify-between px-2"><p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400"><FaHistory /> Recent</p>{history.length > 0 && <button type="button" onClick={clearHistory} className="text-xs text-slate-400 hover:text-red-500">Clear</button>}</div>
        <div className="mt-3 flex-1 space-y-1 overflow-y-auto">
          {history.length === 0 ? <p className="px-2 py-4 text-sm leading-6 text-slate-400">Your recent questions will appear here.</p> : history.map((item) => <div key={item.id} className="flex items-center rounded-lg hover:bg-slate-200"><button type="button" onClick={() => { onSelectQuestion(item.question); onCloseMobile(); }} className="min-w-0 flex-1 truncate px-3 py-2.5 text-left text-sm text-slate-600">{item.question}</button><button type="button" onClick={() => removeHistory(item.id)} className="mr-1 rounded-md p-2 text-slate-400 hover:bg-white hover:text-red-500" aria-label={`Delete ${item.question}`}><FaTimes /></button></div>)}
        </div>
      </aside>
    </div>
  )}
  </>
);

export default SearchHistory;
